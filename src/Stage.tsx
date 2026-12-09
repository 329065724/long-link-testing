import React, {useId} from 'react';
import {AbsoluteFill, staticFile} from 'remotion';

const Gear: React.FC<{
	x: number;
	y: number;
	r: number;
	blur: number;
	f: number;
	drift: number;
	opacity?: number;
	dark?: boolean;
}> = ({x, y, r, blur, f, drift, opacity = 0.9, dark = false}) => {
	const raw = useId();
	const gid = 'gear' + raw.replace(/[^a-zA-Z0-9]/g, '');
	const teeth = 26;
	const pts: string[] = [];
	for (let i = 0; i < teeth * 2; i++) {
		const a = (Math.PI * 2 * i) / (teeth * 2);
		const rr = i % 2 === 0 ? r : r * 0.82;
		pts.push(`${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`);
	}
	const float = Math.sin(f / 70 + drift) * 7;
	const spin = Math.sin(f / 240 + drift) * 4;
	const hi = dark ? '#8E8E8C' : '#FFFFFF';
	const mid = dark ? '#6E6E6C' : '#ADADAB';
	const mid2 = dark ? '#9A9A98' : '#E8E8E6';
	const low = dark ? '#5A5A58' : '#848482';
	return (
		<svg
			width={r * 2.2}
			height={r * 2.2}
			viewBox={`${-r * 1.1} ${-r * 1.1} ${r * 2.2} ${r * 2.2}`}
			style={{
				position: 'absolute',
				left: x - r * 1.1,
				top: y - r * 1.1 + float,
				opacity,
				filter: `blur(${blur}px)`,
				transform: `rotate(${spin}deg)`,
			}}
		>
			<defs>
				<linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor={hi} />
					<stop offset="32%" stopColor={mid} />
					<stop offset="58%" stopColor={mid2} />
					<stop offset="100%" stopColor={low} />
				</linearGradient>
			</defs>
			<polygon points={pts.join(' ')} fill={`url(#${gid})`} stroke={dark ? '#6A6A68' : '#8F8F8D'} strokeWidth={r * 0.012} />
			<circle r={r * 0.62} fill="none" stroke={dark ? '#7C7C7A' : '#A6A6A4'} strokeWidth={r * 0.03} />
			<circle r={r * 0.42} fill="none" stroke={dark ? '#8D8D8B' : '#CFCFCD'} strokeWidth={r * 0.02} />
			<circle r={r * 0.24} fill={dark ? '#787876' : '#C2C2C0'} stroke={dark ? '#666664' : '#8C8C8A'} strokeWidth={r * 0.02} />
			<circle r={r * 0.1} fill={dark ? '#5F5F5D' : '#969694'} />
		</svg>
	);
};

const Palm: React.FC<{style: React.CSSProperties; flip?: boolean}> = ({style, flip = false}) => (
	<svg
		viewBox="0 0 560 260"
		style={{position: 'absolute', filter: 'blur(16px)', opacity: 0.8, ...style}}
	>
		<g fill="#D2CEC6" transform={flip ? 'translate(560,0) scale(-1,1)' : undefined}>
			<ellipse cx="300" cy="170" rx="145" ry="55" />
			<rect x="110" y="70" width="230" height="40" rx="20" transform="rotate(8 225 90)" />
			<rect x="80" y="115" width="250" height="38" rx="19" transform="rotate(3 205 134)" />
			<rect x="120" y="155" width="210" height="36" rx="18" transform="rotate(-4 225 173)" />
			<rect x="180" y="190" width="160" height="34" rx="17" transform="rotate(-9 260 207)" />
			<rect x="330" y="150" width="140" height="42" rx="21" transform="rotate(28 400 171)" />
		</g>
	</svg>
);

export const Stage: React.FC<{f: number}> = ({f}) => {
	const t = f / 240;
	const camScale = 1 + 0.1 * t;
	const camX = -36 * t;
	const camY = 26 * t;
	return (
		<AbsoluteFill style={{background: '#C9C8C5', overflow: 'hidden'}}>
			<div
				style={{
					position: 'absolute',
					inset: -140,
					transform: `scale(${camScale}) translate(${camX}px, ${camY}px)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background:
							'radial-gradient(1500px 1000px at 48% 38%, #D2D0CC 0%, #C6C5C1 45%, #B6B5B1 78%, #A6A5A1 100%)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: -200,
						top: -300,
						width: 1600,
						height: 900,
						background: 'linear-gradient(115deg, rgba(255,255,255,0.16), rgba(255,255,255,0) 60%)',
						filter: 'blur(40px)',
						transform: 'rotate(-8deg)',
					}}
				/>
				<Palm style={{left: 20, top: 600, width: 620, transform: 'rotate(-4deg)'}} />
				<Palm flip style={{left: 1060, top: 640, width: 660, transform: 'rotate(3deg)'}} />
				<Gear x={450} y={700} r={130} blur={6} f={f} drift={0.4} opacity={0.95} />
				<Gear x={1330} y={600} r={180} blur={5} f={f} drift={1.2} opacity={0.95} />
				<Gear x={260} y={930} r={80} blur={10} f={f} drift={2} opacity={0.8} />
				<Gear x={1730} y={520} r={115} blur={9} f={f} drift={2.7} opacity={0.72} />
				<Gear x={1750} y={905} r={70} blur={8} f={f} drift={3.4} opacity={0.7} />
				<Gear x={130} y={290} r={100} blur={18} f={f} drift={4} opacity={0.4} dark />
				<div
					style={{
						position: 'absolute',
						left: -120,
						top: 800,
						width: 420,
						height: 420,
						background: 'radial-gradient(closest-side, rgba(12,11,10,0.95), rgba(12,11,10,0) 74%)',
						filter: 'blur(26px)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 1760,
						top: 660,
						width: 300,
						height: 480,
						background: 'radial-gradient(closest-side, rgba(10,9,8,0.9), rgba(10,9,8,0) 72%)',
						filter: 'blur(26px)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 1740,
						top: -100,
						width: 340,
						height: 300,
						background: 'radial-gradient(closest-side, rgba(20,19,18,0.5), rgba(20,19,18,0) 70%)',
						filter: 'blur(30px)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background:
							'radial-gradient(1250px 850px at 50% 44%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.26) 100%)',
					}}
				/>
			</div>
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('textures/grain.png')})`,
					backgroundRepeat: 'repeat',
					opacity: 0.05,
					mixBlendMode: 'overlay',
				}}
			/>
		</AbsoluteFill>
	);
};
