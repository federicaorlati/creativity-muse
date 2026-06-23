import { CompletedBrief } from "../../utils/storage";

interface BriefDetailProps {
  brief: CompletedBrief;
  onBack: () => void;
}

function isDataUrl(response: string) {
  return response?.startsWith('data:');
}

export function BriefDetail({ brief, onBack }: BriefDetailProps) {
  const isImage = isDataUrl(brief.response);

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{
        backgroundColor: '#F5F0FF',
        fontFamily: 'Inter, sans-serif',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backgroundColor: '#F5F0FF',
          borderBottom: '1px solid rgba(42,26,62,0.08)',
          padding: '52px 28px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <button
          onClick={onBack}
          style={{
            fontSize: '13px',
            color: '#5B2D8E',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          ← belly
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '28px 28px 60px' }}>
        {/* Brief number + date */}
        <p
          style={{
            fontSize: '10px',
            color: '#5B3E8A',
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            marginBottom: '12px',
          }}
        >
          No. {brief.number.toString().padStart(3, '0')} — {brief.date}
        </p>

        {/* Prompt title */}
        <h1
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: '32px',
            lineHeight: '1.05',
            color: '#2A1A3E',
            textTransform: 'uppercase',
            marginBottom: '32px',
          }}
        >
          {brief.title}
        </h1>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'rgba(42,26,62,0.12)',
            marginBottom: '28px',
          }}
        />

        {/* Submission */}
        {isImage ? (
          <img
            src={brief.response}
            alt="Submission"
            style={{
              width: '100%',
              borderRadius: '8px',
              display: 'block',
            }}
          />
        ) : (
          <p
            style={{
              fontSize: '16px',
              lineHeight: '1.75',
              color: '#2A1A3E',
              whiteSpace: 'pre-wrap',
            }}
          >
            {brief.response}
          </p>
        )}
      </div>
    </div>
  );
}
