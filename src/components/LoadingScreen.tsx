import { motion } from "framer-motion"

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({
  onComplete,
}: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: 1,
        delay: 1.8,
        ease: [0.76, 0, 0.24, 1],
      }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#10150f]"
    >
      <div className="text-center">

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl tracking-wide"
        >
          Mount Meru
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-1 text-[8px] uppercase tracking-[0.55em] text-white/50"
        >
          Game Lodge
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 70 }}
          transition={{
            duration: 1,
            delay: 0.7,
            ease: "easeInOut",
          }}
          className="mx-auto mt-6 h-px bg-[#c5a46d]"
        />

      </div>
    </motion.div>
  )
}