import type { BandTrack } from '../data/bandData';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Polyphonic Web Audio synthesizer engine for NDC Band tracks.
 * Produces warm electric-piano chords, bass pulse, and melodic arpeggios
 * without relying on fragile external audio hosts.
 */
export class BandAudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private stepIndex = 0;
  private volume = 0.65;
  private isRunning = false;
  private currentTrack: BandTrack | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.35;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(value: number): void {
    this.volume = Math.min(1, Math.max(0, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.35, this.ctx.currentTime, 0.04);
    }
  }

  public start(track: BandTrack): void {
    this.stop();
    this.currentTrack = track;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.isRunning = true;
    this.stepIndex = 0;

    const eighthMs = (60 / track.bpm / 2) * 1000;
    this.playStep();
    this.schedulerId = window.setInterval(() => {
      if (this.isRunning) {
        this.playStep();
      }
    }, eighthMs);
  }

  public stop(): void {
    this.isRunning = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  private playStep(): void {
    if (!this.ctx || !this.masterGain || !this.currentTrack) return;

    const now = this.ctx.currentTime;
    const barIndex = Math.floor(this.stepIndex / 8) % this.currentTrack.progression.length;
    const beatInBar = this.stepIndex % 8;
    const chord = this.currentTrack.progression[barIndex];

    // Warm chord pad on beat 0 of every bar
    if (beatInBar === 0) {
      chord.forEach((midi, idx) => {
        this.triggerVoice(midiToFreq(midi), now + idx * 0.02, 1.5, 'triangle', 0.14);
      });
      // Warm sub-bass root note
      this.triggerVoice(midiToFreq(chord[0] - 12), now, 0.9, 'sine', 0.24);
    }

    // Soft rhythmic bass bounce on beat 4
    if (beatInBar === 4) {
      this.triggerVoice(midiToFreq(chord[0] - 12), now, 0.55, 'sine', 0.18);
    }

    // Melodic arpeggio shimmer
    const arpNote = chord[beatInBar % chord.length] + (beatInBar >= 4 ? 12 : 0);
    this.triggerVoice(midiToFreq(arpNote), now, 0.36, 'sine', 0.1);

    this.stepIndex += 1;
  }

  private triggerVoice(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }
}
