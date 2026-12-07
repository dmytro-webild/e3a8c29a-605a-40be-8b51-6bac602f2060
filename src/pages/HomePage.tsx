import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb"
        scale={3.7}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="X1 GT"
          modelPose={{}}
          colorLabel="Finish"
          items={[
            {
              name: "Graphite Carbon"
            }
          ]}
          modelLabel="Series"
          model="X1-001"
          introDelay={2.6}
          media="model"
          productImageAlt="Aerodynamic carbon fiber body panels of the AERON X1 hypercar"
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="AERON"
          lines={[
            "BUILT",
            "FOR",
            "TOTAL",
            "AIRFLOW",
            "CONTROL"
          ]}
          items={[
            {
              title: "Aerodynamic Testing",
              description: "Every surface of the X1 stems from exhaustive aerodynamic testing and high-modulus composite development for extreme track performance."
            },
            {
              title: "Structural Rigidity",
              description: "We engineer pure dynamic capability, connecting driver and surface through total airflow control and carbon monocoque strength."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/luxury-car-inner-accessories_181624-61771.jpg"
          productImageAlt="Luxury car inner accessories"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="Benchmark"
          title="Metrics"
          items={[
            {
              label: "Twin-Turbo V8",
              value: "Twin-turbo V8 engine driving all four wheels delivering 1,200 HP."
            },
            {
              label: "Acceleration",
              value: "Sprint acceleration benchmark achieved in 2.1 seconds."
            }
          ]}
          counterFrom={0}
          counterTo={38}
          counterSuffix="0"
          tone="dark"
          model={[
            {
              ry: 342,
              rx: -36,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            },
            {
              ry: 360,
              rx: -54,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            }
          ]}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/top-view-hard-disk-with-blue-light_23-2149413365.jpg"
          productImageAlt="Top view hard disk with blue light"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="AERON"
          title="CHASSIS"
          items={[
            {
              title: "Front Splitter",
              type: "Aerodynamics",
              value: "Carbon"
            },
            {
              title: "Side Vents",
              type: "Cooling",
              value: "Direct"
            },
            {
              title: "Forged Wheels",
              type: "Wheelbase",
              value: "20 Inch"
            },
            {
              title: "Rear Diffuser",
              type: "Aerodynamics",
              value: "Venturi"
            },
            {
              title: "Carbon Tub",
              type: "Chassis",
              value: "Monocoque"
            },
            {
              title: "Active Wing",
              type: "Aerodynamics",
              value: "Dynamic"
            },
            {
              title: "Disc Brakes",
              type: "Braking",
              value: "Ceramic"
            },
            {
              title: "V8 Engine",
              type: "Powertrain",
              value: "1200 HP"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/red-metallic-sport-car-air-conditioning-motor-hence_114579-1165.jpg"
          productImageAlt="red car air intake grille"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="03 Editions"
          title="Allocations"
          description="Reserve your AERON X1 build allocation with tailored telemetry and aerodynamic packages."
          items={[
            {
              name: "Track Spec",
              price: "€2.8M",
              features: [
                "Carbon Monocoque",
                "1,200 HP V8 Engine",
                "Track Telemetry"
              ],
              button: {
                text: "Reserve Track",
                href: "#contact"
              }
            },
            {
              name: "Bespoke",
              price: "€3.4M",
              features: [
                "Custom Titanium Trim",
                "Bespoke Aero Kit",
                "Private Track Session",
                "Dedicated Technician"
              ],
              button: {
                text: "Configure Build",
                href: "#contact"
              }
            },
            {
              name: "Apex Edition",
              price: "€4.2M",
              features: [
                "Full Carbon Finish",
                "Active Aerodynamics",
                "Lifetime Track Care"
              ],
              button: {
                text: "Inquire Apex",
                href: "#contact"
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Platform FAQ"
          items={[
            {
              question: "What chassis materials are used in the X1?",
              answer: "The AERON X1 utilizes a full aerospace-grade carbon-fibre monocoque chassis paired with lightweight structural carbon body panels for extreme dynamic stiffness."
            },
            {
              question: "Is the AERON X1 fully road legal?",
              answer: "Yes. The X1 is fully homologated for street legal operation in major international jurisdictions while delivering track-level aerodynamic downforce."
            },
            {
              question: "How long does the bespoke assembly take?",
              answer: "Each X1 hypercar is individually assembled by hand by master technicians over approximately 6 months at our Silverton facility."
            },
            {
              question: "Are hybrid or electric drivetrains offered?",
              answer: "No. The X1 relies exclusively on a bespoke twin-turbo V8 internal combustion engine paired with an advanced all-wheel-drive platform."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Build Your X1"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Headquarters",
              value: "15 Aerodrome Way, Silverton, UK"
            },
            {
              label: "Email",
              value: "contact@aeronhypercars.com",
              href: "mailto:contact@aeronhypercars.com"
            },
            {
              label: "Phone",
              value: "+44 20 7946 0912",
              href: "tel:+442079460912"
            },
            {
              label: "Hours",
              value: "Mon - Fri: 09:00 - 18:00"
            }
          ]}
          nameLabel="Full Name"
          emailLabel="Email Address"
          messageLabel="Build Specifications"
          submitText="Start Build"
          successText="Thank you. An AERON specialist will contact you shortly."
          sendingText="Transmitting..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
