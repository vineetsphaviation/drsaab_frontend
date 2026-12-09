import { SectionContainer, Eyebrow, Button } from "../ui/UI";

import impact from "../../assets/images/home/impact.webp";
import franchise from "../../assets/images/home/franchise.webp";
import farmerIcon from "../../assets/icons/use-cases/farmer.webp";
import eRickshawIcon from "../../assets/icons/use-cases/e-rickshaw-driver.webp";
import evOwnerIcon from "../../assets/icons/use-cases/ev-owner.webp";
import entrepreneurIcon from "../../assets/icons/use-cases/rural-entrepreneur.webp";
import institutionIcon from "../../assets/icons/use-cases/school-institution.webp";
import householdIcon from "../../assets/icons/use-cases/household.webp";

const useCases = [
  [
    farmerIcon,
    "Farmer using agricultural technology",
    <>
      Farmers
      <br />
      <span className="font-normal">(Drone & Solar)</span>
    </>,
  ],
  [
    eRickshawIcon,
    "Electric rickshaw",
    <>
      E-Rickshaw
      <br />
      Drivers
    </>,
  ],
  [evOwnerIcon, "Electric scooter", <>EV Owners</>],
  [
    entrepreneurIcon,
    "Local entrepreneur with a produce cart",
    <>
      Rural
      <br />
      Entrepreneurs
    </>,
  ],
  [
    institutionIcon,
    "School building",
    <>
      Schools &
      <br />
      Institutions
    </>,
  ],
  [householdIcon, "Household", <>Households</>],
];

const ImpactSection = () => {
  return (
    <section id="panchayat" className="bg-white pb-6">
      <SectionContainer
        className="
          grid
          grid-cols-1
          gap-4
          lg:grid-cols-[1.02fr_1.15fr_1.02fr]
        "
      >
        {/* OUR IMPACT */}

        <article
          className="
            relative
            min-h-[230px]
            overflow-hidden
            rounded
          "
        >
          <img
            src={impact}
            loading="lazy"
            decoding="async"
            width="1000"
            height="562"
            alt=""
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-[#edf9fb]/95
              via-[#edf9fb]/70
              to-transparent
            "
          />

          <div
            className="
              relative
              z-10
              p-6
            "
          >
            <Eyebrow>Our Impact</Eyebrow>

            <h2
              className="
                mt-1
                max-w-[220px]
                text-[24px]
                font-black
                leading-tight
                text-ink
              "
            >
              Empowering Villages
              <br />
              with Trusted Service
            </h2>

            <p
              className="
                mt-2
                max-w-[220px]
                text-[13px]
                leading-[1.45]
                text-ink
              "
            >
              Supporting Farmers, Commuters, Entrepreneurs and Households.
            </p>

            <Button
              to="/panchayat-modal"
              variant="outline"
              className="
                mt-2
                px-3
                py-2
                text-[13px]
              "
            >
              Our Impact&nbsp; →
            </Button>
          </div>
        </article>

        {/* USE CASES */}

        <article
          className="
            rounded
            border border-brand-10 bg-white
            p-5
          "
        >
          <Eyebrow>Use Cases</Eyebrow>

          <div
            className="
              mt-3
              grid
              grid-cols-3
              gap-x-3
              gap-y-4
            "
          >
            {useCases.map(([icon, alt, text]) => (
              <div
                key={alt}
                className="
                  group
                  text-center
                  text-[12px]
                  font-bold
                  leading-[1.25]
                  text-ink
                "
              >
                {/* Whole-pixel tile; multiply blends the SVG's white bg into the tint */}
                <div
                  className="
                    mx-auto
                    mb-1
                    grid
                    h-16
                    w-16
                    place-items-center
                    overflow-hidden
                    rounded-xl
                    bg-brand-5
                    p-0.5
                    ring-1
                    ring-brand-10
                    transition-shadow
                    duration-200

                    group-hover:shadow-[0_6px_16px_rgba(3,78,55,0.18)]
                    group-hover:ring-brand-60/50
                  "
                >
                  <img
                    src={icon}
                    alt=""
                    width="56"
                    height="56"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="
                      block
                      h-full
                      w-full
                      object-contain
                      mix-blend-multiply
                      select-none
                    "
                  />
                </div>

                {text}
              </div>
            ))}
          </div>
        </article>

        {/* FRANCHISE OPPORTUNITY */}

        <article
          id="franchise"
          className="
            relative
            min-h-[230px]
            overflow-hidden
            rounded
            bg-brand-950
            text-white
          "
        >
          <img
            src={franchise}
            loading="lazy"
            decoding="async"
            width="1000"
            height="562"
            alt=""
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-brand-950/95
              via-brand-950/65
              to-brand-950/10
            "
          />

          <div
            className="
              relative
              z-10
              p-6
            "
          >
            <Eyebrow light>Franchise Opportunity</Eyebrow>

            <h2
              className="
                mt-2
                w-[62%]
                text-[24px]
                font-black
                leading-[1.05]
              "
            >
              Bring Dr. Saab to
              <br />
              Your Panchayat
            </h2>

            <p
              className="
                mt-2
                w-[62%]
                text-[13px]
                leading-[1.4]
              "
            >
              Start your own service-on-wheels business with training, equipment
              and support.
            </p>

            <Button
              to="/franchise"
              variant="light"
              className="
                mt-2
                px-3
                py-2
                text-[13px]
              "
            >
              Apply for Franchise&nbsp; →
            </Button>
          </div>
        </article>
      </SectionContainer>
    </section>
  );
};

export default ImpactSection;
