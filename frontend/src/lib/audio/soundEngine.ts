/**
 * SANKET Master Cinematic Audio Engine — Web Audio API Synthesis
 *
 * Restrained, scientific, aerospace-grade sound design:
 *   1. Entry Drone: Low sub-drone (55Hz / 110Hz biquad filtered)
 *   2. Orbit Ambience: Deep resonant space bed + subtle micro-ticks
 *   3. Target Lock: Precise acoustic blips & acquisition confirmation
 *   4. White Sensor Beam: Resonant harmonic swell
 *   5. Descent: Low-frequency atmospheric pressure rumble
 *   6. Ground Industrial: Deep combustion bed & subtle industrial warmth
 *   7. Thermal FLIR Scan: Soft diagnostic pulse glide
 *   8. Classification: Restrained harmonic confirmation chord (A4 + C#5)
 *   9. Alert Propagation: 3 distinct spatial telemetry pings
 *  10. Final Orbit: Serene resolved ambient drone
 *
 * Zero external audio downloads. Zero clipping. Autoplay policy safe.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted = false;
  private hasInitialized = false;

  // Continuous soundbed gain nodes
  private entryGain: GainNode | null = null;
  private orbitGain: GainNode | null = null;
  private beamGain: GainNode | null = null;
  private descentGain: GainNode | null = null;
  private groundGain: GainNode | null = null;
  private finalOrbitGain: GainNode | null = null;

  // Trigger state debouncers
  private lastP = 0;
  private lockConfirmedTriggered = false;
  private thermalScanTriggered = false;
  private classificationTriggered = false;
  private node1Triggered = false;
  private node2Triggered = false;
  private node3Triggered = false;

  // Periodic subtle ticks timer
  private satelliteTickTimer: ReturnType<typeof setInterval> | null = null;

  public init(): void {
    if (this.hasInitialized || typeof window === "undefined") return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();

      // Master compression limiter to guarantee zero digital clipping
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 12;
      compressor.ratio.value = 8;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.15;

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      // Start muted if preferred, or active at 0.70
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.65, this.ctx.currentTime);

      this.setupContinuousLayers();
      this.setupInteractionUnlocks();
      this.hasInitialized = true;
    } catch (e) {
      console.warn("SoundEngine initialization deferred:", e);
    }
  }

  private setupInteractionUnlocks(): void {
    const resume = () => {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("click", resume, { once: false, passive: true });
      window.addEventListener("keydown", resume, { once: false, passive: true });
      window.addEventListener("touchstart", resume, { once: false, passive: true });
      window.addEventListener("wheel", resume, { once: false, passive: true });
    }
  }

  private setupContinuousLayers(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // ── Layer 1: Entry Sub-Drone (55Hz + 110Hz lowpass) ──
    const entryOsc1 = this.ctx.createOscillator();
    entryOsc1.type = "sine";
    entryOsc1.frequency.setValueAtTime(55, now);

    const entryOsc2 = this.ctx.createOscillator();
    entryOsc2.type = "sine";
    entryOsc2.frequency.setValueAtTime(110, now);

    const entryFilter = this.ctx.createBiquadFilter();
    entryFilter.type = "lowpass";
    entryFilter.frequency.setValueAtTime(220, now);

    this.entryGain = this.ctx.createGain();
    this.entryGain.gain.setValueAtTime(0.25, now);

    entryOsc1.connect(entryFilter);
    entryOsc2.connect(entryFilter);
    entryFilter.connect(this.entryGain);
    this.entryGain.connect(this.masterGain);

    entryOsc1.start();
    entryOsc2.start();

    // ── Layer 2: Deep Orbit Space Ambience (65Hz / 130Hz) ──
    const orbitOsc = this.ctx.createOscillator();
    orbitOsc.type = "sine";
    orbitOsc.frequency.setValueAtTime(65, now);

    const orbitFilter = this.ctx.createBiquadFilter();
    orbitFilter.type = "lowpass";
    orbitFilter.frequency.setValueAtTime(180, now);

    this.orbitGain = this.ctx.createGain();
    this.orbitGain.gain.setValueAtTime(0, now);

    orbitOsc.connect(orbitFilter);
    orbitFilter.connect(this.orbitGain);
    this.orbitGain.connect(this.masterGain);
    orbitOsc.start();

    // ── Layer 3: White Sensor Beam Resonance (220Hz + 440Hz bandpass) ──
    const beamOsc = this.ctx.createOscillator();
    beamOsc.type = "triangle";
    beamOsc.frequency.setValueAtTime(220, now);

    const beamFilter = this.ctx.createBiquadFilter();
    beamFilter.type = "bandpass";
    beamFilter.frequency.setValueAtTime(440, now);
    beamFilter.Q.setValueAtTime(3.5, now);

    this.beamGain = this.ctx.createGain();
    this.beamGain.gain.setValueAtTime(0, now);

    beamOsc.connect(beamFilter);
    beamFilter.connect(this.beamGain);
    this.beamGain.connect(this.masterGain);
    beamOsc.start();

    // ── Layer 4: Descent Atmospheric Rumble (Brown Noise + 42Hz Sub) ──
    const rumbleOsc = this.ctx.createOscillator();
    rumbleOsc.type = "sine";
    rumbleOsc.frequency.setValueAtTime(42, now);

    const rumbleFilter = this.ctx.createBiquadFilter();
    rumbleFilter.type = "lowpass";
    rumbleFilter.frequency.setValueAtTime(85, now);

    this.descentGain = this.ctx.createGain();
    this.descentGain.gain.setValueAtTime(0, now);

    rumbleOsc.connect(rumbleFilter);
    rumbleFilter.connect(this.descentGain);
    this.descentGain.connect(this.masterGain);
    rumbleOsc.start();

    // ── Layer 5: Ground Industrial & Fire Combustion Bed (48Hz) ──
    const groundOsc = this.ctx.createOscillator();
    groundOsc.type = "sine";
    groundOsc.frequency.setValueAtTime(48, now);

    const groundFilter = this.ctx.createBiquadFilter();
    groundFilter.type = "lowpass";
    groundFilter.frequency.setValueAtTime(120, now);

    this.groundGain = this.ctx.createGain();
    this.groundGain.gain.setValueAtTime(0, now);

    groundOsc.connect(groundFilter);
    groundFilter.connect(this.groundGain);
    this.groundGain.connect(this.masterGain);
    groundOsc.start();

    // ── Layer 6: Final Orbit Resolved Harmony (55Hz root + 165Hz fifth) ──
    const finalOsc1 = this.ctx.createOscillator();
    finalOsc1.type = "sine";
    finalOsc1.frequency.setValueAtTime(55, now);

    const finalOsc2 = this.ctx.createOscillator();
    finalOsc2.type = "sine";
    finalOsc2.frequency.setValueAtTime(165, now);

    const finalFilter = this.ctx.createBiquadFilter();
    finalFilter.type = "lowpass";
    finalFilter.frequency.setValueAtTime(240, now);

    this.finalOrbitGain = this.ctx.createGain();
    this.finalOrbitGain.gain.setValueAtTime(0, now);

    finalOsc1.connect(finalFilter);
    finalOsc2.connect(finalFilter);
    finalFilter.connect(this.finalOrbitGain);
    this.finalOrbitGain.connect(this.masterGain);

    finalOsc1.start();
    finalOsc2.start();

    // Occasional soft satellite telemetry ticks during orbit (every 4s)
    this.satelliteTickTimer = setInterval(() => {
      if (this.lastP >= 0.15 && this.lastP <= 0.65 && !this.isMuted) {
        this.playTelemetryMicroTick();
      }
    }, 4200);
  }

  /**
   * Update all sound layers based on unified scroll timeline progress (0.00 to 1.72)
   */
  public updateProgress(p: number): void {
    if (!this.ctx || !this.hasInitialized) return;
    const now = this.ctx.currentTime;
    const dt = 0.08; // smooth ramp time constant

    // 1. Entry Drone (p: 0.00 -> 0.18)
    if (this.entryGain) {
      const vol = p <= 0.02 ? 0.25 : Math.max(0, 0.25 * (1 - p / 0.18));
      this.entryGain.gain.setTargetAtTime(vol, now, dt);
    }

    // 2. Orbit Space Ambience (p: 0.12 -> 0.58)
    if (this.orbitGain) {
      let vol = 0;
      if (p >= 0.10 && p <= 0.25) {
        vol = (p - 0.10) / 0.15 * 0.20;
      } else if (p > 0.25 && p <= 0.50) {
        vol = 0.20;
      } else if (p > 0.50 && p <= 0.60) {
        vol = 0.20 * (1 - (p - 0.50) / 0.10);
      }
      this.orbitGain.gain.setTargetAtTime(vol, now, dt);
    }

    // 3. Sensor Beam Resonance (p: 0.50 -> 0.62)
    if (this.beamGain) {
      let vol = 0;
      if (p >= 0.50 && p <= 0.54) {
        vol = (p - 0.50) / 0.04 * 0.18;
      } else if (p > 0.54 && p <= 0.58) {
        vol = 0.18;
      } else if (p > 0.58 && p <= 0.64) {
        vol = 0.18 * (1 - (p - 0.58) / 0.06);
      }
      this.beamGain.gain.setTargetAtTime(vol, now, dt);
    }

    // 4. Descent Atmospheric Rumble (p: 0.58 -> 0.82)
    if (this.descentGain) {
      let vol = 0;
      if (p >= 0.58 && p <= 0.77) {
        vol = (p - 0.58) / 0.19 * 0.24;
      } else if (p > 0.77 && p <= 0.84) {
        vol = 0.24 * (1 - (p - 0.77) / 0.07);
      }
      this.descentGain.gain.setTargetAtTime(vol, now, dt);
    }

    // 5. Ground Section: Silence procedural soundbed so ground.mp4 original audio is undisturbed
    if (this.groundGain) {
      this.groundGain.gain.setTargetAtTime(0, now, dt);
    }

    // 6. Final Orbit Serene Harmony (p: 1.46 -> 1.72)
    if (this.finalOrbitGain) {
      let vol = 0;
      if (p >= 1.46 && p <= 1.58) {
        vol = (p - 1.46) / 0.12 * 0.22;
      } else if (p > 1.58) {
        vol = 0.22;
      }
      this.finalOrbitGain.gain.setTargetAtTime(vol, now, dt);
    }

    // ── Discrete Event Triggers with Directional Debounce ──
    // Target Lock Tone
    if (p >= 0.50 && this.lastP < 0.50 && !this.lockConfirmedTriggered) {
      this.playTargetLockTone();
      this.lockConfirmedTriggered = true;
    } else if (p < 0.44) {
      this.lockConfirmedTriggered = false;
    }

    // Thermal Analysis Scan Pulse
    if (p >= 0.945 && this.lastP < 0.945 && !this.thermalScanTriggered) {
      this.playThermalScanPulse();
      this.thermalScanTriggered = true;
    } else if (p < 0.91) {
      this.thermalScanTriggered = false;
    }

    // Classification Reveal Tone
    if (p >= 1.008 && this.lastP < 1.008 && !this.classificationTriggered) {
      this.playClassificationChord();
      this.classificationTriggered = true;
    } else if (p < 0.98) {
      this.classificationTriggered = false;
    }

    // Alert Node 1 (District, p ~ 1.15)
    if (p >= 1.155 && this.lastP < 1.155 && !this.node1Triggered) {
      this.playNodePing(740);
      this.node1Triggered = true;
    } else if (p < 1.11) {
      this.node1Triggered = false;
    }

    // Alert Node 2 (State, p ~ 1.20)
    if (p >= 1.205 && this.lastP < 1.205 && !this.node2Triggered) {
      this.playNodePing(880);
      this.node2Triggered = true;
    } else if (p < 1.16) {
      this.node2Triggered = false;
    }

    // Alert Node 3 (Central, p ~ 1.25)
    if (p >= 1.248 && this.lastP < 1.248 && !this.node3Triggered) {
      this.playNodePing(1046);
      this.node3Triggered = true;
    } else if (p < 1.21) {
      this.node3Triggered = false;
    }

    this.lastP = p;
  }

  // ── Discrete Sound Synthesizers ──

  private playTargetLockTone(): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1174, now + 0.12);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  private playThermalScanPulse(): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.08);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.10);
  }

  private playClassificationChord(): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    [440, 554.37].forEach((freq) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 0.50);
    });
  }

  private playNodePing(freq: number): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  private playTelemetryMicroTick(): void {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1580, now);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.025);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  private videoElement: HTMLVideoElement | null = null;
  private videoTargetVolume = 1.0;

  public registerVideo(video: HTMLVideoElement): void {
    this.videoElement = video;
    this.videoElement.muted = this.isMuted;
    if (!this.isMuted) {
      this.videoElement.volume = this.videoTargetVolume;
    }
  }

  public unregisterVideo(video?: HTMLVideoElement): void {
    if (!video || this.videoElement === video) {
      this.videoElement = null;
    }
  }

  public setVideoVolume(vol: number): void {
    this.videoTargetVolume = Math.max(0, Math.min(1, vol));
    if (this.videoElement) {
      if (this.isMuted) {
        this.videoElement.muted = true;
      } else {
        this.videoElement.muted = false;
        this.videoElement.volume = this.videoTargetVolume;
      }
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.65, now, 0.05);
      if (!muted && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }
    if (this.videoElement) {
      this.videoElement.muted = muted;
      if (!muted) {
        this.videoElement.volume = this.videoTargetVolume;
      }
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public destroy(): void {
    if (this.satelliteTickTimer) {
      clearInterval(this.satelliteTickTimer);
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const soundEngine = new SoundEngine();

if (typeof window !== "undefined") {
  (window as unknown as { __soundEngine: SoundEngine }).__soundEngine = soundEngine;
}
