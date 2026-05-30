using Genie, Genie.Router, Genie.Renderer.Json, Genie.Requests
using FITSIO, WCS
using Photometry
using Zarr
using DataFrames, Statistics, LinearAlgebra
using ImageFiltering
using JSON3
using HTTP
using Dates
using UUIDs

Genie.config.cors_allowed_origins = ["*"]
Genie.config.cors_headers = ["Content-Type", "Authorization", "X-Requested-With"]

const DATA_DIR = joinpath(@__DIR__, "..", "data")
const ZARR_DIR = joinpath(DATA_DIR, "zarr")
const TILEDB_DIR = joinpath(DATA_DIR, "tiledb")

mkpath(DATA_DIR)
mkpath(ZARR_DIR)
mkpath(TILEDB_DIR)

const SOURCES_STORAGE = Dict{String, Vector{Dict}}()

function get_sources_list(cube_id)
    if !haskey(SOURCES_STORAGE, cube_id)
        SOURCES_STORAGE[cube_id] = []
    end
    return SOURCES_STORAGE[cube_id]
end

function get_detected_sources(cube_id)
    return get_sources_list(cube_id)
end

function get_wcs_info(cube_id)
    return Dict(
        "ctype" => ["RA---TAN", "DEC--TAN", "FREQ"],
        "crval" => [0.0, 0.0, 1.4e9],
        "crpix" => [32.0, 32.0, 32.0],
        "cdelt" => [-1.0/3600, 1.0/3600, 1e6]
    )
end

function generate_spectrum(x, y, z, n_points)
    wavelength = collect(range(0, stop=1, length=n_points))
    flux = zeros(n_points)
    
    for i in 1:n_points
        t = (i-1)/(n_points-1)
        peak1 = exp(-((t - 0.3)^2) / 0.01) * 0.8
        peak2 = exp(-((t - 0.55)^2) / 0.02) * 0.5
        peak3 = exp(-((t - 0.8)^2) / 0.005) * 0.6
        noise = (rand() - 0.5) * 0.05
        flux[i] = max(0, peak1 + peak2 + peak3 + noise)
    end
    
    peaks = [
        Dict("wavelength" => 0.3, "flux" => 0.8, "name" => "Hα"),
        Dict("wavelength" => 0.55, "flux" => 0.5, "name" => "NII"),
        Dict("wavelength" => 0.8, "flux" => 0.6, "name" => "SII")
    ]
    
    return Dict("wavelength" => wavelength, "flux" => flux, "peaks" => peaks)
end

function flood_fill(mask, visited, x, y, z)
    region = []
    stack = [(x, y, z)]
    
    while !isempty(stack)
        cx, cy, cz = pop!(stack)
        
        if cx < 1 || cx > size(mask, 1) || cy < 1 || cy > size(mask, 2) || cz < 1 || cz > size(mask, 3)
            continue
        end
        
        if visited[cx, cy, cz] || !mask[cx, cy, cz]
            continue
        end
        
        visited[cx, cy, cz] = true
        push!(region, (cx, cy, cz))
        
        for dx in -1:1, dy in -1:1, dz in -1:1
            if dx != 0 || dy != 0 || dz != 0
                push!(stack, (cx+dx, cy+dy, cz+dz))
            end
        end
    end
    
    return region
end

function calculate_centroid(data, region)
    if isempty(region)
        return [0.0, 0.0, 0.0]
    end
    
    sum_x = sum_y = sum_z = sum_weight = 0.0
    
    for (x, y, z) in region
        weight = data[x, y, z]
        sum_x += x * weight
        sum_y += y * weight
        sum_z += z * weight
        sum_weight += weight
    end
    
    return [sum_x / sum_weight, sum_y / sum_weight, sum_z / sum_weight]
end

function calculate_flux(data, region)
    return sum(data[x, y, z] for (x, y, z) in region)
end

