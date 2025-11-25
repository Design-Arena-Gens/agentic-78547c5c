"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { lifeScenes, totalDuration } from "./lifeScenes";

const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 540;

type OverlayState = {
  sceneIndex: number;
  localProgress: number;
  globalProgress: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const easeInOut = (t: number) =>
  0.5 * (1 - Math.cos(Math.PI * clamp(t, 0, 1)));

const getSceneFromTime = (time: number) => {
  let accumulated = 0;

  for (let index = 0; index < lifeScenes.length; index += 1) {
    const scene = lifeScenes[index];
    const start = accumulated;
    const end = accumulated + scene.duration;

    if (time < end || index === lifeScenes.length - 1) {
      const localProgress = clamp((time - start) / scene.duration, 0, 1);
      return { scene, sceneIndex: index, localProgress, sceneElapsed: time - start };
    }

    accumulated = end;
  }

  return {
    scene: lifeScenes[lifeScenes.length - 1],
    sceneIndex: lifeScenes.length - 1,
    localProgress: 1,
    sceneElapsed: lifeScenes[lifeScenes.length - 1].duration,
  };
};

const drawBackground = (
  ctx: CanvasRenderingContext2D,
  colors: [string, string]
) => {
  const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(1, colors[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
};

const drawSparks = (
  ctx: CanvasRenderingContext2D,
  baseColor: string,
  localProgress: number,
  elapsed: number
) => {
  const sparkCount = 42;
  const centerX = CANVAS_WIDTH / 2;
  const centerY = CANVAS_HEIGHT / 2 + 20;

  for (let i = 0; i < sparkCount; i += 1) {
    const orbit = (i / sparkCount) * Math.PI * 2;
    const wave = Math.sin(elapsed * 1.6 + i * 0.6);
    const radius = 80 + wave * 28 + easeInOut(localProgress) * 60;
    const x = centerX + Math.cos(orbit) * radius;
    const y = centerY + Math.sin(orbit) * radius * 0.7;
    const size = 4 + Math.sin(elapsed * 2 + i) * 2 + easeInOut(localProgress) * 3;

    ctx.fillStyle = `hsla(${(wave * 60 + 220) % 360}, 100%, ${
      70 + wave * 10
    }%, ${0.25 + ((i % 6) / 18)})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 90 + easeInOut(localProgress) * 40, 0, Math.PI * 2);
  ctx.fill();
};

const drawWaves = (
  ctx: CanvasRenderingContext2D,
  accent: string,
  localProgress: number,
  elapsed: number
) => {
  const layers = 4;
  const amplitudeBase = 34 + easeInOut(localProgress) * 20;

  for (let layer = 0; layer < layers; layer += 1) {
    const hueShift = (layer / layers) * 40;
    const alpha = 0.45 - layer * 0.08;
    const offset = layer * 40;
    const amplitude = amplitudeBase - layer * 6;

    ctx.beginPath();
    ctx.moveTo(0, CANVAS_HEIGHT);
    for (let x = 0; x <= CANVAS_WIDTH; x += 12) {
      const progress = x / CANVAS_WIDTH;
      const y =
        CANVAS_HEIGHT -
        offset -
        Math.sin(progress * Math.PI * 4 + elapsed * 1.3 + layer * 0.6) *
          amplitude;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.closePath();
    ctx.fillStyle = `hsla(${220 + hueShift}, 90%, 60%, ${alpha})`;
    ctx.fill();
  }

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.11 + localProgress * 0.15;
  ctx.fillRect(0, CANVAS_HEIGHT - 10, CANVAS_WIDTH, 10);
  ctx.globalAlpha = 1;
};

const drawCity = (
  ctx: CanvasRenderingContext2D,
  accent: string,
  localProgress: number,
  elapsed: number
) => {
  const baseLine = CANVAS_HEIGHT - 100;
  const buildingCount = 20;
  const pulse = 0.4 + easeInOut(localProgress) * 0.4;

  for (let i = 0; i < buildingCount; i += 1) {
    const width = 26 + (i % 4) * 5;
    const x = i * (CANVAS_WIDTH / buildingCount) + 30;
    const height =
      120 +
      Math.sin(i * 0.8 + elapsed * 0.75) * 20 +
      easeInOut(localProgress) * 65;
    const y = baseLine - height;

    ctx.fillStyle = `hsla(${5 + i * 4}, 70%, ${
      48 + Math.sin(elapsed + i) * 8
    }%, 0.25)`;
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = `hsla(${5 + i * 3}, 85%, 55%, 0.12)`;
    ctx.fillRect(x, y + height * 0.35, width, 3);
    ctx.fillRect(x, y + height * 0.55, width, 3);
  }

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.25 + pulse * 0.5;
  ctx.beginPath();
  ctx.arc(CANVAS_WIDTH / 2, CANVAS_HEIGHT - 160, 220, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
};

const drawCosmos = (
  ctx: CanvasRenderingContext2D,
  accent: string,
  localProgress: number,
  elapsed: number
) => {
  const starCount = 140;

  for (let i = 0; i < starCount; i += 1) {
    const angle = (i / starCount) * Math.PI * 2;
    const radius =
      60 +
      Math.sin(elapsed * 0.6 + i * 0.7) * 40 +
      easeInOut(localProgress) * 140;
    const x = CANVAS_WIDTH / 2 + Math.cos(angle) * radius;
    const y = CANVAS_HEIGHT / 2 + Math.sin(angle) * radius * 0.6;

    ctx.fillStyle = `hsla(${270 + (i % 30)}, 95%, 70%, ${
      0.1 + ((i % 9) / 16) * 0.6
    })`;
    ctx.beginPath();
    ctx.arc(x, y, 2 + ((i % 5) / 5) * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = `${accent}55`;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let arc = 0; arc < 5; arc += 1) {
    const radius = 90 + arc * 40 + easeInOut(localProgress) * 50;
    ctx.arc(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, radius, 0, Math.PI * 2);
  }
  ctx.stroke();

  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = `${accent}33`;
  ctx.beginPath();
  ctx.arc(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
};

const drawTimeline = (
  ctx: CanvasRenderingContext2D,
  globalProgress: number,
  accent: string
) => {
  const padding = 60;
  const startX = padding;
  const endX = CANVAS_WIDTH - padding;
  const y = CANVAS_HEIGHT - 60;

  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(startX, y);
  ctx.lineTo(endX, y);
  ctx.stroke();

  const progressX = startX + (endX - startX) * clamp(globalProgress, 0, 1);
  ctx.strokeStyle = `${accent}`;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(startX, y);
  ctx.lineTo(progressX, y);
  ctx.stroke();

  ctx.fillStyle = `${accent}`;
  ctx.beginPath();
  ctx.arc(progressX, y, 8, 0, Math.PI * 2);
  ctx.fill();
};

const drawScene = (
  ctx: CanvasRenderingContext2D,
  params: {
    sceneIndex: number;
    localProgress: number;
    globalProgress: number;
    elapsedSeconds: number;
  }
) => {
  const { sceneIndex, localProgress, globalProgress, elapsedSeconds } = params;
  const current = lifeScenes[sceneIndex];

  drawBackground(ctx, current.gradient);

  switch (current.motif) {
    case "sparks":
      drawSparks(ctx, `${current.accent}55`, localProgress, elapsedSeconds);
      break;
    case "waves":
      drawWaves(ctx, `${current.accent}aa`, localProgress, elapsedSeconds);
      break;
    case "city":
      drawCity(ctx, `${current.accent}55`, localProgress, elapsedSeconds);
      break;
    case "cosmos":
    default:
      drawCosmos(ctx, `${current.accent}`, localProgress, elapsedSeconds);
      break;
  }

  drawTimeline(ctx, globalProgress, current.accent);

  ctx.fillStyle = "rgba(0,0,0,0.14)";
  ctx.beginPath();
  ctx.arc(
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    140 + easeInOut(localProgress) * 32,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.fillStyle = `${current.accent}99`;
  ctx.beginPath();
  ctx.arc(
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT / 2,
    110 + Math.sin(elapsedSeconds * 0.9) * 10,
    0,
    Math.PI * 2
  );
  ctx.fill();
};

const formatPercent = (value: number) =>
  `${Math.round(clamp(value, 0, 1) * 100)}%`;

const LifeVideo = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const overlayRef = useRef<OverlayState>({
    sceneIndex: 0,
    localProgress: 0,
    globalProgress: 0,
  });
  const [overlayState, setOverlayState] = useState<OverlayState>({
    sceneIndex: 0,
    localProgress: 0,
    globalProgress: 0,
  });
  const [isRecording, setIsRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const stopTimeoutRef = useRef<number | undefined>(undefined);
  const recordingStartRef = useRef<number | null>(null);
  const isRecordingRef = useRef(false);
  const recordingProgressRef = useRef(0);
  const recorderSupported =
    typeof window !== "undefined" &&
    typeof MediaRecorder !== "undefined" &&
    typeof HTMLCanvasElement !== "undefined" &&
    "captureStream" in HTMLCanvasElement.prototype;

  useEffect(() => {
    isRecordingRef.current = isRecording;
  }, [isRecording]);

  useEffect(() => {
    recordingProgressRef.current = recordingProgress;
  }, [recordingProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = CANVAS_WIDTH * dpr;
      canvas.height = CANVAS_HEIGHT * dpr;
      canvas.style.width = `${CANVAS_WIDTH}px`;
      canvas.style.height = `${CANVAS_HEIGHT}px`;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = (timestamp: number) => {
      if (startRef.current === null) {
        startRef.current = timestamp;
      }

      const elapsedMilliseconds = timestamp - startRef.current;
      const elapsedSeconds = elapsedMilliseconds / 1000;
      const loopedTime = elapsedSeconds % totalDuration;
      const { sceneIndex, localProgress } = getSceneFromTime(loopedTime);
      const globalProgress = (elapsedSeconds % totalDuration) / totalDuration;

      context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      drawScene(context, {
        sceneIndex,
        localProgress,
        globalProgress,
        elapsedSeconds,
      });

      const shouldUpdateOverlay =
        overlayRef.current.sceneIndex !== sceneIndex ||
        Math.abs(overlayRef.current.localProgress - localProgress) > 0.05 ||
        Math.abs(overlayRef.current.globalProgress - globalProgress) > 0.02;

      if (shouldUpdateOverlay) {
        overlayRef.current = { sceneIndex, localProgress, globalProgress };
        setOverlayState(overlayRef.current);
      }

      if (isRecordingRef.current && recordingStartRef.current !== null) {
        const localElapsed =
          (timestamp - recordingStartRef.current) / 1000 / totalDuration;
        const nextProgress = clamp(localElapsed, 0, 1);
        if (Math.abs(nextProgress - recordingProgressRef.current) > 0.02) {
          setRecordingProgress(nextProgress);
        }
      }

      animationRef.current = requestAnimationFrame(render);
    };

    animationRef.current = requestAnimationFrame(render);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(
    () => () => {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
    },
    [downloadUrl]
  );

  const stopRecording = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    if (typeof stopTimeoutRef.current === "number") {
      window.clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = undefined;
    }
    setIsRecording(false);
    setRecordingProgress(0);
  }, []);

  const startRecording = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !recorderSupported || isRecording) {
      return;
    }

    const stream = canvas.captureStream?.(60);
    if (!stream) {
      return;
    }

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    const mimeTypes = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
    ];

    const selectedType =
      mimeTypes.find((type) => MediaRecorder.isTypeSupported(type)) ??
      "video/webm";

    const recorder = new MediaRecorder(stream, { mimeType: selectedType });
    recorderRef.current = recorder;
    recordingStartRef.current = performance.now();
    startRef.current = null;
    setIsRecording(true);
    setRecordingProgress(0);
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: selectedType });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setIsRecording(false);
      setRecordingProgress(1);
      recordingStartRef.current = null;
    };

    recorder.start();

    stopTimeoutRef.current = window.setTimeout(() => {
      recorder.stop();
    }, totalDuration * 1000 + 300);
  }, [downloadUrl, isRecording, recorderSupported]);

  const currentScene = useMemo(
    () => lifeScenes[overlayState.sceneIndex],
    [overlayState.sceneIndex]
  );

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40 shadow-[0_25px_60px_rgba(0,0,0,0.55)]">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          aria-label="Animated life journey"
          className="block h-full w-full"
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-8 sm:p-10">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/60">
            <span>{currentScene.subtitle}</span>
            <span>{formatPercent(overlayState.globalProgress)}</span>
          </div>

          <div className="flex flex-col gap-3 text-balance">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              {currentScene.title}
            </h2>
            <p className="max-w-xl text-sm text-white/80 sm:text-base">
              {currentScene.description}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-white/70">
            {lifeScenes.map((scene, index) => {
              const startFraction =
                lifeScenes
                  .slice(0, index)
                  .reduce((acc, item) => acc + item.duration, 0) /
                totalDuration;
              const widthFraction = scene.duration / totalDuration;
              const isActive = index === overlayState.sceneIndex;
              return (
                <div
                  key={scene.id}
                  className="relative flex-1"
                  style={{ flex: widthFraction }}
                >
                  <div
                    className="h-1.5 rounded-full bg-white/20"
                    style={{
                      opacity: isActive ? 1 : 0.55,
                    }}
                  />
                  <span className="absolute left-0 top-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
                    {scene.title}
                  </span>
                  <span className="sr-only">Starts at {startFraction}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 text-sm text-white/70">
          <span className="text-xs uppercase tracking-[0.3em] text-white/50">
            Capture
          </span>
          {recorderSupported ? (
            <span>
              {isRecording
                ? "Recording in progress — the full journey will save as soon as it completes."
                : downloadUrl
                ? "Download your recorded journey or capture a fresh rendition."
                : "Record the full animation and download it as a WebM video."}
            </span>
          ) : (
            <span>
              Recording is unavailable in this browser. Try using the latest
              version of Chrome or Edge to export the animation to video.
            </span>
          )}
          {isRecording && (
            <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full bg-rose-400 transition-all duration-200 ease-linear"
                style={{ width: formatPercent(recordingProgress) }}
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            disabled={!recorderSupported}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-white/80 disabled:cursor-not-allowed disabled:bg-white/40 disabled:text-white/60"
          >
            <span
              className={`inline-block h-3 w-3 rounded-full ${
                isRecording ? "bg-red-500 animate-pulse" : "bg-emerald-500"
              }`}
            />
            {isRecording ? "Stop recording" : "Record full journey"}
          </button>

          {downloadUrl && (
            <a
              href={downloadUrl}
              download="life-journey.webm"
              className="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Download video
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default LifeVideo;
