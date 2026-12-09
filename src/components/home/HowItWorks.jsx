import { Eyebrow, SectionContainer } from "../ui/UI";
import { Headset, PhoneCall, ReceiptText, Truck, Wrench } from "lucide-react";

import diagnostic from "../../assets/images/equipment/diagnostic-tools.png";
import battery from "../../assets/images/equipment/battery-tester.png";
import evCharger from "../../assets/images/equipment/ev-charger.png";
import drone from "../../assets/images/equipment/drone-charger.png";
import solar from "../../assets/images/equipment/solar-testing-kit.png";
import toolkit from "../../assets/images/equipment/tool-kit.png";
import safety from "../../assets/images/equipment/safety-equipment.png";

const steps = [
  {
    icon: PhoneCall,
    title: "Call / Book",
    text: "Call us or book online in a minute",
  },
  {
    icon: Truck,
    title: "We Reach You",
    text: "Our mobile team comes to your location",
  },
  {
    icon: Wrench,
    title: "Diagnose & Service",
    text: "Expert check-up and on-site repair",
  },
  {
    icon: ReceiptText,
    title: "Digital Invoice",
    text: "Transparent bill & service record",
  },
  {
    icon: Headset,
    title: "Follow-up",
    text: "Ongoing support after every visit",
  },
];

const equipment = [
  [
    diagnostic,
    <>
      Diagnostic
      <br />
      Tools
    </>,
  ],
  [
    battery,
    <>
      Battery
      <br />
      Tester
    </>,
  ],
  [
    evCharger,
    <>
      EV Charger
      <br />
      &amp; Tools
    </>,
  ],
  [
    drone,
    <>
      Drone Charger
      <br />
      &amp; Tools
    </>,
  ],
  [
    solar,
    <>
      Solar Testing
      <br />
      Kit
    </>,
  ],
  [toolkit, <>Tool Kit</>],
  [
    safety,
    <>
      Safety
      <br />
      Equipment
    </>,
  ],
];

const HowItWorks = () => {
  return (
    <section
      id="how"
      className="
        bg-white
        py-2
        sm:py-4
      "
    >
      <SectionContainer
        className="
          grid
          items-center
          gap-5

          lg:grid-cols-[1.05fr_1fr]
          lg:gap-6
        "
      >
        {/* HOW IT WORKS */}
        <div className="min-w-0">
          <Eyebrow>HOW IT WORKS</Eyebrow>

          <ol
            className="
              relative
              mt-4
              grid
              gap-4

              sm:grid-cols-5
              sm:gap-2
            "
          >
            {/* Connecting line (horizontal, sm+) */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-[10%]
                right-[10%]
                top-6.5
                hidden
                h-0.5
                rounded-full
                bg-linear-to-r
                from-brand-60/30
                via-brand-60/60
                to-brand-60/30

                sm:block
              "
            />

            {steps.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                className="
                  group
                  relative
                  flex
                  items-start
                  gap-3

                  sm:flex-col
                  sm:items-center
                  sm:gap-0
                  sm:text-center
                "
              >
                {/* Connecting line (vertical, mobile) */}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="
                      absolute
                      left-6.25
                      top-13
                      h-[calc(100%-36px)]
                      w-0.5
                      rounded-full
                      bg-brand-60/40

                      sm:hidden
                    "
                  />
                )}

                {/* Icon + number badge */}
                <div className="relative z-10 shrink-0">
                  <div
                    className="
                      grid
                      h-13
                      w-13
                      place-items-center
                      rounded-full
                      border-2
                      border-brand-10
                      bg-white
                      text-brand-70
                      shadow-[0_4px_12px_rgba(3,78,55,0.10)]
                      transition-all
                      duration-200

                      group-hover:-translate-y-0.5
                      group-hover:border-brand-70
                      group-hover:bg-brand-70
                      group-hover:text-white
                    "
                  >
                    <Icon size={22} strokeWidth={2} aria-hidden="true" />
                  </div>

                  <span
                    aria-hidden="true"
                    className="
                      absolute
                      -right-1
                      -top-1
                      grid
                      h-5
                      w-5
                      place-items-center
                      rounded-full
                      bg-brand-90
                      text-[11px]
                      font-black
                      leading-none
                      text-brand-lime
                      ring-2
                      ring-white
                    "
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Text */}
                <div className="min-w-0 pt-1 sm:pt-2">
                  <h3
                    className="
                      text-[14px]
                      font-black
                      leading-[1.2]
                      text-brand-ink

                      sm:text-[13px]
                    "
                  >
                    <span className="sr-only">Step {index + 1}: </span>
                    {title}
                  </h3>

                  <p
                    className="
                      mt-0.5
                      text-[13px]
                      leading-[1.35]
                      text-brand-ink/60

                      sm:mt-1
                      sm:text-[12px]
                    "
                  >
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* EQUIPPED WITH */}
        <div
          className="
            min-w-0
            rounded-[5px]
            border border-brand-10 bg-white
            px-3
            py-3

            sm:px-4
          "
        >
          <Eyebrow>EQUIPPED WITH</Eyebrow>

          <div
            className="
              mt-2
              grid
              grid-cols-3
              gap-x-2
              gap-y-3

              sm:grid-cols-4

              lg:grid-cols-7
              lg:gap-2
            "
          >
            {equipment.map(([image, label], index) => (
              <div
                key={index}
                className="
                  group
                  min-w-0
                  text-center
                "
              >
                {/* Equipment Image */}

                <div
                  className="
                    flex
                    h-20
                    w-full
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-sm
                    bg-[radial-gradient(circle_at_50%_55%,#ffffff_0%,#eef5f1_60%,#e1ece6_100%)]
                    p-1
                  "
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="
                      h-full
                      w-full
                      object-contain
                      mix-blend-multiply
                      drop-shadow-[0_4px_6px_rgba(21,38,39,0.18)]
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:scale-110
                    "
                  />
                </div>

                {/* Equipment Label */}

                <span
                  className="
                    mt-1
                    block
                    text-[12px]
                    font-medium
                    leading-[1.15]
                    text-[#152627]

                    sm:text-[13px]
                  "
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
};

export default HowItWorks;
