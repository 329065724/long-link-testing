import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {FontGate} from './fonts';
import {Stage} from './Stage';
import {Intro} from './Intro';
import {Table} from './Table';
import {Subs} from './Subs';
import {H, W} from './theme';

export const LongLinkTest: React.FC = () => {
	const f = useCurrentFrame();
	const {width} = useVideoConfig();
	const scale = width / W;
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<FontGate>
				<div
					style={{
						width: W,
						height: H,
						transform: `scale(${scale})`,
						transformOrigin: '0 0',
						position: 'relative',
						overflow: 'hidden',
					}}
				>
					<Stage f={f} />
					<Table f={f} />
					<Intro f={f} />
					<Subs f={f} />
				</div>
			</FontGate>
		</AbsoluteFill>
	);
};
