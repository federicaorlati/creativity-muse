import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MuseHungry from "../../../imports/MuseHungry";

type IntroStep = "0a" | "0b" | "0c";

interface IntroFlowProps {
  onComplete: () => void;
}

const FRAME_WIDTH = 1336;
const SCALE = 390 / FRAME_WIDTH;

const MUTED = '#9A80B0';

const HEADLINES: Record<IntroStep, string> = {
  "0a": "CREATIVITY IS A MUSCLE.",
  "0b": "ONE BRIEF A DAY CHANGES THAT.",
  "0c": "MEET YOUR MUSE.",
};

const BODIES: Record<IntroStep, string> = {
  "0a": "Most people never train it.",
  "0b": "A small creative challenge. Every day. That's it.",
  "0c": "It gets hungry for creative work. Feed it. See what happens.",
};

export function IntroFlow({ onComplete }: IntroFlowProps) {
  const [step, setStep] = useState<IntroStep>("0a");

  const advance = () => {
    if (step === "0a") setStep("0b");
    else if (step === "0b") setStep("0c");
  };

  const isFinal = step === "0c";

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: '#dec1ff' }}>
      {/* MuseHungry background — static, does not fade between steps */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${FRAME_WIDTH}px`,
          height: '2900px',
          transform: `scale(${SCALE})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
        }}
      >
        <MuseHungry />
      </div>

      {/* Animated content layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          className="absolute inset-0 flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          onClick={!isFinal ? advance : undefined}
          style={{ cursor: !isFinal ? 'pointer' : 'default', fontFamily: 'Inter, sans-serif' }}
        >
          {/* Face clear zone */}
          <div style={{ height: '40%', flexShrink: 0 }} />

          {/* Headline + body — marginTop pushes text below the muse mouth */}
          <div style={{ padding: '0 28px', marginTop: '20px', flexShrink: 0 }}>
            <h1
              className="text-center uppercase"
              style={{
                fontFamily: 'Anton, sans-serif',
                fontSize: '64px',
                lineHeight: '0.90',
                color: '#3D2800',
              }}
            >
              {HEADLINES[step]}
            </h1>
            <p
              className="text-center"
              style={{
                marginTop: '16px',
                fontSize: '16px',
                lineHeight: '1.6',
                color: '#5B3E8A',
              }}
            >
              {BODIES[step]}
            </p>
          </div>

          <div className="flex-1" />

          {/* Bottom area: next button + skip intro (0a/0b) or I'M IN button (0c) */}
          {!isFinal ? (
            <div
              className="flex flex-col items-center"
              style={{ padding: '0 28px 36px', gap: '16px', flexShrink: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Next button */}
              <button
                onClick={advance}
                className="w-full"
                style={{
                  backgroundColor: '#3D2800',
                  color: '#FFF5E0',
                  fontFamily: 'Anton, sans-serif',
                  fontSize: '20px',
                  padding: '16px',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: '0.03em',
                }}
              >
                NEXT →
              </button>

              {/* Skip intro */}
              <button
                onClick={onComplete}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  color: '#ffffff',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: '4px 0',
                }}
              >
                skip intro
              </button>
            </div>
          ) : (
            <div
              style={{ padding: '0 28px 28px', flexShrink: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onComplete}
                className="w-full"
                style={{
                  backgroundColor: '#3D2800',
                  color: '#FFF5E0',
                  fontFamily: 'Anton, sans-serif',
                  fontSize: '20px',
                  padding: '16px',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: '0.03em',
                }}
              >
                I'M IN →
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
