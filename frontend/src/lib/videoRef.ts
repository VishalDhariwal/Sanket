/**
 * Shared reference to the ground.mp4 video element.
 * Set by VideoGroundPlate on mount so ThermalCanvas can
 * create a THREE.VideoTexture from the same element.
 */
export const groundVideoRef: { current: HTMLVideoElement | null } = {
  current: null,
};
