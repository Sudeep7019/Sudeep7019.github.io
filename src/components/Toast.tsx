import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

export function Toast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[200] flex justify-center px-4 md:bottom-28">
      <AnimatePresence>
        {message ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full border border-theme px-4 py-2 text-sm shadow-xl"
            style={{ background: 'var(--panel-solid)', color: 'var(--fg)' }}
            role="status"
          >
            <Check size={14} className="text-accent" />
            {message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