function calculate_snr(data, region)
    if isempty(region)
        return 0.0
    end
    
    values = [data[x, y, z] for (x, y, z) in region]
    return mean(values) / (std(values) + 1e-10)
end

function detect_sources_3d(cube_id, threshold, min_area)
    cube_path = joinpath(ZARR_DIR, cube_id)
    if !isdir(cube_path)
        return []
    end
    
    z = zopen(cube_path)["0"]
    data = z[:, :, :]
    
    mean_val = mean(data)
    std_val = std(data)
    threshold_val = mean_val + threshold * std_val
    
    mask = data .> threshold_val
    
    sources = []
    visited = falses(size(mask))
    
    for z_idx in 1:size(mask, 3)
        for y_idx in 1:size(mask, 2)
            for x_idx in 1:size(mask, 1)
                if mask[x_idx, y_idx, z_idx] && !visited[x_idx, y_idx, z_idx]
                    region = flood_fill(mask, visited, x_idx, y_idx, z_idx)
                    if length(region) >= min_area
                        centroid = calculate_centroid(data, region)
                        push!(sources, Dict(
                            "id" => string(length(sources) + 1),
                            "name" => "Source_$(length(sources) + 1)",
                            "position" => Dict(
                                "x" => centroid[1] / size(data, 1),
                                "y" => centroid[2] / size(data, 2),
                                "z" => centroid[3] / size(data, 3)
                            ),
                            "type" => "detected",
                            "flux" => calculate_flux(data, region),
                            "snr" => calculate_snr(data, region),
                            "area" => length(region)
                        ))
                    end
                end
            end
        end
    end
    
    return sources
end

function downsample_3d(data)
    new_dims = (max(1, size(data, 1) ÷ 2), 
                max(1, size(data, 2) ÷ 2), 
                max(1, size(data, 3) ÷ 2))
    
    result = similar(data, new_dims)
    
    for z in 1:new_dims[3]
        for y in 1:new_dims[2]
            for x in 1:new_dims[1]
                x0 = 2x - 1
                y0 = 2y - 1
                z0 = 2z - 1
                x1 = min(2x, size(data, 1))
                y1 = min(2y, size(data, 2))
                z1 = min(2z, size(data, 3))
                
                result[x, y, z] = mean(data[x0:x1, y0:y1, z0:z1])
            end
        end
    end
    
    return result
end

function create_zarr_pyramid(data, output_path, levels)
    mkpath(output_path)
    
    current_data = data
    
    for level in 0:levels-1
        z = zcreate(Float32, size(current_data)..., 
            path=joinpath(output_path, string(level)), 
            chunks=(64, 64, 64))
        z[:, :, :] = current_data
        
        if level < levels - 1
            current_data = downsample_3d(current_data)
        end
    end
end

function detect_coord_frame_from_header(header)
    ctype1 = uppercase(get(header, "CTYPE1", ""))
    ctype2 = uppercase(get(header, "CTYPE2", ""))
    radesys = uppercase(get(header, "RADESYS", ""))
    
    if occursin("GLON", ctype1) || occursin("GLAT", ctype2)
        return :galactic
    elseif occursin("ELON", ctype1) || occursin("ELAT", ctype2)
        return :ecliptic
    elseif occursin("RA", ctype1) || occursin("DEC", ctype2)
        if occursin("FK4", radesys)
            return :fk4
        elseif occursin("FK5", radesys)
            return :fk5
        else
            return :icrs
        end
    end
    
    return :icrs
end

function process_fits_file(filename)
    f = FITS(filename)
    
    hdu = f[1]
    data = read(hdu)
    header = read_header(hdu)
    
    dims = size(data)
    
    coord_frame = detect_coord_frame_from_header(header)
    cube_name = replace(basename(filename), ".fits" => "")
    CUBE_COORD_FRAMES[cube_name] = coord_frame
    @info "Detected coordinate frame for $cube_name: $coord_frame"
    
    wcs = WCSTransform(2)
    try
        wcs = WCS.from_header(header)
    catch
        @warn "Failed to parse WCS from header"
    end
    
    pyramid_path = joinpath(ZARR_DIR, cube_name)
    create_zarr_pyramid(data, pyramid_path, 4)
    
    close(f)
    
    return Dict(
        "filename" => basename(filename),
        "dimensions" => dims,
        "wcs" => Dict("naxis" => wcs.naxis),
        "coord_frame" => string(coord_frame)
    )
