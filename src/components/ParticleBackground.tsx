import React from "react";

export const ParticleBackground = () => {
    return (
        <div
            className="absolute inset-0 -z-10"
            style={{
                background:
                    "radial-gradient(circle at top, rgba(99,102,241,0.15), transparent 50%)",
            }}
        />
    );
};

export default ParticleBackground;