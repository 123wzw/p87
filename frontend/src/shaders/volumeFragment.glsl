uniform sampler3D uVolumeData;
uniform sampler2D uTransferFunc;
uniform vec3 uVolumeSize;
uniform float uSampleRate;
uniform float uBrightness;
uniform float uDensity;
uniform float uThreshold;
uniform vec3 uChannelMix;
uniform vec3 uBrickOffset;
uniform vec3 uBrickScale;
uniform vec3 uBrickMin;
uniform vec3 uBrickMax;

varying vec3 vWorldPosition;
varying vec3 vLocalPosition;
varying vec3 vBrickUVW;

vec3 rayBoxIntersect(vec3 ro, vec3 rd, vec3 boxMin, vec3 boxMax) {
    vec3 tMin = (boxMin - ro) / rd;
    vec3 tMax = (boxMax - ro) / rd;
    vec3 t1 = min(tMin, tMax);
    vec3 t2 = max(tMin, tMax);
    float tNear = max(max(t1.x, t1.y), t1.z);
    float tFar = min(min(t2.x, t2.y), t2.z);
    return vec3(tNear, tFar, tFar - tNear);
}

vec4 applyTransferFunction(float intensity) {
    return texture2D(uTransferFunc, vec2(intensity, 0.5));
}

void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPosition - cameraPosition);
    
    vec3 intersect = rayBoxIntersect(ro, rd, uBrickMin, uBrickMax);
    float tNear = intersect.x;
    float tFar = intersect.y;
    
    if (tFar < 0.0 || tNear > tFar) {
        discard;
    }
    
    tNear = max(tNear, 0.0);
    
    float stepSize = (1.0 / uSampleRate) * 0.01;
    int maxSteps = int((tFar - tNear) / stepSize) + 1;
    maxSteps = min(maxSteps, 512);
    
    vec4 dst = vec4(0.0);
    
    for (int i = 0; i < 512; i++) {
        if (i >= maxSteps) break;
        if (dst.a >= 0.99) break;
        
        float t = tNear + float(i) * stepSize;
        vec3 pos = ro + rd * t;
        
        vec3 brickLocal = (pos - uBrickOffset) * uBrickScale;
        
        if (brickLocal.x < 0.0 || brickLocal.x > 1.0 ||
            brickLocal.y < 0.0 || brickLocal.y > 1.0 ||
            brickLocal.z < 0.0 || brickLocal.z > 1.0) {
            continue;
        }
        
        float intensity = texture3D(uVolumeData, brickLocal).r;
        
        if (intensity < uThreshold) continue;
        
        vec4 color = applyTransferFunction(intensity);
        color.rgb *= uBrightness;
        color.a *= uDensity * stepSize * 100.0;
        
        dst.rgb += (1.0 - dst.a) * color.rgb * color.a;
        dst.a += (1.0 - dst.a) * color.a;
    }
    
    if (dst.a < 0.01) {
        discard;
    }
    
    gl_FragColor = vec4(dst.rgb, dst.a);
}