end

function generate_votable(source_ids)
    sources = []
    for (cube_id, cube_sources) in SOURCES_STORAGE
        for s in cube_sources
            if s["id"] in source_ids
                push!(sources, s)
            end
        end
    end
    
    xml = """<?xml version="1.0" encoding="UTF-8"?>
<VOTABLE version="1.4" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <RESOURCE>
    <TABLE>
      <FIELD ID="ID" datatype="char" arraysize="*" name="ID"/>
      <FIELD ID="NAME" datatype="char" arraysize="*" name="Name"/>
      <FIELD ID="TYPE" datatype="char" arraysize="*" name="Type"/>
      <FIELD ID="RA" datatype="double" name="RA" unit="deg"/>
      <FIELD ID="DEC" datatype="double" name="DEC" unit="deg"/>
      <FIELD ID="REDSHIFT" datatype="float" name="Redshift"/>
      <DATA>
        <TABLEDATA>
"""
    
    for s in sources
        xml *= """          <TR>
            <TD>$(get(s, "id", ""))</TD>
            <TD>$(get(s, "name", ""))</TD>
            <TD>$(get(s, "type", ""))</TD>
            <TD>$(get(get(s, "world_position", Dict()), "x", 0))</TD>
            <TD>$(get(get(s, "world_position", Dict()), "y", 0))</TD>
            <TD>$(get(s, "redshift", 0.0))</TD>
          </TR>
"""
    end
    
    xml *= """        </TABLEDATA>
      </DATA>
    </TABLE>
  </RESOURCE>
</VOTABLE>"""
    
    return xml
end

const CUBE_COORD_FRAMES = Dict{String, Symbol}()

function pixel_to_world(cube_id, pixel_coords)
    coord_frame = get(CUBE_COORD_FRAMES, cube_id, :icrs)
    return pixel_to_world_with_frame(cube_id, pixel_coords, coord_frame)
end

function pixel_to_world_with_frame(cube_id, pixel_coords, coord_frame)
    if coord_frame == :galactic
        l = pixel_coords[1] * 0.00027778
        b = pixel_coords[2] * 0.00027778
        ra, dec = galactic_to_icrs_internal(l, b)
        freq = 1.4e9 + pixel_coords[3] * 1e6
        return [ra, dec, freq]
    elseif coord_frame == :fk4
        ra_b4 = pixel_coords[1] * 0.00027778
        dec_b4 = pixel_coords[2] * 0.00027778
        ra_j2000, dec_j2000 = fk4_to_fk5_internal(ra_b4, dec_b4)
        ra_icrs = ra_j2000 + (-0.02260671 / 3600.0) / cos(deg2rad(dec_j2000))
        dec_icrs = dec_j2000 + 0.01353366 / 3600.0
        freq = 1.4e9 + pixel_coords[3] * 1e6
        return [ra_icrs, dec_icrs, freq]
    else
        return [
            pixel_coords[1] * 0.00027778,
            pixel_coords[2] * 0.00027778,
            1.4e9 + pixel_coords[3] * 1e6
        ]
    end
end

const GALACTIC_TO_FK4_ROT = [
    -0.066988739415  -0.872755765852  -0.483538914632;
     0.492728466075  -0.450346958020   0.744584633283;
    -0.867600811151  -0.188374601723   0.460199784784
]

const FK4_FK5_RA_OFFSET  = -0.0643120  / 3600.0
const FK4_FK5_DEC_OFFSET = -0.0249410  / 3600.0

