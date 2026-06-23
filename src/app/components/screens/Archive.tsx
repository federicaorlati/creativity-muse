import { motion } from "motion/react";
import MuseContent from "../../../imports/MuseContent";
import { CompletedBrief } from "../../utils/storage";

interface ArchiveProps {
  completedBriefs: CompletedBrief[];
  onClose: () => void;
  onGoToBrief: () => void;
  onOpenDetail: (brief: CompletedBrief) => void;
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

const SCREEN_BG = '#ccc1f7';
const TEXT_DARK = '#2A1A3E';
const TEXT_DIM  = '#5B3E8A';

function isImageSubmission(response: string) {
  return response?.startsWith('data:') || response?.startsWith('[File uploaded:');
}

function getPreviewText(response: string) {
  if (!response) return '';
  if (isImageSubmission(response)) return null;
  const clip = response.slice(0, 90);
  return response.length > 90 ? clip.slice(0, clip.lastIndexOf(' ')) + '…' : clip;
}

export function Archive({ completedBriefs, onClose, onGoToBrief, onOpenDetail }: ArchiveProps) {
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
        <MuseContent />
      </div>

      <div className="absolute inset-0 flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* Always-visible top nav */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center z-20"
          style={{ padding: '48px 28px 0' }}
        >
          <button
            onClick={onGoToBrief}
            style={{
              fontSize: '13px',
              color: TEXT_DARK,
              background: 'rgba(204,193,247,0.7)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              border: '1px solid rgba(42,26,62,0.15)',
              borderRadius: '8px',
              padding: '8px 14px',
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            ← today's brief
          </button>
        </div>

        {/* Face area spacer */}
        <div style={{ height: '46%', flexShrink: 0 }} />

        {/* Archive list */}
        <motion.div
          className="flex flex-col"
          style={{ flex: 1, overflow: 'hidden', paddingBottom: '28px' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div
            className="flex justify-between items-center"
            style={{ padding: '0 28px 12px' }}
          >
            <h2
              style={{
                fontFamily: 'Anton, sans-serif',
                fontSize: '22px',
                color: TEXT_DARK,
                letterSpacing: '0.02em',
              }}
            >
              WHAT IT'S EATEN
            </h2>
            <span style={{ fontSize: '11px', color: TEXT_DIM }}>
              {completedBriefs.length} meal{completedBriefs.length !== 1 ? 's' : ''}
            </span>
          </div>

          {completedBriefs.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center" style={{ padding: '0 28px' }}>
                <p style={{ fontSize: '15px', color: TEXT_DIM, marginBottom: '10px' }}>
                  Nothing here yet. Go feed it.
                </p>
                <button
                  onClick={onGoToBrief}
                  style={{
                    fontSize: '14px',
                    color: TEXT_DARK,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Start a brief
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '0 28px',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {[...completedBriefs].reverse().map((brief, index) => {
                const typeColors = TAG_COLORS[brief.type] || { bg: '#E8DEFF', text: '#5B2D8E' };
                const isPhoto = isImageSubmission(brief.response);
                const preview = isPhoto ? null : getPreviewText(brief.response);

                return (
                  <button
                    key={index}
                    onClick={() => onOpenDetail(brief)}
                    className="w-full text-left"
                    style={{
                      display: 'block',
                      backgroundColor: 'rgba(255,255,255,0.55)',
                      borderRadius: '12px',
                      padding: '14px 16px',
                      marginBottom: '8px',
                      border: '1px solid rgba(42,26,62,0.08)',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      className="flex justify-between items-center"
                      style={{ marginBottom: '4px' }}
                    >
                      <span
                        style={{
                          fontSize: '9px',
                          color: TEXT_DIM,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                        }}
                      >
                        No. {brief.number.toString().padStart(3, '0')} — {brief.date}
                      </span>
                      <div
                        style={{
                          backgroundColor: typeColors.bg,
                          color: typeColors.text,
                          fontSize: '9px',
                          padding: '2px 8px',
                          borderRadius: '9999px',
                        }}
                      >
                        {brief.type}
                      </div>
                    </div>

                    <p
                      style={{
                        fontSize: '13px',
                        color: TEXT_DARK,
                        lineHeight: '1.4',
                        marginBottom: preview || isPhoto ? '6px' : '0',
                      }}
                    >
                      {brief.title}
                    </p>

                    {isPhoto && brief.response.startsWith('data:') && (
                      <img
                        src={brief.response}
                        alt="Submission preview"
                        style={{
                          width: '100%',
                          height: '60px',
                          objectFit: 'cover',
                          borderRadius: '6px',
                          marginTop: '4px',
                        }}
                      />
                    )}
                    {isPhoto && !brief.response.startsWith('data:') && (
                      <p style={{ fontSize: '11px', color: TEXT_DIM, fontStyle: 'italic' }}>
                        📷 photo submission
                      </p>
                    )}
                    {preview && (
                      <p
                        style={{
                          fontSize: '11px',
                          color: '#6A5A80',
                          fontStyle: 'italic',
                          lineHeight: '1.5',
                        }}
                      >
                        {preview}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
