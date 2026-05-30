module SourceDetection

using Photometry
using ImageFiltering
using Statistics
using LinearAlgebra

export detect_sources, Source, calculate_aperture_photometry

struct Source
    id::String
    x::Float64
    y::Float64
    z::Float64
    flux::Float64
    snr::Float64
    area::Int
    magnitude::Union{Float64, Nothing}
    name::String
end

function detect_sources(data::Array{Float32, 3}; 
                       threshold::Float64=3.0, 
                       min_area::Int=5)::Vector{Source}
    
    mean_val = mean(data)
    std_val = std(data)
    threshold_val = mean_val + threshold * std_val
    
    mask = data .> threshold_val
    
    sources = Source[]
    visited = falses(size(mask))
    
    for z in 1:size(mask, 3)
        for y in 1:size(mask, 2)
            for x in 1:size(mask, 1)
                if mask[x, y, z] && !visited[x, y, z]
                    region = flood_fill_3d(mask, visited, x, y, z)
                    if length(region) >= min_area
                        centroid = compute_centroid(data, region)
                        flux = compute_flux(data, region)
                        snr = compute_snr(data, region)
                        
                        push!(sources, Source(
                            string(length(sources) + 1),
                            centroid[1],
                            centroid[2],
                            centroid[3],
                            flux,
                            snr,
                            length(region),
                            nothing,
                            "Source_$(length(sources) + 1"
                        ))
                    end
                end
            end
        end
    end
    
    return sources
end

function flood_fill_3d(mask::BitArray{3}, visited::BitArray{3}, x::Int, y::Int, z::Int)::Vector{Tuple{Int, Int, Int}}
    region = Tuple{Int, Int, Int}[]
    stack = [(x, y, z)]
    
    while !isempty(stack)
        cx, cy, cz = pop!(stack)
        
        if cx < 1 || cx > size(mask, 1) || 
           cy < 1 || cy > size(mask, 2) || 
           cz < 1 || cz > size(mask, 3)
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

function compute_centroid(data::Array{Float32, 3}, 
                        region::Vector{Tuple{Int, Int, Int}})::Vector{Float64}
    if isempty(region)
        return [0.0, 0.0, 0.0
    end
    
    sum_x = sum_y = sum_z = sum_weight = 0.0
    
    for (x, y, z) in region
        weight = data[x, y, z]
        sum_x += x * weight
        sum_y += y * weight
        sum_z += z * weight
        sum_weight += weight
    end
    
    return [sum_x / sum_weight, sum_y / sum_weight, sum_z / sum_weight
end

function compute_flux(data::Array{Float32, 3}, 
                      region::Vector{Tuple{Int, Int, Int}})::Float64
    return sum(data[x, y, z] for (x, y, z) in region)
end

function compute_snr(data::Array{Float32, 3}, 
                     region::Vector{Tuple{Int, Int, Int}})::Float64
    if isempty(region)
        return 0.0
    end
    
    values = [data[x, y, z] for (x, y, z) in region]
    return mean(values) / (std(values) + 1e-10)
end

function calculate_aperture_photometry(data::Matrix{Float32}, 
                                        x::Float64, 
                                        y::Float64, 
                                        radius::Float64)
    ny, nx = size(data)
    
    aperture_circle = CircularAperture([x], [y], radius)
    
    return photometry(data, aperture_circle)
end

function detect_sources_2d(image::Matrix{Float32};
                       threshold::Float64=3.0,
                       min_area::Int=5)
    mean_val = mean(image)
    std_val = std(image)
    threshold_val = mean_val + threshold * std_val
    
    mask = image .> threshold_val
    
    label_map = label_components(mask)
    regions = component_centroids(label_map)
    
    sources = []
    for (i, region) in enumerate(regions)
        if length(region) >= min_area
            x, y = Tuple(region)
            flux = sum(image[x, y])
            push!(sources, Dict(
                "id" => i,
                "x" => x,
                "y" => y,
                "flux" => flux
            ))
        end
    end
    
    return sources
end

function compute_centroids(label_map)
    regions = Dict{Int, Vector{CartesianIndex{2}}}()
    
    for idx in eachindex(label_map)
        if label_map[idx] != 0
            if !haskey(regions, label_map[idx])
                regions[label_map[idx]] = []
            end
            push!(regions[label_map[idx]], idx)
        end
    end
    
    return values(regions)
end

end
