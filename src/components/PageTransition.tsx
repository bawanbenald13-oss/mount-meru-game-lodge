import { AnimatePresence, motion } from "framer-motion"
import { useEffect } from "react"
import { useLocation } from "react-router-dom"

interface PageTransitionProps {
  children: React.ReactNode
}

export default function PageTransition({
  children,
}: PageTransitionProps) {
  const location = useLocation()

  /*
  ============================================================
  SCROLL TO TOP WHEN ROUTE CHANGES
  ============================================================
  */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    })

    // Extra frame to catch smooth-scroll systems
    requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      })
    })
  }, [location.pathname])


  return (
    <AnimatePresence
      mode="wait"
      initial={false}
    >

      <motion.div
        key={location.pathname}

        initial={{
          opacity: 0,
          y: 18,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        exit={{
          opacity: 0,
          y: -18,
        }}

        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}

        className="min-h-screen"
      >

        {children}

      </motion.div>

    </AnimatePresence>
  )
}