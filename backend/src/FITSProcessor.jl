module FITSProcessor

using FITSIO, WCS
using Statistics
using LinearAlgebra

export load_fits_cube, extract_wcs, get_spectrum_at_position,
       pixel_to_icrs, galactic_to_icrs, detect_coordinate_frame

struct FitsCube
    data::Array{Float32, 3}
    header::FITSHeader
    wcs::WCSTransform
    dimensions::Tuple{Int, Int, Int}
    coord_frame::Symbol
end

const GALACTIC_TO_FK4_ROTATION = [
    -0.066988739415  -0.872755765852  -0.483538914632;
     0.492728466075  -0.450346958020   0.744584633283;
    -0.867600811151  -0.188374601723   0.460199784784
]

const GALACTIC_TO_FK5_ROTATION = [
    -0.054875539726  -0.873437108010  -0.483834985808;
     0.494109453312  -0.444829589425   0.746982251810;
    -0.867666135858  -0.198076386122   0.455983795705
]

const FK5_TO_ICRS_DRA  = -0.02260671  / 3600.0
const FK5_TO_ICRS_DDEC =  0.01353366  / 3600.0
const FK5_TO_ICRS_EPOCH = 2000.0

const FK4_FK5_RA_OFFSET  = -0.0643120  / 3600.0
const FK4_FK5_DEC_OFFSET = -0.0249410  / 3600.0

function detect_coordinate_frame(wcs::WCSTransform)::Symbol
    ctype1 = get(wcs.ctype, 1, "")
    ctype2 = get(wcs.ctype, 2, "")
    
    if occursin("GLON", uppercase(ctype1)) || occursin("GLAT", uppercase(ctype2))
        return :galactic
    elseif occursin("ELON", uppercase(ctype1)) || occursin("ELAT", uppercase(ctype2))
        return :ecliptic
    elseif occursin("RA", uppercase(ctype1)) || occursin("DEC", uppercase(ctype2))
        radesys = get(wcs.radesys, "")
        if occursin("FK4", uppercase(radesys))
            return :fk4
        elseif occursin("FK5", uppercase(radesys))
            return :fk5
        else
            return :icrs
        end
    end
    
    return :unknown
end

function detect_coordinate_frame(header::FITSHeader)::Symbol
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
    
    return :unknown
end

function galactic_to_icrs(l_deg::Float64, b_deg::Float64)::Tuple{Float64, Float64}
    l_rad = deg2rad(l_deg)
    b_rad = deg2rad(b_deg)
    
    cos_b = cos(b_rad)
    sin_b = sin(b_rad)
    cos_l = cos(l_rad)
    sin_l = sin(l_rad)
    
    x_gal = cos_b * cos_l
    y_gal = cos_b * sin_l
    z_gal = sin_b
    
    v_gal = [x_gal, y_gal, z_gal]
    
    v_fk4 = GALACTIC_TO_FK4_ROTATION * v_gal
    
    ra_fk4 = atan(v_fk4[2], v_fk4[1])
    if ra_fk4 < 0
        ra_fk4 += 2π
    end
    dec_fk4 = asin(clamp(v_fk4[3], -1.0, 1.0))
    
    ra_fk4_deg = rad2deg(ra_fk4)
    dec_fk4_deg = rad2deg(dec_fk4)
    
    ra_fk5_deg, dec_fk5_deg = fk4_to_fk5_bessel(ra_fk4_deg, dec_fk4_deg)
    
    ra_fk5_rad = deg2rad(ra_fk5_deg)
    dec_fk5_rad = deg2rad(dec_fk5_deg)
    
    dra_icrs = fk5_to_icrs_dra_rad(ra_fk5_rad, dec_fk5_rad)
    ddec_icrs = fk5_to_icrs_ddec_rad(ra_fk5_rad, dec_fk5_rad)
    
    ra_icrs_deg = ra_fk5_deg + rad2deg(dra_icrs)
    dec_icrs_deg = dec_fk5_deg + rad2deg(ddec_icrs)
    
    if ra_icrs_deg < 0
        ra_icrs_deg += 360.0
    elseif ra_icrs_deg >= 360.0
        ra_icrs_deg -= 360.0
    end
    
    return (ra_icrs_deg, dec_icrs_deg)
end

function fk5_to_icrs_dra_rad(ra_rad::Float64, dec_rad::Float64)::Float64
    cos_dec = cos(dec_rad)
    if abs(cos_dec) < 1e-10
        return 0.0
    end
    return deg2rad(FK5_TO_ICRS_DRA / cos_dec)
end

function fk5_to_icrs_ddec_rad(ra_rad::Float64, dec_rad::Float64)::Float64
    return deg2rad(FK5_TO_ICRS_DDEC)
end

