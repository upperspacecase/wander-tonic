import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

const PAPER = '#FAF8F4';
const INK = '#161513';
const MUTED = '#7A746A';
const LINE = '#E7E2D8';
const EMBER = '#D2632A';
const TONIC = '#E2A24B';

const ease = (input: number) =>
  Easing.bezier(0.22, 1, 0.36, 1)(Math.min(Math.max(input, 0), 1));

const fadeIn = (frame: number, start: number, dur = 12) =>
  ease((frame - start) / dur);

const fadeOut = (frame: number, start: number, dur = 12) =>
  1 - ease((frame - start) / dur);

const phase = (frame: number, start: number, end: number) => {
  if (frame < start || frame > end) return 0;
  return 1;
};

const PromptPanel: React.FC<{ frame: number }> = ({ frame }) => {
  const appear = fadeIn(frame, 0, 10);
  const leave = frame > 55 ? fadeOut(frame, 55, 12) : 1;
  const opacity = Math.min(appear, leave);

  const fullText = 'how should I rewrite this paragraph';
  const typingProgress = interpolate(frame, [4, 50], [0, fullText.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visibleText = fullText.slice(0, Math.floor(typingProgress));
  const caretOn = Math.floor(frame / 8) % 2 === 0;

  const cursorX = interpolate(frame, [30, 55], [220, 545], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorY = interpolate(frame, [30, 55], [180, 232], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const btnHighlight = interpolate(frame, [48, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(appear, [0, 1], [16, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 110,
        left: 0,
        right: 0,
        margin: '0 auto',
        width: 660,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          background: '#FFFFFF',
          border: `1px solid ${LINE}`,
          borderRadius: 14,
          boxShadow: '0 14px 40px rgba(22,21,19,0.06)',
          padding: '20px 24px',
          fontFamily: 'Inter, sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#E6E0D2',
            }}
          />
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#E6E0D2',
            }}
          />
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#E6E0D2',
            }}
          />
          <div
            style={{
              marginLeft: 12,
              fontSize: 13,
              color: MUTED,
              letterSpacing: '0.02em',
            }}
          >
            2:58 PM — Tuesday
          </div>
        </div>
        <div
          style={{
            fontSize: 22,
            color: INK,
            lineHeight: 1.4,
            minHeight: 36,
            fontWeight: 500,
          }}
        >
          {visibleText}
          {caretOn && (
            <span
              style={{
                display: 'inline-block',
                width: 2,
                height: 22,
                background: INK,
                marginLeft: 3,
                transform: 'translateY(3px)',
              }}
            />
          )}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: 22,
          }}
        >
          <div
            style={{
              padding: '10px 18px',
              borderRadius: 10,
              background: INK,
              color: PAPER,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.01em',
              transform: `scale(${1 + btnHighlight * 0.04})`,
              boxShadow: btnHighlight
                ? `0 0 0 4px rgba(22,21,19,0.08)`
                : 'none',
              transition: 'box-shadow 120ms ease',
            }}
          >
            Ask Claude
          </div>
        </div>
      </div>

      {/* Cursor arrow */}
      <svg
        width="24"
        height="28"
        viewBox="0 0 24 28"
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 2px 4px rgba(22,21,19,0.18))',
        }}
      >
        <path
          d="M2 2 L2 22 L8 17 L11 24 L14 22 L11 15 L18 15 Z"
          fill={INK}
          stroke={PAPER}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const Cup: React.FC<{ frame: number }> = ({ frame }) => {
  const appear = fadeIn(frame, 55, 14);
  const leave = frame > 165 ? fadeOut(frame, 165, 14) : 1;
  const opacity = Math.min(appear, leave);

  // Liquid fill 0 to 1 between frames 64 and 96
  const fillLevel = interpolate(frame, [64, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Pouring stream height (visible 60-95)
  const streamOpacity = interpolate(frame, [60, 64, 92, 96], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Steam after 100
  const steamOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const liquidY = 250 - fillLevel * 130;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 150,
        margin: '0 auto',
        width: 360,
        height: 360,
        opacity,
      }}
    >
      {/* Pouring stream */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          width: 6,
          height: 110,
          marginLeft: -3,
          background: `linear-gradient(180deg, transparent 0%, ${TONIC} 30%, ${TONIC} 100%)`,
          borderRadius: 4,
          opacity: streamOpacity,
        }}
      />

      {/* Steam */}
      {[0, 1, 2].map((i) => {
        const driftFrame = frame - 100 - i * 8;
        const yDrift = interpolate(driftFrame, [0, 60], [40, -60], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const xWobble =
          Math.sin((driftFrame + i * 18) / 10) * 8 + (i - 1) * 14;
        const steamFade = interpolate(driftFrame, [0, 20, 50, 60], [0, 1, 0.4, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: 100,
              width: 30,
              height: 30,
              marginLeft: -15 + xWobble,
              transform: `translateY(${yDrift}px)`,
              opacity: steamOpacity * steamFade * 0.55,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(122,116,106,0.7), rgba(122,116,106,0) 70%)',
            }}
          />
        );
      })}

      {/* Cup SVG */}
      <svg
        viewBox="0 0 360 360"
        width="360"
        height="360"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <clipPath id="cupClip">
            <path d="M90 130 Q90 120 100 120 L260 120 Q270 120 270 130 L260 280 Q258 300 240 300 L120 300 Q102 300 100 280 Z" />
          </clipPath>
          <linearGradient id="tonic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0BC6F" />
            <stop offset="100%" stopColor={TONIC} />
          </linearGradient>
        </defs>

        {/* Liquid */}
        <g clipPath="url(#cupClip)">
          <rect
            x="80"
            y={liquidY}
            width="200"
            height="260"
            fill="url(#tonic)"
          />
          {/* Surface highlight */}
          <ellipse
            cx="180"
            cy={liquidY}
            rx="80"
            ry="5"
            fill="rgba(255,255,255,0.25)"
            opacity={fillLevel > 0.1 ? 1 : 0}
          />
        </g>

        {/* Cup outline */}
        <path
          d="M90 130 Q90 120 100 120 L260 120 Q270 120 270 130 L260 280 Q258 300 240 300 L120 300 Q102 300 100 280 Z"
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Cup handle */}
        <path
          d="M270 160 Q310 165 310 200 Q310 235 270 240"
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Saucer */}
        <ellipse
          cx="180"
          cy="312"
          rx="120"
          ry="10"
          fill="none"
          stroke={INK}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};

