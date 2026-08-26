import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export default function ArrivalHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0b0f0b] text-[#f3efe6]">

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 3.5,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0"
      >

        <img
          src="/images/hero/mount-meru-hero.jpg"
          alt="Mount Meru Game Lodge"
          className="h-full w-full object-cover"
        />

      </motion.div>


      {/* =====================================================
          ATMOSPHERE
      ===================================================== */}

      <div className="absolute inset-0 bg-black/20" />

      <div className="
        absolute inset-0
        bg-gradient-to-b
        from-black/40
        via-transparent
        to-black/45
      " />

      <div className="
        absolute inset-0
        bg-gradient-to-r
        from-black/20
        via-transparent
        to-black/20
      " />


      {/* =====================================================
          LOCATION
      ===================================================== */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1.2,
          delay: 1,
        }}
        className="
          absolute
          left-6
          top-32
          z-10
          md:left-12
          md:top-36
        "
      >

        <p className="
          text-[7px]
          uppercase
          tracking-[0.5em]
          text-white/55
        ">
          Usa River · Northern Tanzania
        </p>

      </motion.div>


      {/* =====================================================
          BRAND
      ===================================================== */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1.2,
          delay: 1.1,
        }}
        className="
          absolute
          right-6
          top-32
          z-10
          text-right
          md:right-12
          md:top-36
        "
      >

        <p className="
          text-[7px]
          uppercase
          tracking-[0.5em]
          text-[#d6bb85]
        ">
          Mount Meru Game Lodge
        </p>

      </motion.div>


      {/* =====================================================
          MAIN STATEMENT
      ===================================================== */}

      <div className="
        absolute
        inset-0
        z-10
        flex
        items-center
        justify-center
        px-6
      ">

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.6,
            delay: 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-center"
        >

          <p className="
            mb-8
            text-[8px]
            uppercase
            tracking-[0.65em]
            text-white/50
          ">
            A garden estate beneath the mountain
          </p>


          <h1 className="
            font-display
            text-[21vw]
            font-light
            leading-[0.72]
            tracking-[-0.07em]
            md:text-[13rem]
          ">

            A place

            <br />

            <span className="italic text-white/70">
              apart.
            </span>

          </h1>

        </motion.div>

      </div>


      {/* =====================================================
          SCROLL
      ===================================================== */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1.8,
        }}
        className="
          absolute
          bottom-8
          left-1/2
          z-10
          -translate-x-1/2
        "
      >

        <motion.div
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            flex
            flex-col
            items-center
            gap-3
          "
        >

          <span className="
            text-[7px]
            uppercase
            tracking-[0.5em]
            text-white/35
          ">
            Explore
          </span>

          <ArrowDown
            size={14}
            strokeWidth={1}
            className="text-[#c5a46d]"
          />

        </motion.div>

      </motion.div>

    </section>
  )
}