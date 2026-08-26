import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function StayPreview() {
  return (
    <section className="relative overflow-hidden bg-[#e9e3d6] text-[#182017]">

      {/* =====================================================
          INTRO
      ===================================================== */}

      <div className="px-6 pb-24 pt-32 md:px-16 md:pb-36 md:pt-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="flex items-start justify-between">

            <div>

              <div className="flex items-center gap-4">

                <span className="text-[8px] tracking-[0.35em] text-[#8f7446]">
                  04
                </span>

                <span className="h-px w-10 bg-[#8f7446]" />

              </div>

              <p className="mt-5 text-[8px] uppercase tracking-[0.45em] text-[#182017]/45">
                The Stay
              </p>

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-[#182017]/25 md:block">
              Accommodation
            </p>

          </div>


          <motion.h2
            initial={{
              opacity: 0,
              y: 45,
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

            Stay somewhere
            <br />

            <span className="italic text-[#7e806f]">
              with a soul.
            </span>

          </motion.h2>

        </div>

      </div>


      {/* =====================================================
          MAIN ROOM IMAGE
      ===================================================== */}

      <div className="px-4 md:px-8">

        <div className="relative mx-auto max-w-[1500px]">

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
              h-[65vh]
              min-h-[540px]
              overflow-hidden
              md:h-[78vh]
            "
          >

            <motion.img
              src="/images/rooms/room-suite.jpg"
              alt="Guest room at Mount Meru Game Lodge"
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
              from-black/55
              via-transparent
              to-black/10
            " />


            {/* IMAGE LABEL */}

            <div className="
              absolute
              bottom-8
              left-7
              md:bottom-12
              md:left-12
            ">

              <p className="
                text-[8px]
                uppercase
                tracking-[0.45em]
                text-white/55
              ">
                The rooms
              </p>

              <p className="
                mt-3
                font-display
                text-4xl
                font-light
                text-white
                md:text-6xl
              ">
                A quiet place
                <br />
                to return to.
              </p>

            </div>


            {/* INDEX */}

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
                04 / The Stay
              </p>

            </div>

          </motion.div>


          {/* =================================================
              FLOATING TEXT PANEL
          ================================================= */}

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
              amount: 0.2,
            }}
            transition={{
              duration: 1,
              delay: 0.15,
            }}
            className="
              relative
              z-10
              -mt-1
              ml-auto
              w-full
              bg-[#e9e3d6]
              px-6
              py-12
              md:-mt-24
              md:w-[52%]
              md:px-14
              md:py-16
            "
          >

            <p className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-[#8f7446]
            ">
              The collection
            </p>

            <h3 className="
              mt-7
              font-display
              text-4xl
              font-light
              leading-[0.95]
              md:text-6xl
            ">
              Rooms shaped
              <br />
              by the estate.
            </h3>

            <p className="
              mt-7
              max-w-md
              text-sm
              leading-7
              text-[#182017]/55
            ">
              Each room carries something of the place around it —
              the gardens outside, the mountain beyond and the
              character of a house that has welcomed travellers
              for generations.
            </p>

            <Link
              to="/rooms"
              data-cursor
              className="
                group
                mt-9
                inline-flex
                items-center
                gap-4
                text-[8px]
                uppercase
                tracking-[0.4em]
                text-[#8f7446]
              "
            >

              Explore the rooms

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
          ROOM DETAILS
      ===================================================== */}

      <div className="px-6 pb-32 pt-20 md:px-16 md:pb-48 md:pt-28">

        <div className="
          mx-auto
          grid
          max-w-[1500px]
          border-t
          border-[#182017]/15
          md:grid-cols-3
        ">

          <div className="
            border-b
            border-[#182017]/15
            py-8
            md:border-b-0
            md:border-r
            md:px-8
            md:py-10
          ">

            <p className="
              text-[8px]
              uppercase
              tracking-[0.4em]
              text-[#182017]/35
            ">
              Atmosphere
            </p>

            <p className="
              mt-4
              font-display
              text-2xl
              font-light
            ">
              Quiet
            </p>

          </div>


          <div className="
            border-b
            border-[#182017]/15
            py-8
            md:border-b-0
            md:border-r
            md:px-8
            md:py-10
          ">

            <p className="
              text-[8px]
              uppercase
              tracking-[0.4em]
              text-[#182017]/35
            ">
              Setting
            </p>

            <p className="
              mt-4
              font-display
              text-2xl
              font-light
            ">
              Garden estate
            </p>

          </div>


          <div className="
            py-8
            md:px-8
            md:py-10
          ">

            <p className="
              text-[8px]
              uppercase
              tracking-[0.4em]
              text-[#182017]/35
            ">
              View
            </p>

            <p className="
              mt-4
              font-display
              text-2xl
              font-light
            ">
              Beneath Mount Meru
            </p>

          </div>

        </div>

      </div>


    </section>
  )
}