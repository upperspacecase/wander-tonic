'use client';

import { Player } from '@remotion/player';
import { Demo } from '@/remotion/Demo';

export function DemoPlayer() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_80px_-30px_rgba(22,21,19,0.25)]">
      <Player
        component={Demo}
        durationInFrames={180}
        compositionWidth={1600}
        compositionHeight={900}
        fps={30}
        autoPlay
        loop
        controls={false}
        style={{
          width: '100%',
          height: 'auto',
          aspectRatio: '16 / 9',
          display: 'block',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-muted">
        <span>Wander Tonic · Ritual Demo</span>
        <span className="hidden sm:inline">Loops · No sound · No tabs</span>
      </div>
    </div>
  );
}
