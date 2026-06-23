import MuseFedIllustration from "../../../imports/MuseFed";

interface MuseFedProps {
  briefNumber: number;
  onRunAnother: () => void;
  onSeeArchive: () => void;
}

const FRAME_WIDTH = 1331;
const SCALE = 390 / FRAME_WIDTH;

const SCREEN_BG = '#ffb1ba';
const TEXT_DARK = '#3A0A14';
const TEXT_DIM  = '#A03050';

export function MuseFed({ briefNumber, onRunAnother, onSeeArchive }: MuseFedProps) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: SCREEN_BG }}>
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
        <MuseFedIllustration />
      </div>

      <div
        className="absolute inset-0 flex flex-col"
        style={{ fontFamily: 'Inter, sans-serif', padding: '0 28px 28px' }}
      >
        <div style={{ height: '40%', flexShrink: 0 }} />

        <div className="flex flex-col items-center gap-6 w-full">
          <div
            className="px-5 py-2 rounded-full"
            style={{
              backgroundColor: '#FFD0D6',
              color: '#7A1030',
              fontSize: '13px',
            }}
          >
            No. {briefNumber.toString().padStart(3, '0')} complete
          </div>

          <h1
            className="text-center uppercase"
            style={{
              fontFamily: 'Anton, sans-serif',
              fontSize: '64px',
              lineHeight: '0.90',
              color: TEXT_DARK,
            }}
          >
            MUSE FED.
          </h1>

          <p
            className="text-center"
            style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: TEXT_DIM,
            }}
          >
            Your muse is satisfied. Come back tomorrow.
          </p>
        </div>

        <div className="flex-1" />

        <div className="w-full flex flex-col gap-3">
          <button
            onClick={onRunAnother}
            className="w-full rounded uppercase"
            style={{
              backgroundColor: TEXT_DARK,
              color: '#FFE8EC',
              fontFamily: 'Anton, sans-serif',
              fontSize: '20px',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            BACK TO MUSE →
          </button>

          <button
            onClick={onSeeArchive}
            className="w-full rounded uppercase"
            style={{
              backgroundColor: 'transparent',
              color: TEXT_DARK,
              border: `2px solid ${TEXT_DARK}`,
              fontFamily: 'Anton, sans-serif',
              fontSize: '20px',
              padding: '16px',
              cursor: 'pointer',
            }}
          >
            SEE WHAT IT'S EATEN
          </button>
        </div>
      </div>
    </div>
  );
}
