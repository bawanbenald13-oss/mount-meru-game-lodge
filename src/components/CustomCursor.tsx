import { motion } from "framer-motion"
import { useEffect, useState } from "react"

type CursorMode = "default" | "link" | "view" | "arrow"

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  const [mode, setMode] = useState<CursorMode>("default")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      })

      setVisible(true)

      const target = event.target as HTMLElement

      const cursorTarget = target.closest("[data-cursor]")

      if (cursorTarget) {
        const cursorType =
          cursorTarget.getAttribute("data-cursor")

        if (
          cursorType === "view" ||
          cursorType === "arrow" ||
          cursorType === "link"
        ) {
          setMode(cursorType)
          return
        }
      }

      if (
        target.closest("a") ||
        target.closest("button")
      ) {
        setMode("link")
      } else {
        setMode("default")
      }
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    )

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      )
    }
  }, [])

  const isInteractive =
    mode === "link" ||
    mode === "view" ||
    mode === "arrow"

  return (
    <motion.div
      className="
        pointer-events-none fixed left-0 top-0
        z-[99999] hidden md:block
      "
      animate={{
        x: position.x,
        y: position.y,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        x: {
          type: "spring",
          stiffness: 700,
          damping: 38,
          mass: 0.35,
        },
        y: {
          type: "spring",
          stiffness: 700,
          damping: 38,
          mass: 0.35,
        },
        opacity: {
          duration: 0.2,
        },
      }}
    >

      {/* =====================================================
          OUTER LUXURY RING
      ===================================================== */}

      <motion.div
        className="
          absolute left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border border-[#c5a46d]/60
        "
        animate={{
          width: isInteractive ? 64 : 34,
          height: isInteractive ? 64 : 34,
          opacity: isInteractive ? 0.8 : 0.45,
        }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 24,
          mass: 0.45,
        }}
      />


      {/* =====================================================
          INNER GOLD POINT
      ===================================================== */}

      <motion.div
        className="
          absolute left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d6bb85]
        "
        animate={{
          width: isInteractive ? 5 : 7,
          height: isInteractive ? 5 : 7,
          opacity: isInteractive ? 0.9 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 25,
        }}
      />


      {/* =====================================================
          SUBTLE INNER HALO
      ===================================================== */}

      <motion.div
        className="
          absolute left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border border-[#d6bb85]/20
        "
        animate={{
          width: isInteractive ? 44 : 18,
          height: isInteractive ? 44 : 18,
          opacity: isInteractive ? 1 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
        }}
      />


      {/* =====================================================
          CONTEXT LABEL
      ===================================================== */}

      <motion.div
        className="
          absolute left-1/2 top-1/2
          flex -translate-x-1/2
          -translate-y-1/2
          items-center
          justify-center
          whitespace-nowrap
        "
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: mode === "view" ? 1 : 0,
          scale: mode === "view" ? 1 : 0.7,
        }}
        transition={{
          duration: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
      >

        <span
          className="
            text-[7px]
            uppercase
            tracking-[0.3em]
            text-[#d6bb85]
          "
        >
          View
        </span>

      </motion.div>


      {/* =====================================================
          ARROW MODE
      ===================================================== */}

      {mode === "arrow" && (
        <motion.div
          initial={{
            opacity: 0,
            rotate: -45,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            absolute left-1/2 top-1/2
            -translate-x-1/2
            -translate-y-1/2
            text-[#d6bb85]
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 12H19"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />

            <path
              d="M13 6L19 12L13 18"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}

    </motion.div>
  )
}