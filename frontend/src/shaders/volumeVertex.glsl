uniform vec3 uBrickOffset;
uniform vec3 uBrickScale;

varying vec3 vWorldPosition;
varying vec3 vLocalPosition;
varying vec3 vBrickUVW;

void main() {
    vLocalPosition = position;
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    vBrickUVW = (position - uBrickOffset) * uBrickScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
