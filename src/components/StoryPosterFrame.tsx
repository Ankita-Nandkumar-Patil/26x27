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
          data-export-root="true"
          className="story-poster-bg w-[540px] h-[960px] min-w-[540px] min-h-[960px] max-w-[540px] max-h-[960px] border-[4px] border-[#111111] flex flex-col items-center justify-between px-4 py-5 box-border overflow-hidden"
          style={{ width: 540, height: 960 }}
        >
          {/* Top Pill */}
          <div className="inline-flex items-center justify-center px-5 py-2.5 bg-[#111111] text-[#FFB703] border-2 border-[#111111] shadow-[4px_4px_0px_#FAF6EB] font-mono text-[12px] font-bold tracking-[0.12em] uppercase whitespace-nowrap">
            <span>26 × 27 • YEAR-END CHECKOUT</span>
          </div>

          {/* Centered Card with tighter breathing room so receipt is larger */}
          <div className="flex-1 w-full flex items-center justify-center my-3 min-h-0">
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
          <div className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] font-mono text-[12px] font-bold tracking-wide whitespace-nowrap">
            Make yours at 26x27.space
          </div>
        </div>
      </div>
    );
  }
);
