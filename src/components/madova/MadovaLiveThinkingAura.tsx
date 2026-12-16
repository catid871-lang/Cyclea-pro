import { AnimatePresence, motion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

interface MadovaLiveThinkingAuraProps {
  active: boolean;
}

/**
 * Madova Live Thinking — signature 4-edge luminous viewport aura inspired by Gemini Live.
 * Rendered strictly during real active AI generation (`active === true`), using exclusively
 * Cyclea Pastel Glass colors: glacier (#B9DDF2), sky (#83B9E0), lavender (#D9C9F0),
 * powder rose (#F2C6DE), and pearl white (#F8F7FC).
 */
export function MadovaLiveThinkingAura({ active }: MadovaLiveThinkingAuraProps) {
  const { reducedMotion } = useTheme();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="madova-live-thinking-aura"
          aria-hidden="true"
          data-testid="madova-live-thinking-aura"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {/* 1. Sharp circulating conic light perimeter around all 4 viewport edges */}
          <div className="absolute inset-0 p-[3px] madova-aura-ring-mask">
            <div
              className={`absolute left-1/2 top-1/2 h-[220vmax] w-[220vmax] ${
                reducedMotion ? '-translate-x-1/2 -translate-y-1/2' : 'madova-orbit-spin'
              }`}
              style={{
                background:
                  'conic-gradient(from 0deg, #B9DDF2 0deg, #83B9E0 68deg, #D9C9F0 140deg, #F2C6DE 215deg, #F8F7FC 285deg, #B9DDF2 360deg)',
              }}
            />
          </div>

          {/* 2. Soft diffused perimeter halo behind the crisp ring */}
          <div
            className={`absolute inset-0 p-[12px] madova-aura-ring-mask blur-md ${
              reducedMotion ? 'opacity-75' : 'madova-orbit-pulse'
            }`}
          >
            <div
              className={`absolute left-1/2 top-1/2 h-[220vmax] w-[220vmax] ${
                reducedMotion ? '-translate-x-1/2 -translate-y-1/2' : 'madova-orbit-spin'
              }`}
              style={{
                background:
                  'conic-gradient(from 90deg, #83B9E0 0deg, #D9C9F0 90deg, #F2C6DE 180deg, #F8F7FC 270deg, #B9DDF2 360deg)',
              }}
            />
          </div>

          {/* 3. Synchronized inward luminous ribbons on all 4 edges (never masking center text) */}
          <div
            className={`absolute inset-x-[-20%] top-0 h-14 blur-xl ${
              reducedMotion ? 'opacity-65' : 'madova-edge-sweep-x'
            }`}
            style={{
              background:
                'linear-gradient(90deg, transparent 5%, rgba(185,221,242,0.58) 28%, rgba(217,201,240,0.62) 52%, rgba(242,198,222,0.58) 76%, transparent 95%)',
            }}
          />

          <div
            className={`absolute inset-x-[-20%] bottom-0 h-16 blur-xl ${
              reducedMotion ? 'opacity-65' : 'madova-edge-sweep-x'
            }`}
            style={{
              animationDelay: '-1.7s',
              background:
                'linear-gradient(90deg, transparent 5%, rgba(242,198,222,0.58) 26%, rgba(248,247,252,0.68) 50%, rgba(131,185,224,0.58) 76%, transparent 95%)',
            }}
          />

          <div
            className={`absolute inset-y-[-20%] left-0 w-12 blur-xl ${
              reducedMotion ? 'opacity-60' : 'madova-edge-sweep-y'
            }`}
            style={{
              background:
                'linear-gradient(180deg, transparent 5%, rgba(131,185,224,0.55) 30%, rgba(217,201,240,0.55) 65%, transparent 95%)',
            }}
          />

          <div
            className={`absolute inset-y-[-20%] right-0 w-12 blur-xl ${
              reducedMotion ? 'opacity-60' : 'madova-edge-sweep-y'
            }`}
            style={{
              animationDelay: '-1.9s',
              background:
                'linear-gradient(180deg, transparent 5%, rgba(242,198,222,0.55) 30%, rgba(185,221,242,0.55) 65%, transparent 95%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
