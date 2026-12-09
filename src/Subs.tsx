import React from 'react';
import {SANS, eased, ramp} from './theme';

const SUBS = [
	{text: '在这次快充大对决里边', in: -10, out: 54},
	{text: 'Aurora X1只要38.5分钟', in: 54, out: 98},
	{text: '比Nova S2的52分钟快了13分半', in: 98, out: 152},
	{text: '也就是说', in: 152, out: 176},
	{text: '它赢的不只是充电够不够快', in: 176, out: 260},
];

export const Subs: React.FC<{f: number}> = ({f}) => (
	<div style={{position: 'absolute', left: 0, right: 0, top: 918, height: 70}}>
		{SUBS.map((s) => {
			const pIn = eased(ramp(f, s.in, s.in + 8));
			const pOut = 1 - ramp(f, s.out - 6, s.out);
			const o = Math.min(pIn, pOut);
			if (o <= 0) return null;
			return (
				<div
					key={s.text}
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						textAlign: 'center',
						fontFamily: SANS,
						fontWeight: 500,
						fontSize: 50,
						letterSpacing: 1.5,
						color: '#FFFFFF',
						opacity: o,
						transform: `translateY(${(1 - pIn) * 14}px)`,
						textShadow: '0 3px 12px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.5)',
						whiteSpace: 'nowrap',
					}}
				>
					{s.text}
				</div>
			);
		})}
	</div>
);
