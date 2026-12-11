// TextureFilter.jsx
export default function TextureFilter({
    id,
    size = 4,        // Size из Figma
    radius = 4,      // Radius из Figma
    octaves = 1,
    seed = 2,
    region = { x: "-10%", y: "-10%", width: "120%", height: "120%" },
}) {
    return (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
            <filter id={id} {...region}>
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency={1 / size}
                    numOctaves={octaves}
                    seed={seed}
                    result="noise"
                />
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale={radius * 2}
                    xChannelSelector="R"
                    yChannelSelector="G"
                />
            </filter>
        </svg>
    );
}