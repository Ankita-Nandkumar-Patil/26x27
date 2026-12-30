import { motion } from 'framer-motion';

interface NominationExportModalProps {
  open: boolean;
  onAdd: () => void;
  onSkip: () => void;
  onClose: () => void;
}

export function NominationExportModal({ open, onAdd, onSkip, onClose }: NominationExportModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Add nomination boxes">
      <button
        type="button"
        className="absolute inset-0 bg-[#111111]/35 cursor-default"
        aria-label="Close modal"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="relative w-full max-w-md bg-white border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-5 sm:p-6 text-[#111111]"
      >
        <div className="inline-flex items-center px-2.5 py-1 bg-[#FFB703] border-2 border-[#111111] font-mono text-[10px] font-bold tracking-wider uppercase mb-3">
          Story Poster Option
        </div>
        <h3 className="text-2xl sm:text-[1.7rem] font-bold leading-tight tracking-[-0.02em]">
          Don't suffer alone 👀
        </h3>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#111111]/85 font-medium">
          Want to add 3 @mention boxes at the bottom of your Story poster so you can tag friends to settle their 2026 bill too?
        </p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={onAdd}
            className="brutal-btn cursor-pointer w-full py-3 px-4 bg-[#FFB703] text-[#111111] font-bold text-sm tracking-wide"
          >
            Yes, Add Tag Boxes 🔥 →
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="brutal-btn cursor-pointer w-full py-3 px-4 bg-white text-[#111111] font-bold text-sm tracking-wide"
          >
            No, Keep It Clean
          </button>
        </div>

        <p className="mt-3 text-[10px] font-mono text-[#111111]/55 text-center">
          You can add your friends' @handles after posting.
        </p>
      </motion.div>
    </div>
  );
}
