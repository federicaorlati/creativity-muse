import { motion } from "motion/react";

type FaceExpression = "shocked" | "eager" | "focused" | "happy" | "sleepy";

interface MuseProps {
  museFill: string;
  bellyFill: string;
  faceColor?: string;
  expression: FaceExpression;
  isFed?: boolean;
  children?: React.ReactNode;
  bounce?: boolean;
  bellyOpen?: boolean;
}

export function Muse({
  museFill,
  bellyFill,
  faceColor = '#000000',
  expression,
  isFed = false,
  children,
  bounce = false,
  bellyOpen = false,
}: MuseProps) {
  const renderFace = () => {
    switch (expression) {
      case "shocked":
        return (
          <>
            <circle cx="180" cy="120" r="18" fill={faceColor} />
            <circle cx="260" cy="120" r="18" fill={faceColor} />
            <circle cx="180" cy="92" r="4" fill={faceColor} />
            <circle cx="260" cy="92" r="4" fill={faceColor} />
            <ellipse cx="220" cy="162" rx="12" ry="16" fill={faceColor} />
          </>
        );
      case "eager":
        return (
          <>
            <circle cx="180" cy="120" r="12" fill={faceColor} />
            <circle cx="260" cy="120" r="12" fill={faceColor} />
            <circle cx="260" cy="96" r="3" fill={faceColor} />
            <path d="M 200 160 Q 220 172 240 160" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        );
      case "focused":
        return (
          <>
            <path d="M 168 120 Q 180 114 192 120" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 248 120 Q 260 114 272 120" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="220" cy="164" rx="8" ry="12" fill={faceColor} opacity="0.6" />
          </>
        );
      case "happy":
        return (
          <>
            <path d="M 168 115 Q 180 107 192 115" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 248 115 Q 260 107 272 115" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 190 155 Q 220 172 250 155" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <line x1="206" y1="163" x2="206" y2="170" stroke={faceColor} strokeWidth="2" />
            <line x1="220" y1="166" x2="220" y2="173" stroke={faceColor} strokeWidth="2" />
            <line x1="234" y1="163" x2="234" y2="170" stroke={faceColor} strokeWidth="2" />
          </>
        );
      case "sleepy":
        return (
          <>
            <path d="M 168 124 Q 180 119 192 124" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 248 124 Q 260 119 272 124" stroke={faceColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 205 160 Q 220 166 235 160" stroke={faceColor} strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
    }
  };

  const bellyRy = isFed ? 125 : 110;

  return (
    <motion.div
      className="absolute inset-0"
      style={{ backgroundColor: museFill }}
      animate={bounce ? { y: [0, -10, 0, -5, 0] } : {}}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 440 932"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-0 w-full h-full"
        style={{ pointerEvents: 'none' }}
      >
        {/* Muse body — full-bleed tombstone, bleeds to all edges */}
        <path
          d="M 0 220 A 220 220 0 0 1 440 220 L 440 932 L 0 932 Z"
          fill={museFill}
        />

        {/* Face — in the upper arch area */}
        {renderFace()}

        {/* Belly */}
        {!bellyOpen && (
          <motion.ellipse
            cx="220"
            cy="520"
            rx="120"
            ry={bellyRy}
            fill={bellyFill}
            animate={{ ry: bellyRy }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Belly open state for Archive screen */}
        {bellyOpen && (
          <motion.rect
            x="0"
            y="400"
            width="440"
            height="532"
            rx="220"
            fill={bellyFill}
            initial={{ height: 220, y: 420 }}
            animate={{ height: 532, y: 400 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        )}
      </svg>

      {/* Content overlay */}
      <div className="absolute inset-0">
        {children}
      </div>
    </motion.div>
  );
}
