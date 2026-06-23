import MuseEager from "../../../imports/MuseEager";
import { PROMPT_BANK } from "../../data/prompts";

interface TodaysBriefProps {
  briefIndex: number;
  briefNumber: number;
  onFeedMuse: () => void;
  onOpenArchive: () => void;
  onShuffle: (newIndex: number) => void;
}

const FRAME_WIDTH = 1332;
const SCALE = 390 / FRAME_WIDTH;

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  Visual:  { bg: '#E8DEFF', text: '#5B2D8E' },
  Writing: { bg: '#FFE4DC', text: '#7A2010' },
  Drawing: { bg: '#C8E8E0', text: '#1A3E34' },
  Design:  { bg: '#EDD9A0', text: '#3D2800' },
  Text:    { bg: '#E8DEFF', text: '#5B2D8E' },
  Making:  { bg: '#D4EDD8', text: '#1A4A25' },
  Photo:   { bg: '#FFE8C4', text: '#7A3800' },
};

const SCREEN_BG = '#f3f7c1';
const TEXT_DARK = '#2A1E00';
const TEXT_DIM  = '#7A7A2A';

function headlineFontSize(text: string): number {
  if (text.length < 50) return 42;
  if (text.length <= 100) return 32;
  return 24;
}

export function TodaysBrief({
  briefIndex,
  briefNumber,
  onFeedMuse,
  onOpenArchive,
  onShuffle,
}: TodaysBriefProps) {
  const brief = PROMPT_BANK[briefIndex];

  const handleShuffle = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * PROMPT_BANK.length);
    } while (newIndex === briefIndex);
    onShuffle(newIndex);
  };

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: SCREEN_BG }}>
      {/* Scaled illustration — background */}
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
        <MuseEager />
      </div>

      {/* Belly tap zone — fixed on screen, outside scroll area */}
      <button
        onClick={onOpenArchive}
        aria-label="Open belly"
        style={{
          position: 'absolute',
          top: '471px',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '240px',
          height: '220px',
          borderRadius: '50%',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          zIndex: 10,
        }}
      />

      {/*
        Scrollable content column.
        - display:flex + flex-direction:column so flex-1 spacer works on short screens
        - overflow-y:auto lets long content scroll instead of collapsing
        - 40vh face zone uses viewport units (not %) so it always computes correctly
          inside a flex container with no explicit height
      */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Face clear zone — 40% of viewport height, never overlaps face */}
        <div style={{ height: '40vh', flexShrink: 0 }} />

        {/* Header row */}
        <div
          className="flex justify-between items-center"
          style={{ padding: '0 28px', flexShrink: 0 }}
        >
          <span
            style={{
              fontFamily: 'Anton, sans-serif',
              fontSize: '13px',
              color: TEXT_DARK,
              letterSpacing: '0.04em',
            }}
          >
            THE BRIEF
          </span>
          <span style={{ fontSize: '11px', color: TEXT_DIM }}>
            No. {briefNumber.toString().padStart(3, '0')}
          </span>
        </div>

        {/* Status label */}
        <p
          className="text-center"
          style={{
            marginTop: '16px',
            fontSize: '10px',
            letterSpacing: '0.14em',
            color: TEXT_DIM,
            textTransform: 'uppercase',
            flexShrink: 0,
          }}
        >
          YOUR MUSE IS HUNGRY
        </p>

        {/* Brief headline — font size scales with text length */}
        <h2
          className="text-center"
          style={{
            marginTop: '10px',
            paddingLeft: '28px',
            paddingRight: '28px',
            fontFamily: 'Anton, sans-serif',
            fontSize: `${headlineFontSize(brief.text)}px`,
            lineHeight: '1.05',
            color: TEXT_DARK,
            textTransform: 'uppercase',
            flexShrink: 0,
          }}
        >
          {brief.text}
        </h2>

        {/* Tag pills */}
        <div
          className="flex justify-center flex-wrap"
          style={{ gap: '8px', marginTop: '16px', padding: '0 28px', flexShrink: 0 }}
        >
          {[brief.type, brief.duration, brief.medium].map((tag, i) => {
            const colors = TAG_COLORS[tag] || { bg: '#E8EDB0', text: TEXT_DARK };
            return (
              <div
                key={i}
                style={{
                  backgroundColor: colors.bg,
                  color: colors.text,
                  fontSize: '11px',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                }}
              >
                {tag}
              </div>
            );
          })}
        </div>

        {/* "↓ what it's eaten" — always 12px below tag pills, never overlaps */}
        <div className="text-center" style={{ marginTop: '12px', flexShrink: 0 }}>
          <button
            onClick={onOpenArchive}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              color: '#C4A060',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
            }}
          >
            ↓ what it's eaten
          </button>
        </div>

        {/* Spacer — gives room for the belly area; shrinks before overflow kicks in */}
        <div style={{ flex: 1, minHeight: '48px' }} />

        {/* FEED THE MUSE button */}
        <div style={{ padding: '0 28px', flexShrink: 0 }}>
          <button
            onClick={onFeedMuse}
            className="w-full rounded"
            style={{
              backgroundColor: TEXT_DARK,
              color: '#FFFFF0',
              fontFamily: 'Anton, sans-serif',
              fontSize: '20px',
              letterSpacing: '0.04em',
              padding: '16px',
              textTransform: 'uppercase',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            FEED THE MUSE →
          </button>
        </div>

        {/* Not this one */}
        <div
          className="text-center"
          style={{ padding: '12px 28px 28px', flexShrink: 0 }}
        >
          <button
            onClick={handleShuffle}
            style={{
              fontSize: '12px',
              color: TEXT_DIM,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Not this one
          </button>
        </div>
      </div>
    </div>
  );
}
