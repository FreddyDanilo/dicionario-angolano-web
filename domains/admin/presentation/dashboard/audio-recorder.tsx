"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mic,
  Square,
  Play,
  Scissors,
  RotateCcw,
  Check,
  Settings,
} from "lucide-react";

interface AudioRecorderProps {
  initialAudioUrl?: string;
  onAudioReady: (audioBlob: Blob) => void;
  onReset: () => void;
}

export function AudioRecorder({
  initialAudioUrl,
  onAudioReady,
  onReset,
}: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null,
  );
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [, setPlaybackTime] = useState(0);
  const [, setIsPlaying] = useState(false);

  const [isTrimMode, setIsTrimMode] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);

  useEffect(() => {
    if (initialAudioUrl) {
      const url = initialAudioUrl.startsWith("http")
        ? initialAudioUrl
        : `/audios/${initialAudioUrl}`;
      setAudioUrl(url);
    }
  }, [initialAudioUrl]);

  useEffect(() => {
    async function getDevices() {
      try {
        const devs = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devs.filter(
          (device) => device.kind === "audioinput",
        );
        setDevices(audioInputs);
        if (audioInputs.length > 0) {
          setSelectedDeviceId(audioInputs[0].deviceId);
        }
      } catch (err) {
        console.error("Error fetching devices:", err);
      }
    }
    getDevices();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingDuration(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    return () => {
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
      if (mediaRecorder?.stream) {
        mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close();
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mediaRecorder]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined,
        },
      });

      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      setAudioChunks([]);

      const audioCtx = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
      audioContextRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyserRef.current = analyser;
      const source = audioCtx.createMediaStreamSource(stream);
      sourceRef.current = source;
      source.connect(analyser);
      drawWaveform();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setAudioChunks((prev) => [...prev, event.data]);
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error starting recording:", err);
      alert("Não foi possível acessar o microfone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      if (sourceRef.current) sourceRef.current.disconnect();
      if (audioContextRef.current) audioContextRef.current.close();
      if (mediaRecorder.stream)
        mediaRecorder.stream.getTracks().forEach((track) => track.stop());

      setIsRecording(false);

      setTimeout(() => {
        processRecording();
      }, 200);
    }
  };

  const processRecording = () => {};

  useEffect(() => {
    if (!isRecording && audioChunks.length > 0) {
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";
      const audioBlob = new Blob(audioChunks, { type: mimeType });
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);

      const audio = new Audio(url);

      audio.addEventListener("loadedmetadata", () => {
        if (audio.duration && audio.duration !== Infinity) {
          setTotalDuration(audio.duration);
          setEndTime(audio.duration);
        } else {
          audio.currentTime = 1e101;
          audio.ontimeupdate = function () {
            this.ontimeupdate = () => {};
            audio.currentTime = 0;
            setTotalDuration(audio.duration);
            setEndTime(audio.duration);
          };
        }
      });

      onAudioReady(audioBlob);
    }
  }, [isRecording, audioChunks]);

  const drawWaveform = () => {
    if (!analyserRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext("2d");
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!isRecording) return;
      animationRef.current = requestAnimationFrame(draw);
      analyserRef.current!.getByteTimeDomainData(dataArray);

      if (!canvasCtx) return;

      canvasCtx.fillStyle = "rgb(249, 250, 251)";
      canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
      canvasCtx.lineWidth = 2;
      canvasCtx.strokeStyle = "rgb(37, 99, 235)";
      canvasCtx.beginPath();

      const sliceWidth = (canvas.width * 1.0) / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * canvas.height) / 2;

        if (i === 0) canvasCtx.moveTo(x, y);
        else canvasCtx.lineTo(x, y);

        x += sliceWidth;
      }
      canvasCtx.lineTo(canvas.width, canvas.height / 2);
      canvasCtx.stroke();
    };

    draw();
  };

  const handleTrim = async () => {
    if (!audioUrl) return;

    try {
      const response = await fetch(audioUrl);
      const arrayBuffer = await response.arrayBuffer();
      const audioCtx = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

      const duration = endTime - startTime;
      const channels = audioBuffer.numberOfChannels;
      const rate = audioBuffer.sampleRate;

      const newBuffer = audioCtx.createBuffer(channels, rate * duration, rate);

      for (let i = 0; i < channels; i++) {
        const channelData = audioBuffer.getChannelData(i);
        const newChannelData = newBuffer.getChannelData(i);
        const startSample = Math.floor(startTime * rate);
        for (let j = 0; j < newChannelData.length; j++) {
          if (startSample + j < channelData.length) {
            newChannelData[j] = channelData[startSample + j];
          }
        }
      }

      const trimmedBlob = bufferToWave(newBuffer, totalDuration);
      const newUrl = URL.createObjectURL(trimmedBlob);

      setAudioUrl(newUrl);
      setTotalDuration(duration);
      setStartTime(0);
      setEndTime(duration);
      setIsTrimMode(false);

      onAudioReady(trimmedBlob);
    } catch (e) {
      console.error("Error trimming audio:", e);
      alert("Erro ao cortar áudio.");
    }
  };

  const resetRecording = () => {
    setAudioUrl(null);
    setAudioChunks([]);
    setIsTrimMode(false);
    onReset();
  };

  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mic
            className={`text-blue-600 ${isRecording ? "animate-pulse" : ""}`}
            size={20}
          />
          <h3 className="font-semibold text-gray-700">Gravar Áudio</h3>
        </div>

        {!isRecording && !audioUrl && (
          <div className="flex items-center gap-2">
            <Settings size={16} className="text-gray-400" />
            <select
              value={selectedDeviceId}
              onChange={(e) => setSelectedDeviceId(e.target.value)}
              className="rounded border border-gray-300 bg-white px-2 py-1 text-xs outline-none"
            >
              {devices.map((d) => (
                <option key={d.deviceId} value={d.deviceId}>
                  {d.label || `Microfone ${d.deviceId.slice(0, 5)}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex min-h-[120px] flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white p-4">
        {isRecording && (
          <div className="relative h-20 w-full">
            <canvas
              ref={canvasRef}
              className="h-full w-full"
              width={600}
              height={100}
            />
            <div className="absolute top-2 right-2 animate-pulse rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
              REC{" "}
              {new Date(recordingDuration * 1000).toISOString().substr(14, 5)}
            </div>
          </div>
        )}

        {!isRecording && audioUrl && (
          <div className="w-full space-y-4">
            <audio
              ref={audioRef}
              src={audioUrl}
              controls
              className="w-full"
              onTimeUpdate={(e) => setPlaybackTime(e.currentTarget.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {isTrimMode && (
              <div className="space-y-4 rounded bg-blue-50 p-3">
                <div className="flex justify-between text-xs text-blue-800">
                  <span>Início: {startTime.toFixed(2)}s</span>
                  <span>Fim: {endTime.toFixed(2)}s</span>
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max={totalDuration}
                    step="0.01"
                    value={startTime}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val < endTime) {
                        setStartTime(val);
                        if (audioRef.current)
                          audioRef.current.currentTime = val;
                      }
                    }}
                    className="w-full cursor-pointer accent-blue-600"
                  />
                  <input
                    type="range"
                    min="0"
                    max={totalDuration}
                    step="0.01"
                    value={endTime}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val > startTime) setEndTime(val);
                    }}
                    className="w-full cursor-pointer accent-blue-600"
                  />
                </div>

                <div className="flex justify-between gap-2">
                  <button
                    onClick={() => {
                      if (audioRef.current) {
                        audioRef.current.currentTime = startTime;
                        audioRef.current.play();
                        const checkEnd = () => {
                          if (
                            audioRef.current &&
                            audioRef.current.currentTime >= endTime
                          ) {
                            audioRef.current.pause();
                            audioRef.current.removeEventListener(
                              "timeupdate",
                              checkEnd,
                            );
                          }
                        };
                        audioRef.current.addEventListener(
                          "timeupdate",
                          checkEnd,
                        );
                      }
                    }}
                    className="flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-100"
                  >
                    <Play size={14} /> Ouvir Recorte
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsTrimMode(false)}
                      className="rounded px-2 py-1 text-xs text-gray-600 hover:bg-gray-200"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleTrim}
                      className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700"
                    >
                      <Check size={14} className="mr-1 inline" /> Confirmar
                      Corte
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {!isRecording && !audioUrl && (
          <div className="text-center text-sm text-gray-500">
            Clique no botão abaixo para começar a gravar.
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4">
        {!isRecording && !audioUrl && (
          <button
            onClick={startRecording}
            className="flex items-center gap-2 rounded-full bg-red-500 px-6 py-2 font-medium text-white hover:bg-red-600"
          >
            <Mic size={18} /> Gravar
          </button>
        )}

        {isRecording && (
          <button
            onClick={stopRecording}
            className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-2 font-medium text-white"
          >
            <Square size={18} fill="currentColor" /> Parar
          </button>
        )}

        {!isRecording && audioUrl && !isTrimMode && (
          <>
            <button
              onClick={() => setIsTrimMode(true)}
              className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
            >
              <Scissors size={18} /> Recortar
            </button>
            <button
              onClick={resetRecording}
              className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 font-medium text-red-600 hover:bg-red-100"
            >
              <RotateCcw size={18} /> Gravar Novo
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function bufferToWave(abuffer: AudioBuffer, len: number) {
  let numOfChan = abuffer.numberOfChannels,
    length = len * abuffer.sampleRate * numOfChan * 2 + 44,
    buffer = new ArrayBuffer(length),
    view = new DataView(buffer),
    channels: Float32Array[] = [],
    i,
    sample,
    offset = 0,
    pos = 0;

  setUint32(0x46464952);
  setUint32(length - 8);
  setUint32(0x45564157);

  setUint32(0x20746d66);
  setUint32(16);
  setUint16(1);
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2);
  setUint16(16);

  setUint32(0x61746164);
  setUint32(length - pos - 4);

  for (i = 0; i < abuffer.numberOfChannels; i++)
    channels.push(abuffer.getChannelData(i));

  while (pos < length) {
    for (i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
      view.setInt16(pos, sample, true);
      pos += 2;
    }
    offset++;
  }

  return new Blob([buffer], { type: "audio/wav" });

  function setUint16(data: number) {
    view.setUint16(pos, data, true);
    pos += 2;
  }

  function setUint32(data: number) {
    view.setUint32(pos, data, true);
    pos += 4;
  }
}
