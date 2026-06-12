/** Cached result — one lightweight canvas probe per session (no THREE.WebGLRenderer). */
let cached: boolean | null = null;

/**
 * Probe for WebGL2 specifically: modern three.js only creates WebGL2
 * contexts, so a WebGL1-only environment (old or blocklisted GPU drivers,
 * some VMs and remote desktops) must be treated as not capable.
 *
 * Falling back to WebGL1 here previously reported capable=true and
 * THREE.WebGLRenderer then crashed with "Failed to create a WebGL2
 * context" when the reel intro mounted.
 */
export function probeWebGL(): boolean {
  if (cached !== null) return cached;
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const attrs: WebGLContextAttributes = {
      alpha: true,
      antialias: true,
      failIfMajorPerformanceCaveat: false,
      powerPreference: "default",
    };
    const gl = canvas.getContext("webgl2", attrs);
    if (!gl) {
      cached = false;
      return false;
    }
    const ext = gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
    cached = true;
    return true;
  } catch {
    cached = false;
    return false;
  }
}
