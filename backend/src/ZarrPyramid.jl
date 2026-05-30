module ZarrPyramid

using Zarr
using Statistics

export create_pyramid, get_level_data, get_chunk

function create_pyramid(data::Array{Float32, 3}, 
                        output_path::String, 
                        num_levels::Int=4;
                        chunk_size::Tuple{Int, Int, Int}=(64, 64, 64))
    
    mkpath(output_path)
    
    current_data = data
    
    for level in 0:num_levels-1
        level_path = joinpath(output_path, string(level))
        
        z = zcreate(Float32, size(current_data)..., 
                   path=level_path, 
                   chunks=chunk_size,
                   compressor=Zarr.BloscCompressor(cname="lz4", clevel=5))
        
        z[:, :, :] = current_data
        
        if level < num_levels - 1
            current_data = downsample_3d_average(current_data)
        end
    end
    
    return output_path
end

function downsample_3d_average(data::Array{Float32, 3})::Array{Float32, 3}
    nx, ny, nz = size(data)
    
    new_nx = max(1, nx ÷ 2)
    new_ny = max(1, ny ÷ 2)
    new_nz = max(1, nz ÷ 2)
    
    result = zeros(Float32, new_nx, new_ny, new_nz)
    
    for z in 1:new_nz
        for y in 1:new_ny
            for x in 1:new_nx
                x0 = 2x - 1
                y0 = 2y - 1
                z0 = 2z - 1
                x1 = min(2x, nx)
                y1 = min(2y, ny)
                z1 = min(2z, nz)
                
                @views result[x, y, z] = mean(data[x0:x1, y0:y1, z0:z1])
            end
        end
    end
    
    return result
end

function downsample_3d_max(data::Array{Float32, 3})::Array{Float32, 3}
    nx, ny, nz = size(data)
    
    new_nx = max(1, nx ÷ 2)
    new_ny = max(1, ny ÷ 2)
    new_nz = max(1, nz ÷ 2)
    
    result = zeros(Float32, new_nx, new_ny, new_nz)
    
    for z in 1:new_nz
        for y in 1:new_ny
            for x in 1:new_nx
                x0 = 2x - 1
                y0 = 2y - 1
                z0 = 2z - 1
                x1 = min(2x, nx)
                y1 = min(2y, ny)
                z1 = min(2z, nz)
                
                @views result[x, y, z] = maximum(data[x0:x1, y0:y1, z0:z1])
            end
        end
    end
    
    return result
end

function get_level_data(pyramid_path::String, level::Int)
    level_path = joinpath(pyramid_path, string(level))
    if !isdir(level_path)
        error("Level $level not found in pyramid")
    end
    
    z = zopen(level_path)
    return z[:, :, :]
end

function get_chunk(pyramid_path::String, level::Int, 
                   x_range::UnitRange{Int}, 
                   y_range::UnitRange{Int}, 
                   z_range::UnitRange{Int})
    level_path = joinpath(pyramid_path, string(level))
    if !isdir(level_path)
        error("Level $level not found in pyramid")
    end
    
    z = zopen(level_path)
    return z[x_range, y_range, z_range]
end

function get_spectrum(pyramid_path::String, x::Int, y::Int)
    level_path = joinpath(pyramid_path, "0")
    z = zopen(level_path)
    return z[x, y, :]
end

function get_slice(pyramid_path::String, level::Int, axis::Symbol, index::Int)
    level_path = joinpath(pyramid_path, string(level))
    z = zopen(level_path)
    
    if axis == :z
        return z[:, :, index]
    elseif axis == :y
        return z[:, index, :]
    elseif axis == :x
        return z[index, :, :]
    else
        error("Invalid axis: $axis")
    end
end

function get_pyramid_info(pyramid_path::String)
    levels = readdir(pyramid_path)
    filter!(l -> isdir(joinpath(pyramid_path, l)), levels)
    
    level_info = Dict()
    
    for level in levels
        z = zopen(joinpath(pyramid_path, level))
        level_info[level] = Dict(
            "shape" => size(z),
            "chunks" => z.metadata.chunks,
            "dtype" => string(eltype(z))
        )
    end
    
    return Dict(
        "num_levels" => length(levels),
        "levels" => level_info
    )
end

end
