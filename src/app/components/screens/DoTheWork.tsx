import { useState, useRef, useEffect } from "react";
import MuseFocused from "../../../imports/MuseFocused-1";

interface DoTheWorkProps {
  briefText: string;
  briefMedium: string;
  briefDuration: string;
  onComplete: (response: string) => void;
}

// MuseFocused-1: Layer left=-42 top=78 w=1416 → frame 1332px
const FRAME_WIDTH = 1332;
const SCALE = 390 / FRAME_WIDTH;

const SCREEN_BG   = '#ffb1ba';
const TEXT_DARK   = '#3A0A14';
const TEXT_DIM    = '#A03050';
const BORDER      = '#F08498';
const BUTTON_BG   = '#3A0A14';
const BUTTON_TEXT = '#FFE8EC';

type InputMode = "write" | "draw" | "upload";

type MediumKind = "canvas" | "upload-only" | "text";

function getMediumKind(medium: string): MediumKind {
  if (medium === 'Photo' || medium === 'Making') return "upload-only";
  if (medium === 'Drawing' || medium === 'Visual' || medium === 'Design') return "canvas";
  return "text"; // Writing, Text
}

export function DoTheWork({ briefText, briefMedium, briefDuration, onComplete }: DoTheWorkProps) {
  const mediumKind = getMediumKind(briefMedium);
  const initialMode: InputMode = mediumKind === "canvas" ? "draw" : "write";

  const [mode, setMode] = useState<InputMode>(initialMode);
  const [response, setResponse] = useState("");
  const [imageDataUrl, setImageDataUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const canvasInitialized = useRef(false);

  // Timer only for very short timed prompts (2 or 3 min explicitly tagged)
  const showTimer = briefDuration === '2 min' || briefDuration === '3 min';

  // Only canvas mediums (Drawing/Design) get a Draw/Upload toggle.
  // Text/Writing prompts: textarea only. Photo/Making: upload only.
  const showToggle = mediumKind === "canvas";
  const toggleLabels = mediumKind === "canvas"
    ? { first: "Draw", second: "Upload" }
    : { first: "Write", second: "Upload" };
  const firstMode: InputMode = mediumKind === "canvas" ? "draw" : "write";

  useEffect(() => {
    if (!showTimer) return;
    const interval = setInterval(() => setTimeElapsed(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [showTimer]);

  // Initialise canvas once when draw mode first mounts
  useEffect(() => {
    if (mode !== "draw" || canvasInitialized.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.offsetWidth || 334;
    canvas.height = canvas.offsetHeight || 180;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    canvasInitialized.current = true;
  }, [mode]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const getCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    lastPos.current = getCanvasPos(e);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPos.current) return;
    const ctx = canvasRef.current!.getContext('2d')!;
    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = '#1A1A1A';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    lastPos.current = pos;
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      if (dataUrl) setImageDataUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (mode === "draw") {
      const dataUrl = canvasRef.current!.toDataURL('image/png');
      localStorage.setItem('current_response_image', dataUrl);
      onComplete(dataUrl);
    } else if (mode === "upload" || mediumKind === "upload-only") {
      if (imageDataUrl) {
        localStorage.setItem('current_response_image', imageDataUrl);
        onComplete(imageDataUrl);
      }
    } else {
      if (response.trim()) onComplete(response);
    }
  };

  const canSubmit =
    mode === "draw" ? true :
    mode === "upload" || mediumKind === "upload-only" ? !!imageDataUrl :
    !!response.trim();

  const showUploadZone = mode === "upload" || mediumKind === "upload-only";
  const uploadPlaceholder = mediumKind === "upload-only"
    ? "Tap to upload your photo."
    : "Tap to upload a file.";

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: SCREEN_BG }}>
      <div
        style={{
          position: 'absolute', top: 0, left: 0,
          width: `${FRAME_WIDTH}px`, height: '2900px',
          transform: `scale(${SCALE})`, transformOrigin: 'top left',
          pointerEvents: 'none',
        }}
      >
        <MuseFocused />
      </div>

      <div className="absolute inset-0 flex flex-col" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* Face clear zone */}
        <div style={{ height: '40%', flexShrink: 0 }} />

        {/* Header */}
        <div
          className="flex justify-between items-center"
          style={{ padding: '0 28px', marginBottom: '14px', flexShrink: 0 }}
        >
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: '13px', color: TEXT_DARK, letterSpacing: '0.04em' }}>
            THE BRIEF
          </span>
          {showTimer && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF9090' }} />
              <span style={{ fontSize: '12px', color: TEXT_DIM }}>{formatTime(timeElapsed)}</span>
            </div>
          )}
        </div>

        {/* Brief prompt */}
        <h3
          className="text-center uppercase"
          style={{
            padding: '0 28px', fontFamily: 'Anton, sans-serif',
            fontSize: '20px', lineHeight: '1.1', color: TEXT_DARK,
            marginBottom: '16px', flexShrink: 0,
          }}
        >
          {briefText}
        </h3>

        {/* Toggle — Draw/Upload for canvas, Write/Upload for text, hidden for photo */}
        {showToggle && (
          <div
            className="flex rounded mx-auto overflow-hidden"
            style={{ border: `1.5px solid ${BORDER}`, width: 'fit-content', marginBottom: '12px', flexShrink: 0 }}
          >
            <button
              onClick={() => setMode(firstMode)}
              className="px-6 py-2 uppercase"
              style={{
                fontSize: '11px',
                backgroundColor: mode === firstMode ? BUTTON_BG : 'transparent',
                color: mode === firstMode ? BUTTON_TEXT : TEXT_DIM,
                border: 'none', cursor: 'pointer',
              }}
            >
              {toggleLabels.first}
            </button>
            <button
              onClick={() => setMode("upload")}
              className="px-6 py-2 uppercase"
              style={{
                fontSize: '11px',
                backgroundColor: mode === "upload" ? BUTTON_BG : 'transparent',
                color: mode === "upload" ? BUTTON_TEXT : TEXT_DIM,
                border: 'none', cursor: 'pointer',
              }}
            >
              {toggleLabels.second}
            </button>
          </div>
        )}

        {/* Input area */}
        <div style={{ padding: '0 28px', flexShrink: 0 }}>
          {/* Canvas — draw mode */}
          {mode === "draw" && (
            <div style={{ position: 'relative' }}>
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                style={{
                  width: '100%', height: '180px', display: 'block',
                  borderRadius: '8px', border: `1.5px solid ${BORDER}`,
                  backgroundColor: 'white', touchAction: 'none', cursor: 'crosshair',
                }}
              />
              <button
                onClick={handleClearCanvas}
                style={{
                  position: 'absolute', top: '8px', right: '8px',
                  fontFamily: 'Inter, sans-serif', fontSize: '11px', color: TEXT_DIM,
                  backgroundColor: 'rgba(255,255,255,0.85)', border: 'none',
                  padding: '3px 8px', borderRadius: '4px', cursor: 'pointer',
                }}
              >
                clear
              </button>
            </div>
          )}

          {/* Textarea — write mode, text mediums only (never for photo or canvas) */}
          {mode === "write" && mediumKind === "text" && (
            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Your response…"
              className="w-full rounded p-4 resize-none"
              style={{
                minHeight: '160px', backgroundColor: 'rgba(255,255,255,0.85)',
                border: `1.5px solid ${BORDER}`, fontSize: '14px',
                lineHeight: '1.7', color: TEXT_DARK, outline: 'none',
              }}
            />
          )}

          {/* Upload zone — upload mode or photo-only medium */}
          {showUploadZone && (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded flex flex-col items-center justify-center cursor-pointer"
              style={{ minHeight: '160px', border: `2px dashed ${BORDER}`, padding: '16px' }}
            >
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx"
              />
              {imageDataUrl ? (
                <img
                  src={imageDataUrl}
                  alt="Upload preview"
                  style={{ maxWidth: '100%', maxHeight: '140px', borderRadius: '6px', objectFit: 'contain' }}
                />
              ) : (
                <div className="text-center">
                  <div className="mb-2 text-2xl">📁</div>
                  <p style={{ fontSize: '13px', color: TEXT_DIM }}>{uploadPlaceholder}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex-1" />

        {/* Submit */}
        <div style={{ padding: '0 28px 28px', flexShrink: 0 }}>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full rounded uppercase disabled:opacity-40"
            style={{
              backgroundColor: BUTTON_BG, color: BUTTON_TEXT,
              fontFamily: 'Anton, sans-serif', fontSize: '20px',
              padding: '16px', border: 'none',
              cursor: canSubmit ? 'pointer' : 'default',
            }}
          >
            FEED IT →
          </button>
        </div>
      </div>
    </div>
  );
}
