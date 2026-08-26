import { motion } from "framer-motion"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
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

const residences = [
  "Double Deluxe",
  "Double Deluxe Extra",
  "Twin Deluxe",
  "I am not sure yet",
]

const enquiryTypes = [
  "Accommodation",
  "Safari & Experiences",
  "Dining",
  "Private Event",
  "Other",
]

export default function Booking() {
  const [submitted, setSubmitted] = useState(false)
  const [guests, setGuests] = useState(2)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  function increaseGuests() {
    setGuests((current) => Math.min(current + 1, 12))
  }

  function decreaseGuests() {
    setGuests((current) => Math.max(current - 1, 1))
  }

  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — RESERVATION ARRIVAL
      ===================================================== */}

      <section className="relative min-h-screen overflow-hidden">

        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-5%]"
        >
          <img
            src="/images/booking/booking-hero.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

        {/* Coordinates */}

        <div className="absolute left-6 top-32 z-10 md:left-12">
          <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/35">
            36°51′ E
          </p>
        </div>

        {/* Back */}

        <Link
          to="/"
          className="absolute right-6 top-32 z-10 flex items-center gap-3 text-[8px] uppercase tracking-[0.4em] text-white/45 transition hover:text-white md:right-12"
        >
          <ArrowLeft
            size={13}
            strokeWidth={1}
          />

          Return home
        </Link>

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

              <h1 className="mt-8 max-w-6xl font-display text-7xl font-light leading-[0.76] tracking-[-0.055em] md:text-[11rem]">
                Begin
                <br />
                <span className="italic text-white/55">
                  your stay.
                </span>
              </h1>

              <p className="mt-10 max-w-lg text-xs leading-7 text-white/50">
                Tell us when you would like to arrive, who you are
                travelling with and how we can make your stay beneath
                Mount Meru exceptional.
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
          02 — RESERVATION INTRO
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-48">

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
                  01 / Reservations
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[200px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  A few details are all we need to begin.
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
                  Your time

                  <br />

                  <span className="italic text-[#777a6c]">
                    starts here.
                  </span>
                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Every stay at Mount Meru is shaped around the people
                  arriving here. Share your dates and preferences with
                  us and our reservations team will take care of the
                  details personally.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — BOOKING FORM
      ===================================================== */}

      <section className="px-6 py-32 md:px-16 md:py-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-20 md:grid-cols-[0.45fr_1.55fr]">

            {/* FORM INTRO */}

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
                02 / Your stay
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

              <h2 className="mt-8 font-display text-5xl font-light leading-[0.86] md:text-7xl">
                Tell us
                <br />
                when you
                <br />
                <span className="italic text-white/40">
                  are coming.
                </span>
              </h2>

              <p className="mt-10 max-w-xs text-xs leading-6 text-white/35">
                Your enquiry is the first step. Availability,
                rates and arrangements will be confirmed personally
                by our reservations team.
              </p>

            </motion.div>


            {/* FORM */}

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

                <div className="border border-[#c5a46d]/40 px-8 py-24 text-center md:px-16">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c5a46d]/50">

                    <Check
                      size={19}
                      strokeWidth={1}
                      className="text-[#c5a46d]"
                    />

                  </div>

                  <p className="mt-9 text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                    Reservation enquiry received
                  </p>

                  <h3 className="mt-7 font-display text-5xl font-light leading-[0.85] md:text-7xl">
                    Your journey
                    <br />
                    <span className="italic text-white/40">
                      has begun.
                    </span>
                  </h3>

                  <p className="mx-auto mt-8 max-w-md text-xs leading-7 text-white/35">
                    Thank you for choosing Mount Meru Game Lodge.
                    Our reservations team will review your request
                    and be in touch with you shortly.
                  </p>

                  <Link
                    to="/"
                    className="mt-10 inline-flex items-center gap-4 border-b border-[#c5a46d]/50 pb-2 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85]"
                  >
                    Return to the lodge

                    <ArrowUpRight
                      size={13}
                      strokeWidth={1}
                    />
                  </Link>

                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  className="border-t border-white/10"
                >

                  {/* NAME */}

                  <div className="border-b border-white/10 py-8">

                    <label
                      htmlFor="name"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      01 · Full name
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


                  {/* EMAIL */}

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


                  {/* PHONE */}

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


                  {/* ARRIVAL / DEPARTURE */}

                  <div className="grid gap-8 border-b border-white/10 py-8 md:grid-cols-2">

                    <div>

                      <label
                        htmlFor="arrival"
                        className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                      >
                        04 · Arrival
                      </label>

                      <input
                        id="arrival"
                        name="arrival"
                        type="date"
                        required
                        className="mt-5 w-full bg-transparent text-sm text-white/60 outline-none [color-scheme:dark]"
                      />

                    </div>


                    <div>

                      <label
                        htmlFor="departure"
                        className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                      >
                        05 · Departure
                      </label>

                      <input
                        id="departure"
                        name="departure"
                        type="date"
                        required
                        className="mt-5 w-full bg-transparent text-sm text-white/60 outline-none [color-scheme:dark]"
                      />

                    </div>

                  </div>


                  {/* GUESTS */}

                  <div className="border-b border-white/10 py-8">

                    <div className="flex items-center justify-between">

                      <div>

                        <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                          06 · Guests
                        </p>

                        <p className="mt-4 font-display text-2xl font-light text-white/80">
                          {guests === 1
                            ? "1 Guest"
                            : `${guests} Guests`}
                        </p>

                      </div>


                      <div className="flex items-center border border-white/10">

                        <button
                          type="button"
                          onClick={decreaseGuests}
                          disabled={guests === 1}
                          aria-label="Decrease guests"
                          className="flex h-12 w-12 items-center justify-center text-white/40 transition hover:text-[#c5a46d] disabled:cursor-not-allowed disabled:opacity-20"
                        >
                          <Minus
                            size={14}
                            strokeWidth={1}
                          />
                        </button>

                        <div className="flex h-12 w-12 items-center justify-center border-x border-white/10 font-display text-lg">
                          {guests}
                        </div>

                        <button
                          type="button"
                          onClick={increaseGuests}
                          disabled={guests === 12}
                          aria-label="Increase guests"
                          className="flex h-12 w-12 items-center justify-center text-white/40 transition hover:text-[#c5a46d] disabled:cursor-not-allowed disabled:opacity-20"
                        >
                          <Plus
                            size={14}
                            strokeWidth={1}
                          />
                        </button>

                      </div>

                    </div>

                  </div>


                  {/* RESIDENCE */}

                  <div className="border-b border-white/10 py-8">

                    <label
                      htmlFor="residence"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      07 · Preferred residence
                    </label>

                    <select
                      id="residence"
                      name="residence"
                      required
                      defaultValue=""
                      className="mt-5 w-full cursor-pointer appearance-none bg-transparent font-display text-2xl font-light text-white outline-none md:text-3xl"
                    >

                      <option
                        value=""
                        disabled
                        className="bg-[#10150f] text-white"
                      >
                        Select a residence
                      </option>

                      {residences.map((residence) => (
                        <option
                          key={residence}
                          value={residence}
                          className="bg-[#10150f] text-white"
                        >
                          {residence}
                        </option>
                      ))}

                    </select>

                  </div>


                  {/* INTEREST */}

                  <div className="border-b border-white/10 py-8">

                    <label
                      htmlFor="interest"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      08 · I am also interested in
                    </label>

                    <select
                      id="interest"
                      name="interest"
                      defaultValue=""
                      className="mt-5 w-full cursor-pointer appearance-none bg-transparent font-display text-2xl font-light text-white outline-none md:text-3xl"
                    >

                      <option
                        value=""
                        className="bg-[#10150f] text-white"
                      >
                        Select an option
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


                  {/* MESSAGE */}

                  <div className="border-b border-white/10 py-8">

                    <label
                      htmlFor="message"
                      className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]"
                    >
                      09 · Anything else
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us anything we should know..."
                      className="mt-5 w-full resize-none bg-transparent font-display text-2xl font-light text-white outline-none placeholder:text-white/15 md:text-3xl"
                    />

                  </div>


                  {/* SUBMIT */}

                  <div className="pt-10">

                    <button
                      type="submit"
                      className="group inline-flex items-center gap-5 border border-[#c5a46d] px-9 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                    >
                      Request my stay

                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.2}
                        className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />

                    </button>

                    <p className="mt-5 max-w-lg text-[8px] uppercase leading-5 tracking-[0.2em] text-white/20">
                      Submitting this form sends a reservation enquiry.
                      Your stay is confirmed only after availability
                      and arrangements have been confirmed by our team.
                    </p>

                  </div>

                </form>

              )}

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          04 — THE RESERVATION PHILOSOPHY
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-48">

          <div className="mx-auto grid max-w-[1500px] gap-20 md:grid-cols-[0.55fr_1.45fr]">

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
                03 / The difference
              </p>

              <div className="mt-7 h-px w-14 bg-[#8f7446]" />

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
                Not just a booking.

                <br />

                <span className="italic text-[#777a6c]">
                  A beginning.
                </span>
              </h2>

              <div className="mt-16 grid gap-12 md:grid-cols-3">

                <div>

                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8f7446]">
                    01
                  </p>

                  <h3 className="mt-5 font-display text-3xl font-light">
                    Personal
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#182017]/50">
                    Your enquiry is reviewed by a real member of
                    our reservations team.
                  </p>

                </div>


                <div>

                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8f7446]">
                    02
                  </p>

                  <h3 className="mt-5 font-display text-3xl font-light">
                    Thoughtful
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#182017]/50">
                    We consider your dates, room preferences and
                    plans before confirming your stay.
                  </p>

                </div>


                <div>

                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8f7446]">
                    03
                  </p>

                  <h3 className="mt-5 font-display text-3xl font-light">
                    Unhurried
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#182017]/50">
                    Because the best journeys should never begin
                    with unnecessary complexity.
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — BOOKING IMAGE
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
            className="group relative overflow-hidden"
          >

            <motion.img
              whileHover={{
                scale: 1.025,
              }}
              transition={{
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              src="/images/booking/booking-detail.jpg"
              alt="Quiet garden at Mount Meru Game Lodge"
              loading="lazy"
              className="aspect-[16/8] h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#d6bb85]">
                Until you arrive
              </p>

              <p className="mt-4 max-w-2xl font-display text-4xl font-light leading-[0.88] text-white md:text-6xl">
                The mountain
                <br />
                <span className="italic text-white/55">
                  will be waiting.
                </span>
              </p>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          06 — FINAL CTA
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

          <h2 className="mx-auto mt-8 max-w-6xl font-display text-6xl font-light leading-[0.78] tracking-[-0.05em] md:text-[9rem]">
            We will see you

            <br />

            <span className="italic text-white/40">
              beneath Meru.
            </span>
          </h2>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

            <Link
              to="/rooms"
              className="group inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
            >
              Explore residences

              <ArrowUpRight
                size={14}
                strokeWidth={1.2}
                className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-4 border-b border-white/20 pb-2 text-[8px] uppercase tracking-[0.35em] text-white/40 transition hover:border-[#c5a46d] hover:text-[#c5a46d]"
            >
              Contact the lodge

              <ArrowUpRight
                size={13}
                strokeWidth={1}
              />

            </Link>

          </div>

        </motion.div>

      </section>

    </main>
  )
}