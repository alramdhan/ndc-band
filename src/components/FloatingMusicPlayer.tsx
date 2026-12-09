import { AnimatePresence, motion } from 'motion/react';
import {
  Disc3,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BAND_TRACKS } from '../data/bandData';
import { BandAudioSynth } from '../utils/audioSynth';
import { formatAudioTime } from '../utils/bandLogic';

export function FloatingMusicPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const synthRef = useRef<BandAudioSynth | null>(null);

  const currentTrack = BAND_TRACKS[trackIndex];

  useEffect(() => {
    synthRef.current = new BandAudioSynth();
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          const nextIdx = (trackIndex + 1) % BAND_TRACKS.length;
          setTrackIndex(nextIdx);
          synthRef.current?.start(BAND_TRACKS[nextIdx]);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.durationSec, trackIndex]);

  const togglePlay = () => {
    if (isPlaying) {
      synthRef.current?.stop();
      setIsPlaying(false);
    } else {
      synthRef.current?.setVolume(volume);
      synthRef.current?.start(currentTrack);
      setIsPlaying(true);
    }
  };

  const selectTrack = (newIndex: number, autoPlay = true) => {
    const safeIdx = (newIndex + BAND_TRACKS.length) % BAND_TRACKS.length;
    setTrackIndex(safeIdx);
    setElapsedSec(0);
    if (autoPlay || isPlaying) {
      synthRef.current?.setVolume(volume);
      synthRef.current?.start(BAND_TRACKS[safeIdx]);
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    synthRef.current?.setVolume(val);
  };

  const progressPct = Math.min(100, (elapsedSec / currentTrack.durationSec) * 100);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded && (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Pemutar Media Musik NDC Band"
            className="w-80 sm:w-88 rounded-2xl border border-white/15 bg-[#0C121E]/95 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-amber-300">
                  {isPlaying ? 'Sedang Diputar' : 'Pemutar Audio Resmi'}
                </p>
                <h3 className="mt-0.5 truncate font-display text-base font-bold text-slate-50">
                  {currentTrack.title}
                </h3>
                <p className="truncate text-xs text-slate-400">
                  {currentTrack.album} <span aria-hidden="true">·</span> {currentTrack.mood}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Perkecil pemutar musik"
                className="cursor-pointer rounded-lg border border-white/10 p-1.5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Subtle Waveform Equalizer Bars */}
            <div className="mt-4 flex h-7 items-end gap-1" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`w-full rounded-sm transition-all duration-200 ${
                    isPlaying ? 'bg-amber-400/85' : 'bg-white/15'
                  }`}
                  style={{
                    height: isPlaying
                      ? `${28 + ((idx * 19 + elapsedSec * 23) % 72)}%`
                      : `${22 + (idx % 4) * 10}%`,
                  }}
                />
              ))}
            </div>

            {/* Progress Bar & Timecodes */}
            <div className="mt-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>{formatAudioTime(elapsedSec)}</span>
                <span>{formatAudioTime(currentTrack.durationSec)}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectTrack(trackIndex - 1)}
                  aria-label="Lagu sebelumnya"
                  className="cursor-pointer rounded-lg border border-white/10 bg-slate-900 p-2 text-slate-200 hover:border-amber-400/50"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-amber-400 text-slate-950 transition-colors hover:bg-amber-300"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => selectTrack(trackIndex + 1)}
                  aria-label="Lagu berikutnya"
                  className="cursor-pointer rounded-lg border border-white/10 bg-slate-900 p-2 text-slate-200 hover:border-amber-400/50"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                <label htmlFor="audio-volume" className="sr-only">
                  Volume audio
                </label>
                <input
                  id="audio-volume"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-16 accent-amber-400"
                />
              </div>
            </div>

            {/* Compact Track Selector */}
            <div className="mt-4 space-y-1 border-t border-white/10 pt-3">
              {BAND_TRACKS.map((trk, idx) => (
                <button
                  key={trk.id}
                  type="button"
                  onClick={() => selectTrack(idx, true)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                    idx === trackIndex
                      ? 'bg-amber-400/15 text-amber-200'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="truncate">
                    <span className="mr-2 font-mono text-[11px] text-slate-400">{trk.number}</span>
                    {trk.title}
                  </span>
                  <span className="ml-2 font-mono text-[11px] text-slate-400 tabular-nums">
                    {formatAudioTime(trk.durationSec)}
                  </span>
                </button>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Button */}
      <button
        type="button"
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
            if (!isPlaying) {
              togglePlay();
            }
          } else {
            setExpanded(false);
          }
        }}
        aria-label={expanded ? 'Tutup panel pemutar musik' : 'Putar media musik NDC Band'}
        aria-expanded={expanded}
        className="inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full border border-amber-300/50 bg-[#0E1420]/95 px-4 text-xs font-semibold text-slate-50 shadow-xl backdrop-blur-md transition-transform duration-150 hover:scale-[1.03] hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-slate-950 ${
            isPlaying ? 'animate-spin' : ''
          }`}
          style={{ animationDuration: '4s' }}
        >
          {isPlaying ? <Disc3 className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </span>
        <span className="max-w-[140px] truncate whitespace-nowrap">
          {isPlaying ? `Memutar · ${currentTrack.number}` : 'Putar Musik'}
        </span>
      </button>
    </div>
  );
}
