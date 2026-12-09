import React from 'react';
import {COLORS, SERIF, UI, eased, ramp} from './theme';

const ROWS = [
	{label: 'Aurora X1', score: '38.5', weight: 700, at: 56, hl: true},
	{label: 'Nova S2', score: '52.0', weight: 700, at: 70, hl: true},
	{label: 'Pulse M3', score: '45.0', weight: 500, at: 84, hl: false},
];

const ROW_H = 152;
const ROWS_TOP = 175;

export const Table: React.FC<{f: number}> = ({f}) => {
	const headIn = eased(ramp(f, 44, 60));
	const lineIn = eased(ramp(f, 48, 72));
	const hl = eased(ramp(f, 100, 114));

	return (
		<div style={{position: 'absolute', left: 400, top: 250, width: 1160}}>
			<div
				style={{
					position: 'absolute',
					left: 688,
					top: -250,
					width: 2,
					height: 250,
					background: 'rgba(25,25,25,0.10)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 688,
					top: 132,
					width: 2,
					height: 400 * lineIn,
					background: 'rgba(25,25,25,0.32)',
				}}
			/>
			<div
				style={{
					marginLeft: 6,
					fontFamily: SERIF,
					fontWeight: 700,
					fontSize: 88,
					letterSpacing: 2.5,
					color: '#1B1B1B',
					whiteSpace: 'nowrap',
					opacity: headIn,
					filter: `blur(${(1 - headIn) * 8}px)`,
					transform: `translateY(${(1 - headIn) * 18}px)`,
				}}
			>
				Charge Battle快充大对决
			</div>
			{ROWS.map(
				(r, i) =>
					r.hl && (
						<div
							key={'hl' + r.label}
							style={{
								position: 'absolute',
								left: 690,
								top: ROWS_TOP - 3 + i * ROW_H,
								width: 530,
								height: 150,
								background: COLORS.yellow,
								borderRadius: 4,
								boxShadow: '0 8px 22px rgba(120,80,0,0.18)',
								opacity: hl > 0 ? 1 : 0,
								transform: `scaleX(${hl})`,
								transformOrigin: '0 50%',
							}}
						/>
					),
			)}
			{ROWS.map((r, i) => {
				const p = eased(ramp(f, r.at, r.at + 16));
				return (
					<div key={r.label} style={{position: 'absolute', left: 0, right: 0, top: ROWS_TOP + i * ROW_H, height: 144}}>
						<div
							style={{
								position: 'absolute',
								left: 18,
								bottom: 34,
								fontFamily: UI,
								fontSize: 90,
								fontWeight: r.weight,
								letterSpacing: -1,
								color: '#121212',
								opacity: p,
								transform: `translateY(${(1 - p) * 18}px)`,
							}}
						>
							{r.label}
						</div>
						<div
							style={{
								position: 'absolute',
								right: 18,
								bottom: 28,
								fontFamily: UI,
								fontSize: 96,
								fontWeight: 800,
								letterSpacing: -1,
								color: '#0F0F0F',
								opacity: p,
								transform: `translateY(${(1 - p) * 18}px)`,
							}}
						>
							{r.score}
						</div>
					</div>
				);
			})}
		</div>
	);
};