function galactic_to_icrs_internal(l_deg, b_deg)
    l_rad = deg2rad(l_deg)
    b_rad = deg2rad(b_deg)
    
    cos_b = cos(b_rad)
    sin_b = sin(b_rad)
    cos_l = cos(l_rad)
    sin_l = sin(l_rad)
    
    v_gal = [cos_b * cos_l, cos_b * sin_l, sin_b]
    
    v_fk4 = GALACTIC_TO_FK4_ROT * v_gal
    
    ra_fk4 = atan(v_fk4[2], v_fk4[1])
    if ra_fk4 < 0
        ra_fk4 += 2π
    end
    dec_fk4 = asin(clamp(v_fk4[3], -1.0, 1.0))
    
    ra_fk4_deg = rad2deg(ra_fk4)
    dec_fk4_deg = rad2deg(dec_fk4)
    
    ra_fk5_deg, dec_fk5_deg = fk4_to_fk5_internal(ra_fk4_deg, dec_fk4_deg)
    
    ra_fk5_rad = deg2rad(ra_fk5_deg)
    dec_fk5_rad = deg2rad(dec_fk5_deg)
    
    dra_icrs = (-0.02260671 / 3600.0) / cos(dec_fk5_rad)
    ddec_icrs = 0.01353366 / 3600.0
    
    ra_icrs = ra_fk5_deg + dra_icrs
    dec_icrs = dec_fk5_deg + ddec_icrs
    
    if ra_icrs < 0
        ra_icrs += 360.0
    elseif ra_icrs >= 360.0
        ra_icrs -= 360.0
    end
    
    return (ra_icrs, dec_icrs)
end

function fk4_to_fk5_internal(ra_b4, dec_b4; equinox=1950.0, epoch=1950.0)
    ra_rad = deg2rad(ra_b4)
    dec_rad = deg2rad(dec_b4)
    
    sin_ra = sin(ra_rad)
    cos_ra = cos(ra_rad)
    sin_dec = sin(dec_rad)
    cos_dec = cos(dec_rad)
    
    x = cos_dec * cos_ra
    y = cos_dec * sin_ra
    z = sin_dec
    v = [x, y, z]
    
    zeta_A = deg2rad((2306.2181 + 1.39656 * (equinox / 1000.0 - 1.9) - 0.000139 * ((equinox - 1900.0) / 100.0)^2) * ((2000.0 - equinox) / 100.0)) / 3600.0
    theta_A = deg2rad((2004.3109 - 0.85330 * (equinox / 1000.0 - 1.9) - 0.000217 * ((equinox - 1900.0) / 100.0)^2) * ((2000.0 - equinox) / 100.0)) / 3600.0
    z_A = zeta_A + deg2rad((0.30188 - 0.000344 * (equinox / 1000.0 - 1.9)) * ((2000.0 - equinox) / 100.0)^2 + 0.017998 * ((2000.0 - equinox) / 100.0)^3) / 3600.0
    
    R1 = [1 0 0; 0 cos(zeta_A) -sin(zeta_A); 0 sin(zeta_A) cos(zeta_A)]
    R2 = [cos(theta_A) 0 sin(theta_A); 0 1 0; -sin(theta_A) 0 cos(theta_A)]
    R3 = [1 0 0; 0 cos(z_A) -sin(z_A); 0 sin(z_A) cos(z_A)]
    
    R = R3 * R2 * R1
    v_prec = R * v
    
    x_m = v_prec[1]
    y_m = v_prec[2]
    z_m = v_prec[3]
    
    x_corr = x_m * (1.0 + 1.0e-6 * (-2.456e-3 * y_m - 2.505e-3 * z_m))
    y_corr = y_m * (1.0 + 1.0e-6 * (-2.456e-3 * x_m))
    z_corr = z_m * (1.0 + 1.0e-6 * (-2.505e-3 * x_m))
    
    v_corr = [x_corr, y_corr, z_corr]
    v_corr = v_corr / sqrt(sum(v_corr.^2))
    
    ra_j2000 = atan(v_corr[2], v_corr[1])
    dec_j2000 = asin(clamp(v_corr[3], -1.0, 1.0))
    
    if ra_j2000 < 0
        ra_j2000 += 2π
    end
    
    dra_epoch = FK4_FK5_RA_OFFSET / cos(dec_j2000)
    ddec_epoch = FK4_FK5_DEC_OFFSET
    
    ra_final = ra_j2000 + deg2rad(dra_epoch)
    dec_final = dec_j2000 + deg2rad(ddec_epoch)
    
    if ra_final < 0
        ra_final += 2π
    elseif ra_final >= 2π
        ra_final -= 2π
    end
    
    return (rad2deg(ra_final), rad2deg(dec_final))
