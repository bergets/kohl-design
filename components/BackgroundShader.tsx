"use client";

import { ShaderMount } from "@paper-design/shaders-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const SUNPRINT_FRAGMENT_SHADER = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec4 u_colorBack;
uniform vec4 u_colorWash;
uniform vec4 u_colorSun;

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 p = (uv - vec2(0.68, 0.45)) * aspect;

  float t = u_time * 0.34;

  // Dappled conservatory leaf shadows drifting in breeze
  float sway = noise(p * 2.2 + vec2(t * 0.85, -t * 0.55));
  float angle = atan(p.y, p.x) + sway * 0.72;
  float dist = length(p);

  // Overlapping botanical frond lobes
  float frondA = sin(angle * 7.0 + dist * 4.5 - t * 1.15);
  float frondB = cos(angle * 5.0 - dist * 3.2 + t * 0.95);
  float shadow = smoothstep(-0.2, 0.75, frondA * 0.55 + frondB * 0.45);

  // Sun-warmed diagonal light beam from top-right
  vec2 sunOrigin = vec2(0.82 + sin(t * 0.5) * 0.04, 0.85 + cos(t * 0.4) * 0.03);
  float sunBeam = smoothstep(1.3, 0.1, length((uv - sunOrigin) * aspect));
  float dapple = mix(0.25, 1.0, shadow) * sunBeam;

  // Paper fiber grain
  float grain = (hash(gl_FragCoord.xy) - 0.5) * 0.022;

  vec3 col = mix(u_colorBack.rgb, u_colorWash.rgb, sunBeam * 0.65);
  col = mix(col, u_colorSun.rgb, dapple * 0.55);
  col += grain;

  fragColor = vec4(col, 1.0);
}
`;

export default function BackgroundShader() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Use dark colors as default to match the previous dark mode preference until mounted
    // or checks resolvedTheme if mounted.
    const isDark = mounted ? resolvedTheme === "dark" : true;

    return (
        <motion.div
            style={{ viewTransitionName: "background-shader" }}
            className="absolute inset-0 -z-10 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
        >
            <ShaderMount
                key={isDark ? "dark" : "light"}
                fragmentShader={SUNPRINT_FRAGMENT_SHADER}
                speed={1.0}
                uniforms={{
                    u_colorBack: isDark ? [0.004, 0.075, 0.06, 1] : [0.965, 0.98, 0.975, 1],
                    u_colorWash: isDark ? [0.02, 0.22, 0.17, 1] : [0.8, 0.9, 0.87, 1],
                    u_colorSun: isDark ? [0.16, 0.36, 0.3, 1] : [0.65, 0.82, 0.77, 1],
                }}
                style={{ width: "100%", height: "100%" }}
            />
        </motion.div>
    );
}