const Timer: React.FC<{ frame: number }> = ({ frame }) => {
  const appear = fadeIn(frame, 100, 14);
  const leave = frame > 165 ? fadeOut(frame, 165, 14) : 1;
  const opacity = Math.min(appear, leave);

  // Sped-up timer: 20:00 to 00:00 across frames 100-160
  const t = interpolate(frame, [100, 160], [20 * 60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const minutes = Math.max(0, Math.floor(t / 60));
  const seconds = Math.max(0, Math.floor(t % 60));
  const label = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const ringProgress = interpolate(frame, [100, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const circumference = 2 * Math.PI * 36;

  return (
    <div
      style={{
        position: 'absolute',
        top: 230,
        right: 180,
        width: 110,
        height: 110,
        opacity,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle
          cx="55"
          cy="55"
          r="36"
          fill="none"
          stroke={LINE}
          strokeWidth="3"
        />
        <circle
          cx="55"
          cy="55"
          r="36"
          fill="none"
          stroke={EMBER}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ringProgress)}
          transform="rotate(-90 55 55)"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: INK,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: MUTED,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 2,
          }}
        >
          drift
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

const OriginalThought: React.FC<{ frame: number }> = ({ frame }) => {
  const appear = fadeIn(frame, 138, 18);
  const leave = frame > 168 ? fadeOut(frame, 168, 10) : 1;
  const opacity = Math.min(appear, leave);

  const text = 'what if the lede is actually the second paragraph';
  const typingProgress = interpolate(frame, [142, 168], [0, text.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visible = text.slice(0, Math.floor(typingProgress));

  const translateY = interpolate(appear, [0, 1], [12, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 90,
        margin: '0 auto',
        width: 720,
        textAlign: 'center',
        opacity,
        transform: `translateY(${translateY}px)`,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: MUTED,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        Original thought · unaided
      </div>
      <div
        style={{
          fontSize: 26,
          color: INK,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          lineHeight: 1.35,
        }}
      >
        {visible}
        <span
          style={{
            display: 'inline-block',
            width: 2,
            height: 24,
            background: INK,
            marginLeft: 4,
            transform: 'translateY(4px)',
            opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0,
          }}
        />
      </div>
    </div>
  );
};

const Watermark: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 32,
        bottom: 24,
        fontFamily: 'Inter, sans-serif',
        fontSize: 12,
        color: MUTED,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
      }}
    >
      Wander Tonic · The 3pm Ritual
    </div>
  );
};

const PhaseLabel: React.FC<{ frame: number }> = ({ frame }) => {
  const labels: { text: string; start: number; end: number }[] = [
    { text: 'Reaching for Claude after 4 minutes.', start: 8, end: 60 },
    { text: 'Pour. Close the tabs.', start: 70, end: 100 },
    { text: 'Twenty minutes. No prompts.', start: 108, end: 138 },
    { text: 'The thought arrives on its own.', start: 144, end: 174 },
  ];

  return (
    <>
      {labels.map((l, i) => {
        const op = Math.min(
          fadeIn(frame, l.start, 8),
          frame > l.end - 8 ? fadeOut(frame, l.end - 8, 8) : 1,
        );
        if (op <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: 56,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: MUTED,
              opacity: op,
            }}
          >
            {l.text}
          </div>
        );
      })}
    </>
  );
};

const Backdrop: React.FC<{ frame: number }> = ({ frame }) => {
  const warmth = interpolate(frame, [55, 100, 170], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${PAPER} 0%, ${
          warmth > 0.5 ? '#F6EFE2' : PAPER
        } 100%)`,
        transition: 'background 600ms ease',
      }}
    >
      {/* Subtle grid texture */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.04 }}
      >
        <defs>
          <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill={INK} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Loop crossfade at the very end
  const loopFade =
    frame > durationInFrames - 8
      ? interpolate(frame, [durationInFrames - 8, durationInFrames - 1], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  return (
    <AbsoluteFill style={{ opacity: loopFade }}>
      <Backdrop frame={frame} />
      <PhaseLabel frame={frame} />
      <PromptPanel frame={frame} />
      <Cup frame={frame} />
      <Timer frame={frame} />
      <OriginalThought frame={frame} />
      <Watermark />
    </AbsoluteFill>
  );
};