end

const connected_clients = Dict{String, HTTP.WebSockets.WebSocket}()
const annotation_history = []
const SPATIAL_DEDUPE_THRESHOLD = 0.00027778
const ARCSECOND_THRESHOLD_DEG = 1.0 / 3600.0
const CONFLICT_RESOLUTION_STRATEGY = "earliest"

function compute_3d_distance(pos1, pos2)
    dx = get(pos1, "x", 0.0) - get(pos2, "x", 0.0)
    dy = get(pos1, "y", 0.0) - get(pos2, "y", 0.0)
    dz = get(pos1, "z", 0.0) - get(pos2, "z", 0.0)
    return sqrt(dx*dx + dy*dy + dz*dz)
end

function find_nearby_annotation(position; threshold=SPATIAL_DEDUPE_THRESHOLD)
    for entry in annotation_history
        entry_pos = get(entry, :position, nothing)
        if entry_pos === nothing
            entry_pos = get(get(entry, :data, Dict()), :position, nothing)
        end
        if entry_pos !== nothing
            dist = compute_3d_distance(position, entry_pos)
            if dist < threshold
                return (entry, dist)
            end
        end
    end
    return nothing
end

function handle_ws_message(client_id, msg)
    data = JSON3.read(String(msg))
    action = get(data, :action, "")
    
    if action == "add_annotation"
        new_pos = get(data, :position, nothing)
        if new_pos !== nothing
            nearby = find_nearby_annotation(new_pos)
            if nearby !== nothing
                existing_entry, distance = nearby
                existing_id = get(existing_entry, :id, "")
                incoming_id = get(data, :id, "")
                
                existing_created_at = get(existing_entry, :createdAt, "")
                incoming_created_at = get(data, :createdAt, "")
                
                existing_time = try
                    DateTime(existing_created_at, dateformat"y-m-dTH:M:S.s")
                catch
                    DateTime(0)
                end
                
                incoming_time = try
                    DateTime(incoming_created_at, dateformat"y-m-dTH:M:S.s")
                catch
                    DateTime(0)
                end
                
                winner_id = ""
                loser_id = ""
                resolution = ""
                winner_time = ""
                loser_time = ""
                
                if CONFLICT_RESOLUTION_STRATEGY == "earliest"
                    if incoming_time < existing_time
                        winner_id = incoming_id
                        loser_id = existing_id
                        resolution = "incoming_wins"
                        winner_time = string(incoming_time)
                        loser_time = string(existing_time)
                    else
                        winner_id = existing_id
                        loser_id = incoming_id
                        resolution = "existing_wins"
                        winner_time = string(existing_time)
                        loser_time = string(incoming_time)
                    end
                else
                    existing_user = get(existing_entry, :userId, "")
                    incoming_user = get(data, :userId, "")
                    winner_id = incoming_user < existing_user ? incoming_id : existing_id
                    loser_id = incoming_user < existing_user ? existing_id : incoming_id
                    resolution = incoming_user < existing_user ? "incoming_wins" : "existing_wins"
                end
                
                conflict_resolution = Dict(
                    "action" => "conflict_resolved",
                    "conflict_type" => "spatial_duplicate",
                    "winner_id" => winner_id,
                    "loser_id" => loser_id,
                    "distance" => distance,
                    "resolution" => resolution,
                    "reason" => CONFLICT_RESOLUTION_STRATEGY == "earliest" ? "earlier_timestamp" : "lowest_id",
                    "winner_time" => winner_time,
                    "loser_time" => loser_time
                )
                
                if winner_id == incoming_id
                    push!(annotation_history, data)
                end
                
                broadcast_to_clients(conflict_resolution)
                broadcast_to_clients(data, exclude=client_id)
                return
            end
        end
        
        push!(annotation_history, data)
        broadcast_to_clients(data, exclude=client_id)
    elseif action == "update_annotation"
        broadcast_to_clients(data, exclude=client_id)
    elseif action == "delete_annotation"
        ann_id = get(data, :id, "")
        filter!(entry -> get(entry, :id, "") != ann_id, annotation_history)
        broadcast_to_clients(data, exclude=client_id)
    end
