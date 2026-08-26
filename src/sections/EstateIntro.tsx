import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function EstateIntro() {
  return (
    <section className="relative overflow-hidden bg-[#e9e3d6] text-[#182017]">

      {/* =====================================================
          OPENING STATEMENT
      ===================================================== */}

      <div className="px-6 pb-24 pt-32 md:px-16 md:pb-40 md:pt-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid md:grid-cols-[0.35fr_1fr] md:gap-20">

            {/* SECTION MARKER */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12 md:mb-0"
            >

              <div className="flex items-center gap-4">

                <span className="text-[8px] tracking-[0.35em] text-[#8f7446]">
                  02
                </span>

                <span className="h-px w-10 bg-[#8f7446]" />

              </div>

              <p className="
                mt-5
                text-[8px]
                uppercase
                tracking-[0.45em]
                text-[#182017]/45
              ">
                The Estate
              </p>

            </motion.div>


            {/* STATEMENT */}

            <motion.div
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
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >

              <h2 className="
                max-w-5xl
                font-display
                text-6xl
                font-light
                leading-[0.88]
                tracking-[-0.04em]
                md:text-[8rem]
              ">

                Not simply
                <br />

                <span className="italic text-[#7e806f]">
                  somewhere to stay.
                </span>

              </h2>

            </motion.div>

          </div>

        </div>

      </div>


      {/* =====================================================
          IMAGE COMPOSITION
      ===================================================== */}

      <div className="relative px-6 md:px-16">

        <div className="
          relative
          mx-auto
          max-w-[1500px]
          pb-24
          md:pb-40
        ">

          {/* MAIN IMAGE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              relative
              ml-auto
              h-[62vh]
              w-full
              overflow-hidden
              md:h-[72vh]
              md:w-[82%]
            "
          >

            <motion.img
              src="/images/lodge/main-house.jpg"
              alt="Mount Meru Game Lodge main house"
              className="h-full w-full object-cover"
              whileHover={{
                scale: 1.025,
              }}
              transition={{
                duration: 1.4,
              }}
            />

            <div className="
              absolute inset-0
              bg-gradient-to-t
              from-black/35
              via-transparent
              to-transparent
            " />

          </motion.div>


          {/* FLOATING SECOND IMAGE */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.1,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              absolute
              bottom-0
              left-0
              z-10
              h-[250px]
              w-[190px]
              overflow-hidden
              border-[10px]
              border-[#e9e3d6]
              md:h-[350px]
              md:w-[270px]
              md:border-[14px]
            "
          >

            <img
              src="/images/lodge/garden-sanctuary.jpg"
              alt="Gardens at Mount Meru Game Lodge"
              className="h-full w-full object-cover"
            />

          </motion.div>


          {/* IMAGE LABEL */}

          <div className="
            absolute
            right-6
            top-8
            z-10
            md:right-10
            md:top-10
          ">

            <p className="
              text-[7px]
              uppercase
              tracking-[0.45em]
              text-white/70
            ">
              The estate
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          STORY
      ===================================================== */}

      <div className="px-6 pb-32 md:px-16 md:pb-48">

        <div className="
          mx-auto
          grid
          max-w-[1500px]
          gap-16
          md:grid-cols-[0.7fr_1fr]
          md:items-end
        ">

          {/* BIG STATEMENT */}

          <motion.div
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
              amount: 0.3,
            }}
            transition={{
              duration: 1,
            }}
          >

            <p className="
              font-display
              text-4xl
              font-light
              leading-[1]
              md:text-6xl
            ">
              A garden estate
              <br />
              beneath the mountain.
            </p>

          </motion.div>


          {/* DESCRIPTION */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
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
              delay: 0.1,
            }}
            className="max-w-md"
          >

            <p className="
              text-sm
              leading-7
              text-[#182017]/60
            ">
              Historic rooms, mature gardens and the quiet
              presence of Mount Meru create an estate that
              feels lived in rather than constructed for
              visitors.
            </p>


            <Link
              to="/lodge"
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
                transition
                hover:text-[#182017]
              "
            >

              Explore the lodge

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
          FOOTER MARKER
      ===================================================== */}

      <div className="
        border-t
        border-[#182017]/15
        px-6
        py-6
        md:px-16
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
            text-[#182017]/35
          ">
            Mount Meru · Tanzania
          </p>

          <p className="
            text-[7px]
            uppercase
            tracking-[0.45em]
            text-[#182017]/35
          ">
            The Estate
          </p>

        </div>

      </div>

    </section>
  )
}