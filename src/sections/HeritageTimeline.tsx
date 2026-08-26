import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function HeritageTimeline() {
  return (
    <section className="relative overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          OPENING
      ===================================================== */}

      <div className="px-6 pb-24 pt-32 md:px-16 md:pb-36 md:pt-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="flex items-start justify-between">

            <div>

              <div className="flex items-center gap-4">

                <span className="text-[8px] tracking-[0.35em] text-[#c5a46d]">
                  03
                </span>

                <span className="h-px w-10 bg-[#c5a46d]" />

              </div>

              <p className="mt-5 text-[8px] uppercase tracking-[0.45em] text-white/35">
                A living history
              </p>

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/20 md:block">
              Heritage
            </p>

          </div>


          <motion.h2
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
            className="
              mt-20
              max-w-6xl
              font-display
              text-6xl
              font-light
              leading-[0.86]
              tracking-[-0.04em]
              md:ml-[18%]
              md:text-[8rem]
            "
          >

            Some places are
            <br />

            <span className="italic text-white/35">
              built.
            </span>

            <br />

            Others become
            <br />

            <span className="italic text-[#c5a46d]">
              part of history.
            </span>

          </motion.h2>

        </div>

      </div>


      {/* =====================================================
          HERO HERITAGE IMAGE
      ===================================================== */}

      <div className="px-4 md:px-8">

        <motion.div
          initial={{
            clipPath: "inset(8% 0% 8% 0%)",
          }}
          whileInView={{
            clipPath: "inset(0% 0% 0% 0%)",
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1.4,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
            relative
            mx-auto
            h-[65vh]
            min-h-[520px]
            max-w-[1500px]
            overflow-hidden
            md:h-[78vh]
          "
        >

          <motion.img
            src="/images/lodge/main-house.jpg"
            alt="The historic Mount Meru Game Lodge estate"
            className="h-full w-full object-cover"
            whileHover={{
              scale: 1.025,
            }}
            transition={{
              duration: 1.5,
            }}
          />

          <div className="
            absolute inset-0
            bg-gradient-to-t
            from-black/70
            via-black/5
            to-black/10
          " />


          {/* YEAR */}

          <div className="
            absolute
            bottom-8
            left-7
            md:bottom-12
            md:left-12
          ">

            <p className="
              font-display
              text-7xl
              font-light
              leading-none
              text-white
              md:text-[10rem]
            ">
              1939
            </p>

            <p className="
              mt-3
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-white/50
            ">
              The beginning
            </p>

          </div>


          {/* IMAGE INDEX */}

          <div className="
            absolute
            right-7
            top-7
            md:right-12
            md:top-12
          ">

            <p className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-white/50
            ">
              The original house
            </p>

          </div>

        </motion.div>

      </div>


      {/* =====================================================
          HERITAGE STORY
      ===================================================== */}

      <div className="px-6 py-32 md:px-16 md:py-48">

        <div className="
          mx-auto
          grid
          max-w-[1500px]
          gap-20
          md:grid-cols-[0.7fr_1fr]
          md:gap-32
        ">

          {/* LEFT */}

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
            }}
          >

            <p className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-[#c5a46d]
            ">
              Before the lodge
            </p>

            <div className="mt-8 h-px w-12 bg-[#c5a46d]" />

          </motion.div>


          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 1,
              delay: 0.1,
            }}
          >

            <p className="
              max-w-4xl
              font-display
              text-4xl
              font-light
              leading-[1.05]
              md:text-6xl
            ">
              Long before Mount Meru became
              a destination, there was a house,
              a garden and a mountain.
            </p>

            <p className="
              mt-10
              max-w-xl
              text-sm
              leading-7
              text-white/45
            ">
              The estate has evolved through generations,
              but its character has remained remarkably
              intact — shaped by its gardens, its
              surroundings and the slow rhythm of life
              beneath Mount Meru.
            </p>

          </motion.div>

        </div>

      </div>


      {/* =====================================================
          TWO-ERA COMPOSITION
      ===================================================== */}

      <div className="border-y border-white/10">

        <div className="grid md:grid-cols-2">

          {/* 1959 */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 1,
            }}
            className="
              border-b
              border-white/10
              p-8
              md:border-b-0
              md:border-r
              md:p-16
            "
          >

            <p className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-[#c5a46d]
            ">
              1959
            </p>

            <h3 className="
              mt-16
              font-display
              text-5xl
              font-light
              leading-none
              md:text-7xl
            ">
              Mount Meru
              <br />
              Game Lodge
            </h3>

            <p className="
              mt-8
              max-w-sm
              text-sm
              leading-7
              text-white/40
            ">
              The estate enters a new chapter as a
              destination for travellers discovering
              northern Tanzania.
            </p>

          </motion.div>


          {/* TODAY */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 1,
              delay: 0.1,
            }}
            className="p-8 md:p-16"
          >

            <p className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-[#c5a46d]
            ">
              Today
            </p>

            <h3 className="
              mt-16
              font-display
              text-5xl
              font-light
              leading-none
              md:text-7xl
            ">
              Still
              <br />
              evolving.
            </h3>

            <p className="
              mt-8
              max-w-sm
              text-sm
              leading-7
              text-white/40
            ">
              A living estate surrounded by gardens,
              wildlife and the landscape of Mount Meru.
              The story continues with every guest who
              passes through its gates.
            </p>

          </motion.div>

        </div>

      </div>


      {/* =====================================================
          CLOSING
      ===================================================== */}

      <div className="px-6 py-32 text-center md:px-16 md:py-48">

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            text-[8px]
            uppercase
            tracking-[0.5em]
            text-[#c5a46d]
          "
        >
          The story continues
        </motion.p>

        <motion.h3
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
            delay: 0.1,
          }}
          className="
            mx-auto
            mt-8
            max-w-4xl
            font-display
            text-5xl
            font-light
            leading-[0.9]
            md:text-8xl
          "
        >
          A place with
          <br />
          <span className="italic text-white/35">
            a past worth knowing.
          </span>
        </motion.h3>

        <Link
          to="/lodge"
          data-cursor
          className="
            group
            mt-10
            inline-flex
            items-center
            gap-4
            text-[8px]
            uppercase
            tracking-[0.4em]
            text-[#c5a46d]
          "
        >

          Discover the lodge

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

      </div>

    </section>
  )
}