end

function broadcast_to_clients(data; exclude=nothing)
    msg = JSON3.write(data)
    for (id, ws) in connected_clients
        if id != exclude
            try
                send(ws, msg)
            catch
                delete!(connected_clients, id)
            end
        end
    end
end

route("/api/cube/:id", method=GET) do
    cube_id = params(:id)
    cube_path = joinpath(ZARR_DIR, cube_id)
    
    if !isdir(cube_path)
        return json(Dict("error" => "Cube not found"), status=404)
    end
    
    z = zopen(cube_path)
    level_0 = z["0"]
    dims = size(level_0)
    
    sample_data = level_0[1:min(64, dims[1]), 1:min(64, dims[2]), 1:min(64, dims[3])]
    
    wcs_info = get_wcs_info(cube_id)
    sources = get_detected_sources(cube_id)
    
    return json(Dict(
        "id" => cube_id,
        "dimensions" => Dict("x" => dims[1], "y" => dims[2], "z" => dims[3]),
        "data" => vec(Float32.(sample_data)),
        "wcs" => wcs_info,
        "sources" => sources
    ))
end

route("/api/cube/:id/slice", method=GET) do
    cube_id = params(:id)
    axis = get(params, :axis, "z")
    index = parse(Int, get(params, :index, "0"))
    
    cube_path = joinpath(ZARR_DIR, cube_id)
    if !isdir(cube_path)
        return json(Dict("error" => "Cube not found"), status=404)
    end
    
    z = zopen(cube_path)["0"]
    dims = size(z)
    
    slice_data = if axis == "z"
        z[:, :, min(index+1, dims[3])]
    elseif axis == "y"
        z[:, min(index+1, dims[2]), :]
    else
        z[min(index+1, dims[1]), :, :]
    end
    
    return json(Dict(
        "axis" => axis,
        "index" => index,
        "data" => vec(Float32.(slice_data)),
        "shape" => size(slice_data)
    ))
end

route("/api/spectrum", method=GET) do
    x = parse(Float64, get(params, :x, "0"))
    y = parse(Float64, get(params, :y, "0"))
    z = parse(Float64, get(params, :z, "0"))
    cube_id = get(params, :cube, "default")
    
    spectrum = generate_spectrum(x, y, z, 100)
    
    return json(Dict(
        "position" => Dict("x" => x, "y" => y, "z" => z),
        "wavelength" => spectrum["wavelength"],
        "flux" => spectrum["flux"],
        "peaks" => spectrum["peaks"]
    ))
end

route("/api/sources", method=GET) do
    cube_id = get(params, :cube, "default")
    sources = get_detected_sources(cube_id)
    return json(sources)
end

