import { motion } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

const contactDetails = [
  {
    label: "Telephone",
    value: "+255 000 000 000",
    href: "tel:+255000000000",
    icon: Phone,
  },
  {
    label: "Email",
    value: "reservations@mountmerugamelodge.com",
    href: "mailto:reservations@mountmerugamelodge.com",
    icon: Mail,
  },
  {
    label: "Location",
    value: "Usa River · Northern Tanzania",
    href: "#location",
    icon: MapPin,
  },
]

const enquiryTypes = [
  "Accommodation",
  "Safari & Experiences",
  "Dining",
  "Private Events",
  "General Enquiry",
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — ARRIVAL
      ===================================================== */}

      <section className="relative min-h-screen overflow-hidden">

        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-5%]"
        >
          <img
            src="/images/contact/contact-hero.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

        {/* Coordinates */}

        <div className="absolute left-6 top-32 z-10 md:left-12">
          <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/35">
            36°51′ E
          </p>
        </div>

        {/* Hero */}

        <div className="relative z-10 flex min-h-screen items-end px-6 pb-20 md:px-16 md:pb-28">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1.3,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.6em] text-[#d6bb85]">
                Mount Meru Game Lodge
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

              <h1 className="mt-8 max-w-6xl font-display text-7xl font-light leading-[0.78] tracking-[-0.05em] md:text-[11rem]">
                Come
                <br />
                <span className="italic text-white/60">
                  closer.
                </span>
              </h1>

              <p className="mt-10 max-w-md text-xs leading-7 text-white/55">
                Tell us how you imagine your time beneath Mount Meru.
                We will take care of the rest.
              </p>

            </motion.div>

          </div>

        </div>

        {/* Scroll cue */}

        <motion.div
          animate={{
            y: [0, 7, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <ArrowDown
            size={16}
            strokeWidth={1}
            className="text-[#c5a46d]"
          />
        </motion.div>

      </section>


      {/* =====================================================
          02 — INTRODUCTION
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.45fr_1.55fr]">

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  01 / Begin here
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[200px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  Reservations, journeys, celebrations and everything in between.
                </p>

              </motion.div>


              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
              >

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[8.5rem]">
                  A conversation

                  <br />

                  <span className="italic text-[#777a6c]">
                    before the journey.
                  </span>
                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Whether you are planning a few quiet nights in the
                  gardens, beginning a safari through Northern Tanzania
                  or imagining something entirely your own, our team is
                  here to help shape the experience.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — DIRECT CONTACT
      ===================================================== */}

      <section className="border-b border-white/10 bg-[#10150f]">

        <div className="mx-auto grid max-w-[1500px] md:grid-cols-3">

          {contactDetails.map((item, index) => {

            const Icon = item.icon

            return (
              <motion.a
                key={item.label}
                href={item.href}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                className={`group p-8 transition duration-500 hover:bg-[#151b13] md:p-14 ${
                  index !== contactDetails.length - 1
                    ? "border-b border-white/10 md:border-b-0 md:border-r"
                    : ""
                }`}
              >

                <div className="flex items-start justify-between">

                  <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                    {item.label}
                  </p>

                  <Icon
                    size={16}
                    strokeWidth={1}
                    className="text-white/25 transition duration-500 group-hover:text-[#c5a46d]"
                  />

                </div>

                <p className="mt-12 max-w-xs font-display text-2xl font-light leading-tight text-white/80 transition duration-500 group-hover:text-white md:text-3xl">
                  {item.value}
                </p>

                <div className="mt-10 flex items-center gap-3 text-[8px] uppercase tracking-[0.35em] text-white/25 transition duration-500 group-hover:text-[#c5a46d]">
                  Connect

                  <ArrowUpRight
                    size={13}
                    strokeWidth={1}
                    className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

              </motion.a>
            )
          })}

        </div>

      </section>


      {/* =====================================================
          04 — ENQUIRY
      ===================================================== */}

      <section className="px-6 py-32 md:px-16 md:py-48">

        <div className="mx-auto grid max-w-[1500px] gap-20 md:grid-cols-[0.55fr_1.45fr]">

          {/* Left */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >

            <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
              02 / Your enquiry
            </p>

            <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

            <h2 className="mt-8 font-display text-5xl font-light leading-[0.85] md:text-7xl">
              Tell us
              <br />
              what you
              <br />
              <span className="italic text-white/40">
                have in mind.
              </span>
            </h2>

            <p className="mt-10 max-w-xs text-xs leading-6 text-white/35">
              No itinerary is too simple or too ambitious.
              Give us the details and we will begin from there.
            </p>

          </motion.div>


          {/* Form */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
          >

            {submitted ? (

              <div className="border border-[#c5a46d]/40 px-8 py-20 text-center md:px-16">

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a46d]/50">
                  <Check
                    size={18}
                    strokeWidth={1}
                    className="text-[#c5a46d]"
                  />
                </div>

                <p className="mt-8 text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                  Enquiry received
                </p>

                <h3 className="mt-6 font-display text-4xl font-light md:text-6xl">
                  We will be
                  <br />
                  <span className="italic text-white/40">
                    in touch.
                  </span>
                </h3>

                <p className="mx-auto mt-7 max-w-md text-xs leading-6 text-white/35">
                  Thank you for reaching out. Our team will review
                  your enquiry and respond as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-10 border-b border-[#c5a46d]/50 pb-2 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85]"
                >
                  Send another enquiry
                </button>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="border-t border-white/10"
              >

                {/* Name */}

                <div className="border-b border-white/10 py-8">

                  <label
                    htmlFor="name"
                    className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                  >
                    01 · Your name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-5 w-full bg-transparent font-display text-2xl font-light text-white outline-none placeholder:text-white/15 md:text-3xl"
                  />

                </div>


                {/* Email */}

                <div className="border-b border-white/10 py-8">

                  <label
                    htmlFor="email"
                    className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                  >
                    02 · Email address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-5 w-full bg-transparent font-display text-2xl font-light text-white outline-none placeholder:text-white/15 md:text-3xl"
                  />

                </div>


                {/* Phone */}

                <div className="border-b border-white/10 py-8">

                  <label
                    htmlFor="phone"
                    className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                  >
                    03 · Telephone
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+255 ..."
                    className="mt-5 w-full bg-transparent font-display text-2xl font-light text-white outline-none placeholder:text-white/15 md:text-3xl"
                  />

                </div>


                {/* Enquiry type */}

                <div className="border-b border-white/10 py-8">

                  <label
                    htmlFor="enquiry"
                    className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                  >
                    04 · I am interested in
                  </label>

                  <select
                    id="enquiry"
                    name="enquiry"
                    required
                    defaultValue=""
                    className="mt-5 w-full cursor-pointer appearance-none bg-transparent font-display text-2xl font-light text-white outline-none md:text-3xl"
                  >

                    <option
                      value=""
                      disabled
                      className="bg-[#10150f]"
                    >
                      Select an enquiry
                    </option>

                    {enquiryTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="bg-[#10150f] text-white"
                      >
                        {type}
                      </option>
                    ))}

                  </select>

                </div>


                {/* Dates */}

                <div className="grid gap-8 border-b border-white/10 py-8 md:grid-cols-2">

                  <div>

                    <label
                      htmlFor="arrival"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      05 · Arrival
                    </label>

                    <input
                      id="arrival"
                      name="arrival"
                      type="date"
                      className="mt-5 w-full bg-transparent text-sm text-white/60 outline-none [color-scheme:dark]"
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="departure"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      06 · Departure
                    </label>

                    <input
                      id="departure"
                      name="departure"
                      type="date"
                      className="mt-5 w-full bg-transparent text-sm text-white/60 outline-none [color-scheme:dark]"
                    />

                  </div>

                </div>


                {/* Message */}

                <div className="border-b border-white/10 py-8">

                  <label
                    htmlFor="message"
                    className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                  >
                    07 · Tell us more
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your plans..."
                    className="mt-5 w-full resize-none bg-transparent font-display text-2xl font-light text-white outline-none placeholder:text-white/15 md:text-3xl"
                  />

                </div>


                {/* Submit */}

                <div className="pt-10">

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                  >
                    Send enquiry

                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.2}
                      className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </button>

                  <p className="mt-5 max-w-md text-[8px] uppercase leading-5 tracking-[0.2em] text-white/20">
                    By submitting this enquiry, you agree to be contacted
                    regarding your request.
                  </p>

                </div>

              </form>

            )}

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          05 — LOCATION
      ===================================================== */}

      <section
        id="location"
        className="bg-[#e9e3d6] text-[#182017]"
      >

        <div className="px-6 py-32 md:px-16 md:py-48">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.55fr_1.45fr]">

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  03 / Find us
                </p>

                <div className="mt-7 h-px w-14 bg-[#8f7446]" />

                <div className="mt-10 flex items-start gap-4">

                  <MapPin
                    size={16}
                    strokeWidth={1}
                    className="mt-1 text-[#8f7446]"
                  />

                  <div>

                    <p className="text-[9px] uppercase tracking-[0.35em]">
                      Usa River
                    </p>

                    <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-[#182017]/40">
                      Arusha Region
                      <br />
                      Northern Tanzania
                    </p>

                  </div>

                </div>

              </motion.div>


              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
              >

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[8rem]">
                  Close to the

                  <br />

                  <span className="italic text-[#777a6c]">
                    beginning of Africa.
                  </span>
                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Set beneath Mount Meru and within easy reach of
                  Arusha, the lodge places you between the energy
                  of the city and the quiet of the wild.
                </p>

                <Link
                  to="/experiences"
                  className="group mt-10 inline-flex items-center gap-4 border-b border-[#8f7446]/50 pb-3 text-[8px] uppercase tracking-[0.35em] text-[#8f7446]"
                >
                  Discover the surroundings

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — DETAIL IMAGE
      ===================================================== */}

      <section className="px-6 py-24 md:px-16 md:py-40">

        <div className="mx-auto max-w-[1500px]">

          <motion.div
            initial={{
              opacity: 0,
              scale: 1.04,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative overflow-hidden"
          >

            <img
              src="/images/contact/contact-detail.jpg"
              alt="Detail at Mount Meru Game Lodge"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover md:aspect-[16/8]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#d6bb85]">
                Until then
              </p>

              <p className="mt-4 max-w-xl font-display text-4xl font-light leading-[0.9] text-white md:text-6xl">
                The gardens
                <br />
                <span className="italic text-white/60">
                  are waiting.
                </span>
              </p>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          07 — FINAL INVITATION
      ===================================================== */}

      <section className="px-6 py-40 text-center md:py-56">

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
        >

          <p className="text-[8px] uppercase tracking-[0.6em] text-[#c5a46d]">
            Mount Meru Game Lodge
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[9rem]">
            We look forward

            <br />

            <span className="italic text-white/40">
              to welcoming you.
            </span>
          </h2>

          <Link
            to="/rooms"
            className="group mt-12 inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
          >
            Explore the residences

            <ArrowUpRight
              size={14}
              strokeWidth={1.2}
              className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </motion.div>

      </section>

    </main>
  )
}