import MuseHungry from "../../../imports/MuseHungry";

interface OnboardingProps {
  onComplete: () => void;
}

const FRAME_WIDTH = 1336;
const SCALE = 390 / FRAME_WIDTH;

export function Onboarding({ onComplete }: OnboardingProps) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: '#dec1ff' }}>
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

      <div
        className="absolute inset-0 flex flex-col"
        style={{ fontFamily: 'Inter, sans-serif', padding: '0 28px 28px' }}
      >
        <div style={{ height: '40%', flexShrink: 0 }} />

        <div className="flex flex-col items-center gap-8 w-full">
          <div
            className="px-5 py-2 rounded-full"
            style={{
              backgroundColor: '#C8B3E8',
              color: '#5B2D8E',
              fontSize: '13px',
            }}
          >
            The Brief
          </div>

          <h1
            className="text-center uppercase"
            style={{
              fontFamily: 'Anton, sans-serif',
              fontSize: '56px',
              lineHeight: '0.90',
              color: '#2A1A3E',
            }}
          >
            MEET YOUR MUSE.
          </h1>

          <p
            className="text-center"
            style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#7A6A8A',
            }}
          >
            It gets hungry for creative work. Feed it. See what happens.
          </p>
        </div>

        <div className="flex-1" />

        <button
          onClick={onComplete}
          className="w-full rounded uppercase"
          style={{
            backgroundColor: '#2A1A3E',
            color: '#F0EBF8',
            fontFamily: 'Anton, sans-serif',
            fontSize: '20px',
            padding: '16px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          I'M IN →
        </button>
      </div>
    </div>
  );
}