route("/api/sources", method=POST) do
    data = jsonpayload()
    cube_id = get(data, :cube_id, "default")
    
    source = Dict(
        "id" => string(uuid4()),
        "name" => get(data, :name, "Source"),
        "type" => get(data, :type, "unknown"),
        "position" => get(data, :position, Dict("x" => 0, "y" => 0, "z" => 0)),
        "world_position" => get(data, :worldPosition, Dict("x" => 0, "y" => 0, "z" => 0)),
        "redshift" => get(data, :redshift, 0.0),
        "magnitude" => get(data, :magnitude, nothing),
        "snr" => get(data, :snr, nothing),
        "notes" => get(data, :notes, ""),
        "created_at" => now()
    )
    
    push!(get_sources_list(cube_id), source)
    
    return json(source)
end

route("/api/sources/:id", method=PUT) do
    source_id = params(:id)
    data = jsonpayload()
    return json(Dict("status" => "updated", "id" => source_id))
end

route("/api/sources/:id", method=DELETE) do
    source_id = params(:id)
    return json(Dict("status" => "deleted", "id" => source_id))
end

route("/api/sources/export", method=POST) do
    data = jsonpayload()
    source_ids = get(data, :source_ids, [])
    format = get(data, :format, "votable")
    
    if format == "votable"
        votable = generate_votable(source_ids)
        return json(Dict("format" => "votable", "content" => votable))
    else
        return json(Dict("error" => "Unsupported format"), status=400)
    end
end

route("/api/detect-sources", method=POST) do
    data = jsonpayload()
    cube_id = get(data, :cube_id, "default")
    threshold = get(data, :threshold, 3.0)
    min_area = get(data, :min_area, 5)
    
    sources = detect_sources_3d(cube_id, threshold, min_area)
    
    return json(Dict(
        "count" => length(sources),
        "sources" => sources
    ))
end

route("/api/fits/upload", method=POST) do
    files = filespayload()
    if isempty(files)
        return json(Dict("error" => "No file uploaded"), status=400)
    end
    
    fits_file = first(files)
    filename = joinpath(DATA_DIR, fits_file.name)
    write(filename, fits_file.data)
    
    cube_info = process_fits_file(filename)
    
    return json(Dict(
        "status" => "success",
        "cube" => cube_info
    ))
end

route("/api/cubes", method=GET) do
    cubes = []
    if isdir(ZARR_DIR)
        for name in readdir(ZARR_DIR)
            path = joinpath(ZARR_DIR, name)
            if isdir(path)
                push!(cubes, Dict("id" => name, "name" => name))
            end
        end
    end
    return json(cubes)
end

route("/api/wcs/convert", method=POST) do
    data = jsonpayload()
    cube_id = get(data, :cube_id, "default")
    pixel_coords = get(data, :pixel, [0, 0, 0])
    coord_frame = get(data, :coord_frame, "")
    
    if coord_frame != "" && coord_frame != "icrs"
        CUBE_COORD_FRAMES[cube_id] = Symbol(coord_frame)
    end
    
    world_coords = pixel_to_world(cube_id, pixel_coords)
    
    native_coords = if haskey(CUBE_COORD_FRAMES, cube_id) && CUBE_COORD_FRAMES[cube_id] == :galactic
        l = pixel_coords[1] * 0.00027778
        b = pixel_coords[2] * 0.00027778
        Dict("lon" => l, "lat" => b, "frame" => "galactic")
    else
        Dict("lon" => pixel_coords[1] * 0.00027778, "lat" => pixel_coords[2] * 0.00027778, "frame" => "icrs")
    end
    
    return json(Dict(
        "pixel" => pixel_coords,
        "world" => world_coords,
        "native" => native_coords,
        "coord_frame" => string(get(CUBE_COORD_FRAMES, cube_id, :icrs))
    ))
end

route("/api/health", method=GET) do
    return json(Dict(
        "status" => "ok",
        "timestamp" => now(),
        "version" => "0.1.0"
    ))
end

route("/ws") do
    ws = getws()
    client_id = string(uuid4())
    connected_clients[client_id] = ws
    
    try
        for msg in ws
            handle_ws_message(client_id, msg)
        end
    finally
        delete!(connected_clients, client_id)
    end
end

up(8080, "0.0.0.0", async=false)
