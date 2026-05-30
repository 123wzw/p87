module VOExport

using DataFrames
using Dates

export generate_votable, votable_to_xml

function generate_votable(sources::Vector{Dict}; 
                          table_name::String="sources",
                          description::String="Astronomical source catalog")
    
    xml = """<?xml version="1.0" encoding="UTF-8"?>
<VOTABLE version="1.4" 
         xmlns="http://www.ivoa.net/xml/VOTable/v1.4"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://www.ivoa.net/xml/VOTable/v1.4 
                             http://www.ivoa.net/xml/VOTable/v1.4/VOTable.xsd">
"""
    
    xml *= "  <DESCRIPTION>$description</DESCRIPTION>\n"
    
    xml *= "  <RESOURCE type=\"results\">\n"
    xml *= "    <TABLE name=\"$table_name\">\n"
    
    xml *= generate_fields(sources)
    
    xml *= "      <DATA>\n"
    xml *= "        <TABLEDATA>\n"
    
    for source in sources
        xml *= generate_row(source)
    end
    
    xml *= "        </TABLEDATA>\n"
    xml *= "      </DATA>\n"
    xml *= "    </TABLE>\n"
    xml *= "  </RESOURCE>\n"
    xml *= "</VOTABLE>\n"
    
    return xml
end

function generate_fields(sources::Vector{Dict})
    if isempty(sources)
        return ""
    end
    
    field_defs = [
        ("ID", "char", "*", "Unique identifier"),
        ("NAME", "char", "*", "Source name"),
        ("TYPE", "char", "*", "Source type"),
        ("RA", "double", "deg", "Right ascension"),
        ("DEC", "double", "deg", "Declination"),
        ("X_PIXEL", "float", "pixel", "X pixel coordinate"),
        ("Y_PIXEL", "float", "pixel", "Y pixel coordinate"),
        ("Z_PIXEL", "float", "channel", "Z spectral coordinate"),
        ("REDSHIFT", "float", "", "Redshift"),
        ("FLUX", "float", "Jy", "Integrated flux"),
        ("SNR", "float", "", "Signal-to-noise ratio"),
        ("MAG", "float", "mag", "Magnitude"),
        ("AREA", "int", "pixel", "Source area in pixels"),
        ("NOTES", "char", "*", "User notes"),
        ("CREATED_AT", "char", "*", "Creation timestamp")
    ]
    
    xml = ""
    for (name, datatype, unit, description) in field_defs
        xml *= "      <FIELD ID=\"$name\" name=\"$name\" datatype=\"$datatype\""
        if unit != ""
            xml *= " unit=\"$unit\""
        end
        xml *= ">\n"
        xml *= "        <DESCRIPTION>$description</DESCRIPTION>\n"
        xml *= "      </FIELD>\n"
    end
    
    return xml
end

function generate_row(source::Dict)
    id = get(source, "id", "")
    name = get(source, "name", "")
    type = get(source, "type", "")
    
    world_pos = get(source, "world_position", Dict("x" => 0, "y" => 0, "z" => 0))
    ra = get(world_pos, "x", 0.0)
    dec = get(world_pos, "y", 0.0)
    
    pixel_pos = get(source, "position", Dict("x" => 0, "y" => 0, "z" => 0))
    x_pix = get(pixel_pos, "x", 0.0)
    y_pix = get(pixel_pos, "y", 0.0)
    z_pix = get(pixel_pos, "z", 0.0)
    
    redshift = get(source, "redshift", 0.0)
    flux = get(source, "flux", 0.0)
    snr = get(source, "snr", 0.0)
    mag = get(source, "magnitude", "")
    area = get(source, "area", 0)
    notes = get(source, "notes", "")
    created_at = get(source, "created_at", "")
    
    return """          <TR>
            <TD>$id</TD>
            <TD>$name</TD>
            <TD>$type</TD>
            <TD>$ra</TD>
            <TD>$dec</TD>
            <TD>$x_pix</TD>
            <TD>$y_pix</TD>
            <TD>$z_pix</TD>
            <TD>$redshift</TD>
            <TD>$flux</TD>
            <TD>$snr</TD>
            <TD>$mag</TD>
            <TD>$area</TD>
            <TD>$notes</TD>
            <TD>$created_at</TD>
          </TR>
"""
end

function parse_votable(xml_content::String)
    sources = []
    
    m = match(r"<TABLEDATA>(.*?)</TABLEDATA>", xml_content, dotall=true)
    if m !== nothing
        table_data = m[1]
        row_matches = collect(eachmatch(r"<TR>(.*?)</TR>", table_data, dotall=true))
        
        for row_match in row_matches
            cells = collect(eachmatch(r"<TD>(.*?)</TD>", row_match[1]))
            values = [c[1] for c in cells]
            
            if length(values) >= 15
                source = Dict(
                    "id" => values[1],
                    "name" => values[2],
                    "type" => values[3],
                    "world_position" => Dict("x" => parse(Float64, values[4]), "y" => parse(Float64, values[5])),
                    "position" => Dict("x" => parse(Float64, values[6]), "y" => parse(Float64, values[7]), "z" => parse(Float64, values[8])),
                    "redshift" => parse(Float64, values[9]),
                    "flux" => parse(Float64, values[10]),
                    "snr" => parse(Float64, values[11]),
                    "magnitude" => values[12] != "" ? parse(Float64, values[12]) : nothing,
                    "area" => parse(Int, values[13]),
                    "notes" => values[14],
                    "created_at" => values[15]
                )
                push!(sources, source)
            end
        end
    end
    
    return sources
end

function generate_csv(sources::Vector{Dict})
    if isempty(sources)
        return ""
    end
    
    headers = ["id", "name", "type", "ra", "dec", "x_pixel", "y_pixel", "z_pixel", 
               "redshift", "flux", "snr", "magnitude", "area", "notes", "created_at"]
    
    csv = join(headers, ",") * "\n"
    
    for source in sources
        world_pos = get(source, "world_position", Dict("x" => 0, "y" => 0))
        pixel_pos = get(source, "position", Dict("x" => 0, "y" => 0, "z" => 0))
        
        row = [
            get(source, "id", ""),
            get(source, "name", ""),
            get(source, "type", ""),
            get(world_pos, "x", 0.0),
            get(world_pos, "y", 0.0),
            get(pixel_pos, "x", 0.0),
            get(pixel_pos, "y", 0.0),
            get(pixel_pos, "z", 0.0),
            get(source, "redshift", 0.0),
            get(source, "flux", 0.0),
            get(source, "snr", 0.0),
            get(source, "magnitude", ""),
            get(source, "area", 0),
            get(source, "notes", ""),
            get(source, "created_at", "")
        ]
        
        csv *= join(string.(row), ",") * "\n"
    end
    
    return csv
end

end