function fk4_to_fk5_bessel(ra_b4::Float64, dec_b4::Float64; 
                           equinox::Float64=1950.0, epoch::Float64=1950.0)::Tuple{Float64, Float64}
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
    
    ra_m = deg2rad((-3.075 + 1.336 * sin(ra_rad) * tan(dec_rad)) / 3600.0)
    dec_m = deg2rad((-16.837 - 10.740 * sin(dec_rad) - 8.705 * cos(ra_rad) * cos(dec_rad) - 0.360 * sin(ra_rad) * cos(dec_rad) * tan(dec_rad) * ((epoch - equinox) / 100.0)) / 3600.0)
    
    x_m = v_prec[1]
    y_m = v_prec[2]
    z_m = v_prec[3]
    
    x_corr = x_m * (1.0 + 1.0e-6 * (-2.456e-3 * y_m - 2.505e-3 * z_m))
    y_corr = y_m * (1.0 + 1.0e-6 * (-2.456e-3 * x_m))
    z_corr = z_m * (1.0 + 1.0e-6 * (-2.505e-3 * x_m))
    
    v_corr = [x_corr, y_corr, z_corr]
    v_corr = v_corr / norm(v_corr)
    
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

function pixel_to_icrs(wcs::WCSTransform, coord_frame::Symbol, 
                       pixel_x::Float64, pixel_y::Float64)::Tuple{Float64, Float64}
    world_coords = WCS.pix2world(wcs, [pixel_x, pixel_y])
    
    native_lon = world_coords[1]
    native_lat = world_coords[2]
    
    if coord_frame == :icrs || coord_frame == :fk5
        return (native_lon, native_lat)
    elseif coord_frame == :galactic
        return galactic_to_icrs(native_lon, native_lat)
    elseif coord_frame == :fk4
        ra_fk5, dec_fk5 = fk4_to_fk5_bessel(native_lon, native_lat)
        ra_icrs = ra_fk5 + FK5_TO_ICRS_DRA / cos(deg2rad(dec_fk5))
        dec_icrs = dec_fk5 + FK5_TO_ICRS_DDEC
        return (ra_icrs, dec_icrs)
    elseif coord_frame == :ecliptic
        return ecliptic_to_icrs(native_lon, native_lat)
    else
        @warn "Unknown coordinate frame, returning native coordinates as-is"
        return (native_lon, native_lat)
    end
end

function ecliptic_to_icrs(lambda_deg::Float64, beta_deg::Float64;
                          obliquity::Float64=23.4392911)::Tuple{Float64, Float64}
    eps = deg2rad(obliquity)
    lam = deg2rad(lambda_deg)
    bet = deg2rad(beta_deg)
    
    cos_eps = cos(eps)
    sin_eps = sin(eps)
    cos_lam = cos(lam)
    sin_lam = sin(lam)
    cos_bet = cos(bet)
    sin_bet = sin(bet)
    
    ra = atan(cos_bet * sin_lam * cos_eps - sin_bet * sin_eps,
              cos_bet * cos_lam)
    dec = asin(clamp(sin_bet * cos_eps + cos_bet * sin_lam * sin_eps, -1.0, 1.0))
    
    if ra < 0
        ra += 2π
    end
    
    return (rad2deg(ra), rad2deg(dec))
end

function load_fits_cube(filename::String)::FitsCube
    f = FITS(filename)
    hdu = f[1]
    data = read(hdu)
    header = read_header(hdu)
    
    dims = size(data)
    if ndims(data) == 2
        data = reshape(data, (dims[1], dims[2], 1))
    elseif ndims(data) != 3
        error("FITS file must contain 2D or 3D data")
    end
    
    wcs = try
        WCS.from_header(String(header))
    catch
        @warn "Failed to parse WCS, using default"
        WCSTransform(3)
    end
    
    coord_frame = detect_coordinate_frame(header)
    @info "Detected coordinate frame: $coord_frame"
    
    close(f)
    
    return FitsCube(data, header, wcs, size(data), coord_frame)
end

function extract_wcs(header::FITSHeader)
    return WCS.from_header(String(header))
end

function get_spectrum_at_position(cube::FitsCube, x::Int, y::Int)
    if x < 1 || x > cube.dimensions[1] || y < 1 || y > cube.dimensions[2]
        error("Position out of bounds")
    end
    
    return cube.data[x, y, :]
end

function get_slice(cube::FitsCube, axis::Symbol, index::Int)
    if axis == :z
        return cube.data[:, :, index]
    elseif axis == :y
        return cube.data[:, index, :]
    elseif axis == :x
        return cube.data[index, :, :]
    else
        error("Invalid axis")
    end
end

function normalize_cube(cube::FitsCube)::Array{Float32, 3}
    data = cube.data
    min_val = minimum(data)
    max_val = maximum(data)
    return (data .- min_val) ./ (max_val - min_val)
end

function resample_cube(cube::FitsCube, factor::Int)::Array{Float32, 3}
    new_dims = (cube.dimensions[1] ÷ factor, 
                cube.dimensions[2] ÷ factor, 
                cube.dimensions[3] ÷ factor)
    
    result = zeros(Float32, new_dims)
    
    for z in 1:new_dims[3]
        for y in 1:new_dims[2]
            for x in 1:new_dims[1]
                x0 = (x-1)*factor + 1
                y0 = (y-1)*factor + 1
                z0 = (z-1)*factor + 1
                x1 = min(x*factor, cube.dimensions[1])
                y1 = min(y*factor, cube.dimensions[2])
                z1 = min(z*factor, cube.dimensions[3])
                
                result[x, y, z] = mean(cube.data[x0:x1, y0:y1, z0:z1])
            end
        end
    end
    
    return result
end

end
