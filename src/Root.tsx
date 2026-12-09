import React from 'react';
import {Composition} from 'remotion';
import {LongLinkTest} from './LongLink';
import {FPS, FRAMES, H, W} from './theme';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="LongLinkTest"
				component={LongLinkTest}
				durationInFrames={FRAMES}
				fps={FPS}
				width={W}
				height={H}
			/>
		</>
	);
};
