import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function WildFinale() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          FULL IMAGE
      ===================================================== */}

      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0"
      >

        <img
          src="/images/experiences/mount-meru-landscape.jpg"
          alt="Mount Meru landscape"
          className="h-full w-full object-cover"
        />

      </motion.div>


      {/* =====================================================
          CINEMATIC TREATMENT
      ===================================================== */}

      <div className="absolute inset-0 bg-black/25" />

      <div className="
        absolute
        inset-0
        bg-gradient-to-b
        from-black/50
        via-black/10
        to-[#10150f]
      " />

      <div className="
        absolute
        inset-0
        bg-gradient-to-r
        from-black/35
        via-transparent
        to-black/10
      " />


      {/* =====================================================
          TOP MARKER
      ===================================================== */}

      <div className="
        absolute
        left-6
        top-10
        z-10
        md:left-12
        md:top-14
      ">

        <div className="flex items-center gap-4">

          <span className="
            text-[8px]
            tracking-[0.35em]
            text-[#d6bb85]
          ">
            05
          </span>

          <span className="
            h-px
            w-10
            bg-[#d6bb85]
          " />

          <span className="
            text-[8px]
            uppercase
            tracking-[0.45em]
            text-white/50
          ">
            The Wild
          </span>

        </div>

      </div>


      {/* =====================================================
          MAIN MESSAGE
      ===================================================== */}

      <div className="
        absolute
        inset-x-0
        bottom-20
        z-10
        px-6
        md:bottom-24
        md:px-12
      ">

        <div className="
          mx-auto
          flex
          max-w-[1500px]
          flex-col
          justify-between
          gap-12
          md:flex-row
          md:items-end
        ">

          {/* TITLE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >

            <p className="
              mb-6
              text-[8px]
              uppercase
              tracking-[0.5em]
              text-[#d6bb85]
            ">
              Beyond the lodge
            </p>

            <h2 className="
              font-display
              text-7xl
              font-light
              leading-[0.78]
              tracking-[-0.05em]
              md:text-[10rem]
            ">

              The wild
              <br />

              <span className="italic text-white/70">
                is waiting.
              </span>

            </h2>

          </motion.div>


          {/* DESCRIPTION */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
            className="max-w-sm md:pb-2"
          >

            <p className="
              text-sm
              leading-7
              text-white/60
            ">
              From quiet garden mornings to the landscapes
              and wildlife of northern Tanzania, there is
              always another side of Mount Meru waiting
              beyond the estate.
            </p>


            <Link
              to="/experiences"
              data-cursor
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-4
                border
                border-white/35
                px-6
                py-4
                text-[8px]
                uppercase
                tracking-[0.4em]
                text-white
                transition-all
                duration-500
                hover:border-[#c5a46d]
                hover:bg-[#c5a46d]
                hover:text-[#10150f]
              "
            >

              Discover experiences

              <ArrowUpRight
                size={14}
                strokeWidth={1.2}
                className="
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />

            </Link>

          </motion.div>

        </div>

      </div>


      {/* =====================================================
          BOTTOM EDGE
      ===================================================== */}

      <div className="
        absolute
        bottom-0
        left-0
        right-0
        z-10
        border-t
        border-white/10
        px-6
        py-5
        md:px-12
      ">

        <div className="
          mx-auto
          flex
          max-w-[1500px]
          items-center
          justify-between
        ">

          <p className="
            text-[7px]
            uppercase
            tracking-[0.45em]
            text-white/30
          ">
            Usa River · Northern Tanzania
          </p>

          <p className="
            text-[7px]
            uppercase
            tracking-[0.45em]
            text-white/30
          ">
            Mount Meru
          </p>

        </div>

      </div>

    </section>
  )
}