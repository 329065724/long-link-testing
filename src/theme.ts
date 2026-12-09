export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const FRAMES = 240;

export const SERIF = '"Noto Serif SC", "SimSun", serif';
export const SANS = '"Noto Sans SC", "Microsoft YaHei", sans-serif';
export const UI = '"Inter", "Helvetica Neue", Arial, sans-serif';
export const SCRIPT = '"Playfair Display", Georgia, serif';

export const COLORS = {
	ink: '#141414',
	red: '#D7362B',
	yellow: '#E2AF00',
	sub: '#FFFFFF',
};

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const eased = (t: number) => 1 - Math.pow(1 - t, 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
