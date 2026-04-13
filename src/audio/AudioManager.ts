/**
 * AudioManager — Web Audio API based sound system.
 * 
 * Handles SFX, music, and positional audio.
 */

export class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sounds: Map<string, AudioBuffer> = new Map();
  private currentMusic: AudioBufferSourceNode | null = null;
  private initialized = false;

  constructor() {
    // Audio context must be created after user interaction
    this.initOnInteraction();
  }

  private initOnInteraction(): void {
    const handler = () => {
      if (!this.initialized) {
        this.init();
      }
      document.removeEventListener('click', handler);
      document.removeEventListener('keydown', handler);
    };
    document.addEventListener('click', handler);
    document.addEventListener('keydown', handler);
  }

  private init(): void {
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.connect(this.ctx.destination);
    
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.connect(this.masterGain);
    this.sfxGain.gain.value = 0.7;
    
    this.musicGain = this.ctx.createGain();
    this.musicGain.connect(this.masterGain);
    this.musicGain.gain.value = 0.4;
    
    this.initialized = true;
    console.log('[Audio] Initialized');
  }

  /**
   * Generate a simple procedural sound effect.
   */
  generateSFX(name: string, type: 'shoot' | 'explosion' | 'pickup' | 'pain' | 'door' | 'switch'): void {
    if (!this.ctx) return;
    
    const sampleRate = this.ctx.sampleRate;
    let duration: number;
    let buffer: AudioBuffer;
    
    switch (type) {
      case 'shoot':
        duration = 0.15;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillNoiseDecay(buffer, 0.8, 200, 50);
        break;
      case 'explosion':
        duration = 0.5;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillNoiseDecay(buffer, 1.0, 100, 20);
        break;
      case 'pickup':
        duration = 0.2;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillTone(buffer, 440, 880, 0.3);
        break;
      case 'pain':
        duration = 0.3;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillNoiseDecay(buffer, 0.5, 300, 100);
        break;
      case 'door':
        duration = 0.5;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillTone(buffer, 80, 60, 0.4);
        break;
      case 'switch':
        duration = 0.1;
        buffer = this.ctx.createBuffer(1, sampleRate * duration, sampleRate);
        this.fillTone(buffer, 600, 800, 0.3);
        break;
      default:
        return;
    }
    
    this.sounds.set(name, buffer);
  }

  private fillNoiseDecay(buffer: AudioBuffer, amplitude: number, _startFreq: number, _endFreq: number): void {
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const decay = Math.exp(-t * 8);
      data[i] = (Math.random() * 2 - 1) * amplitude * decay;
    }
  }

  private fillTone(buffer: AudioBuffer, startFreq: number, endFreq: number, amplitude: number): void {
    const data = buffer.getChannelData(0);
    const sampleRate = buffer.sampleRate;
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const freq = startFreq + (endFreq - startFreq) * t;
      const decay = 1 - t;
      data[i] = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * amplitude * decay;
    }
  }

  playSFX(name: string): void {
    if (!this.ctx || !this.sfxGain) return;
    
    const buffer = this.sounds.get(name);
    if (!buffer) return;
    
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.sfxGain);
    source.start();
  }

  setSFXVolume(volume: number): void {
    if (this.sfxGain) {
      this.sfxGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setMusicVolume(volume: number): void {
    if (this.musicGain) {
      this.musicGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  setMasterVolume(volume: number): void {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }
}
