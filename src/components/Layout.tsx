import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="crosshair" data-card="hairline" data-pattern="crosshair">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="AERON"
          button={{
            text: "Configure",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="crosshair" data-card="hairline" data-pattern="crosshair">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmark
          title="AERON"
          media="image"
          fit
          columns={[
            {
              title: "Vehicles",
              links: [
                {
                  text: "AERON X1",
                  href: "#hero"
                },
                {
                  text: "Performance",
                  href: "#metrics"
                },
                {
                  text: "Engineering",
                  href: "#parts"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Philosophy",
                  href: "#editions"
                },
                {
                  text: "Commissioning",
                  href: "#pricing"
                },
                {
                  text: "Specifications FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "contact@aeronhypercars.com",
                  href: "mailto:contact@aeronhypercars.com"
                },
                {
                  text: "+44 20 7946 0912",
                  href: "tel:+442079460912"
                },
                {
                  text: "Consultation",
                  href: "#contact"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 AERON Hypercars. All rights reserved.",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
