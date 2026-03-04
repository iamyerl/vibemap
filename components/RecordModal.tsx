'use client';

import { useEffect, useRef, useState } from 'react';

interface RecordModalProps {
  onClose: () => void;
  onPublished: () => void;
}

type ModalState = 'preview' | 'recording' | 'recorded' | 'publishing' | 'done';

export default function RecordModal({ onClose, onPublished }: RecordModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [state, setState] = useState<ModalState>('preview');
  const [timeLeft, setTimeLeft] = useState(15);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState(false);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (timerRef.current) clearInterval(timerRef.current);
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 720 }, height: { ideal: 1280 } },
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch {
      setCameraError(true);
    }
  }

  function startRecording() {
    if (!streamRef.current) return;
    chunksRef.current = [];

    const recorder = new MediaRecorder(streamRef.current, {
      mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm',
    });
    recorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedUrl(url);
      setState('recorded');
      // stop camera tracks
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };

    recorder.start(100);
    setState('recording');

    let t = 15;
    setTimeLeft(t);
    timerRef.current = setInterval(() => {
      t -= 1;
      setTimeLeft(t);
      if (t <= 0) stopRecording();
    }, 1000);
  }

  function stopRecording() {
    if (timerRef.current) clearInterval(timerRef.current);
    recorderRef.current?.stop();
  }

  function handlePublish() {
    setState('publishing');
    // Simulate upload delay
    setTimeout(() => {
      setState('done');
      setTimeout(onPublished, 1200);
    }, 1800);
  }

  function handleRetry() {
    if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    setRecordedUrl(null);
    setTimeLeft(15);
    setState('preview');
    startCamera();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={state === 'preview' ? onClose : undefined}
      />

      {/* Modal */}
      <div
        className="relative w-full sm:w-auto sm:min-w-[360px] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col"
        style={{
          background: '#0f0f0f',
          border: '1px solid rgba(255,255,255,0.08)',
          maxHeight: '90vh',
        }}
      >
        {/* ── DONE state ── */}
        {state === 'done' && (
          <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
            <div className="text-6xl">✅</div>
            <h3 className="text-xl font-bold text-white">Видео на карте!</h3>
            <p className="text-white/50 text-sm">Его увидят все рядом. Через 24 часа исчезнет.</p>
          </div>
        )}

        {/* ── PUBLISHING state ── */}
        {state === 'publishing' && (
          <div className="flex flex-col items-center justify-center gap-4 py-16 px-8">
            <div className="w-10 h-10 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-white/60 text-sm">Публикуем на карте...</p>
          </div>
        )}

        {/* ── RECORDED state ── */}
        {state === 'recorded' && recordedUrl && (
          <>
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
              <button onClick={handleRetry} className="text-white/50 hover:text-white text-sm transition-colors">
                ← Переснять
              </button>
              <h3 className="text-sm font-semibold text-white">Предпросмотр</h3>
              <div className="w-16" />
            </div>

            <div className="relative" style={{ aspectRatio: '9/16', maxHeight: '55vh', overflow: 'hidden' }}>
              <video
                ref={previewRef}
                src={recordedUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-5 space-y-3">
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-white/50"
                style={{ background: '#1a1a1a' }}
              >
                <span>📍</span>
                <span>Геолокация добавится автоматически</span>
              </div>
              <button
                onClick={handlePublish}
                className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 active:bg-orange-600 transition-colors text-white font-bold text-base"
              >
                Опубликовать на карте →
              </button>
            </div>
          </>
        )}

        {/* ── PREVIEW / RECORDING state ── */}
        {(state === 'preview' || state === 'recording') && (
          <>
            {/* Camera header */}
            <div className="flex items-center justify-between px-5 py-4">
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                ✕
              </button>
              <h3 className="text-sm font-semibold text-white">
                {state === 'recording' ? (
                  <span className="flex items-center gap-1.5 text-red-400">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    {timeLeft}с
                  </span>
                ) : (
                  'Сними момент'
                )}
              </h3>
              <div className="w-8" />
            </div>

            {/* Camera view */}
            <div
              className="relative bg-black overflow-hidden"
              style={{ aspectRatio: '9/16', maxHeight: '55vh' }}
            >
              {cameraError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/40">
                  <span className="text-4xl">📷</span>
                  <p className="text-sm text-center px-6">
                    Нет доступа к камере.<br />Разреши доступ в настройках браузера.
                  </p>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                  style={{ transform: 'scaleX(-1)' }}
                />
              )}

              {/* Recording progress bar */}
              {state === 'recording' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                  <div
                    className="h-full bg-red-500 transition-all duration-1000"
                    style={{ width: `${((15 - timeLeft) / 15) * 100}%` }}
                  />
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="px-5 py-6 flex items-center justify-center">
              {state === 'preview' ? (
                <button
                  onClick={startRecording}
                  disabled={cameraError}
                  className="relative w-20 h-20 rounded-full flex items-center justify-center transition-transform active:scale-95 disabled:opacity-40"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '3px solid white' }}
                >
                  <span className="w-8 h-8 rounded-full bg-red-500" />
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="relative w-20 h-20 rounded-full flex items-center justify-center transition-transform active:scale-95"
                  style={{ background: 'rgba(255,50,50,0.15)', border: '3px solid #ef4444' }}
                >
                  <span className="w-7 h-7 rounded-md bg-red-500" />
                </button>
              )}
            </div>

            <p className="text-center text-xs text-white/25 pb-5">
              {state === 'preview' ? 'Нажми чтобы начать · до 15 секунд' : 'Нажми чтобы остановить'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
