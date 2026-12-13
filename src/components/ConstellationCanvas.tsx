import React from 'react';

interface ConstellationCanvasProps {
  theme: 'dark' | 'light';
}

export const ConstellationCanvas: React.FC<ConstellationCanvasProps> = ({
  theme,
}) => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Tactile Paper Color & Grain Texture — both layers stay pre-mounted for zero-stutter theme switches */}
      <div
        className={`absolute inset-0 will-change-[opacity] ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#F6F6F6]"
          style={{
            backgroundImage: "url('/assets/aistudio/paper_texture_seamless.png')",
            backgroundRepeat: 'repeat',
            backgroundSize: '640px 640px',
          }}
        />
        {/* Fine Micro-Fiber Paper Tooth Overlay for Light Paper */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.22] mix-blend-multiply">
          <filter id="fine-paper-grain-light">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.96
                      0 0 0 0 0.96
                      0 0 0 0 0.96
                      0 0 0 0.35 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#fine-paper-grain-light)"
          />
        </svg>
      </div>

      <div
        className={`absolute inset-0 will-change-[opacity] ${
          theme === 'dark' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#0F0F10]"
          style={{
            backgroundImage:
              "url('/assets/aistudio/paper_texture_dark_seamless.png')",
            backgroundRepeat: 'repeat',
            backgroundSize: '640px 640px',
          }}
        />
        {/* Fine Micro-Fiber Paper Tooth Overlay for Matte Black Cardstock Paper */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.18] mix-blend-screen">
          <filter id="fine-paper-grain-dark">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.14
                      0 0 0 0 0.14
                      0 0 0 0 0.15
                      0 0 0 0.32 0"
            />
          </filter>
          <rect
            width="100%"
            height="100%"
            filter="url(#fine-paper-grain-dark)"
          />
        </svg>
      </div>
    </div>
  );
};
