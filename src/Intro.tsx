import React from 'react';
import {COLORS, SERIF, SCRIPT, eased, lerp, ramp} from './theme';

const CHARS = [
	{ch: '快', dx: -30, dy: -72, rot: -2},
	{ch: '充', dx: 8, dy: 28, rot: 1.5},
	{ch: '大', dx: 20, dy: 44, rot: 2.5},
	{ch: '对', dx: 36, dy: 6, rot: -1},
	{ch: '决', dx: 46, dy: -4, rot: -3},
];

export const Intro: React.FC<{f: number}> = ({f}) => {
	if (f >= 60) return null;
	const inP = eased(ramp(f, 0, 14));
	const outP = eased(ramp(f, 42, 58));
	const opacity = ramp(f, 0, 8) * (1 - outP);
	const blur = lerp(26, 0, inP) + 12 * outP;
	const scale = lerp(1.3, 1, inP) + 0.03 * outP;
	const y = lerp(36, 0, inP) - 46 * outP;
	const redIn = eased(ramp(f, 8, 20));
	const dotP = eased(ramp(f, 14, 34));

	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				opacity,
				filter: `blur(${blur}px)`,
				transform: `translateY(${y}px) scale(${scale})`,
				transformOrigin: '50% 42%',
			}}
		>
			<div
				style={{
					position: 'absolute',
					top: 220,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
					gap: 8,
					fontFamily: SERIF,
					fontWeight: 700,
					fontSize: 200,
					lineHeight: 1,
					color: COLORS.ink,
				}}
			>
				{CHARS.map((c) => (
					<span
						key={c.ch}
						style={{
							display: 'inline-block',
							transform: `translate(${c.dx}px, ${c.dy}px) rotate(${c.rot}deg)`,
						}}
					>
						{c.ch}
					</span>
				))}
			</div>
			<div
				style={{
					position: 'absolute',
					top: 492,
					left: 292,
					fontFamily: SCRIPT,
					fontStyle: 'italic',
					fontWeight: 700,
					fontSize: 100,
					color: COLORS.red,
					letterSpacing: 1,
					opacity: redIn,
					transform: `translateX(${(1 - redIn) * -70}px) rotate(-4deg)`,
					transformOrigin: '0 50%',
					textShadow: '0 3px 10px rgba(0,0,0,0.14)',
					whiteSpace: 'nowrap',
				}}
			>
				Charging showdown
			</div>
			<div
				style={{
					position: 'absolute',
					left: 930,
					top: 592,
					height: 228 * dotP,
					borderLeft: '3px dotted rgba(32,32,32,0.55)',
				}}
			/>
		</div>
	);
};
