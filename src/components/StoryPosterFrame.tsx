import { forwardRef, type ReactNode } from 'react';

interface StoryPosterFrameProps {
  children: ReactNode;
  scale?: number;
}

export const StoryPosterFrame = forwardRef<HTMLDivElement, StoryPosterFrameProps>(
  function StoryPosterFrame({ children, scale = 1 }, ref) {
    return (
      <div
        className="fixed left-[-9999px] top-0 pointer-events-none select-none z-[-1]"
        aria-hidden="true"
      >
        <div
          ref={ref}
          className="story-poster-bg w-[540px] h-[960px] border-[4px] border-[#111111] flex flex-col items-center justify-between px-8 py-9 box-border overflow-hidden"
        >
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#111111] text-[#FFB703] border-2 border-[#111111] shadow-[4px_4px_0px_#FAF6EB] font-mono text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap">
            <span>26 × 27 • YEAR-END CHECKOUT</span>
          </div>

          {/* Centered Card with generous breathing room */}
          <div className="flex-1 w-full flex items-center justify-center my-6">
            <div
              className="w-full flex items-center justify-center"
              style={
                scale !== 1
                  ? { transform: `scale(${scale})`, transformOrigin: 'center center' }
                  : undefined
              }
            >
              {children}
            </div>
          </div>

          {/* Bottom Footer Pill */}
          <div className="inline-flex items-center px-5 py-2 bg-white text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] font-mono text-xs font-bold tracking-wide whitespace-nowrap">
            Make yours at 26x27.space
          </div>
        </div>
      </div>
    );
  }
);
