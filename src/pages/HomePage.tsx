import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Frontsite"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4"
          ]}
          intro={{
            title: "Frontsite",
            description: "Ein Webdesign-Studio aus Augsburg."
          }}
          chapters={[
            {
              index: "01",
              title: "Jede Wand zeigt, was eine moderne Website heute kann.",
              description: "Für Handwerk, Gastronomie, Dienstleister und E-Commerce.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Scrollen Sie schneller. Die Wände drehen mit.",
              description: "Eintauchen und die Bildschirme bewegen sich in Ihrem Tempo.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "Hier unten ist noch Platz für eine Website.",
              description: "Ihre.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scrollen und eintauchen"
          interactionHint="Mit der Maus streuen · Ziehen zum Drehen"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Leistungen"
          title="Was wir machen"
          description="Ein Studio für alles, was Ihre Website braucht – von der ersten Skizze bis zum ersten Besucher."
          items={[
            {
              title: "Webdesign",
              description: "Websites, die nach Ihnen aussehen. Layout, Animation und Texte aus einer Hand.",
              tags: [],
              icon: "browser"
            },
            {
              title: "Umsetzung",
              description: "Schnell online, sauber gebaut, auf jedem Gerät flüssig.",
              tags: [],
              icon: "code"
            },
            {
              title: "Logo & Auftritt",
              description: "Logo, Farben und Schrift, damit Ihr Betrieb überall gleich aussieht.",
              tags: [],
              icon: "nib"
            },
            {
              title: "Domain & Hosting",
              description: "Domain, Hosting und E-Mail – wir richten alles ein.",
              tags: [],
              icon: "bag"
            },
            {
              title: "Google & Sichtbarkeit",
              description: "Damit Sie gefunden werden: Google-Profil und lokale Suche.",
              tags: [],
              icon: "growth"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Projekte"
          linkText="Ansehen"
          items={[
            {
              name: "Projekt folgt",
              category: "Café",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#"
            },
            {
              name: "Projekt folgt",
              category: "Restaurant",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=1",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4",
              href: "#"
            },
            {
              name: "Projekt folgt",
              category: "Einzelhandel",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#"
            },
            {
              name: "Projekt folgt",
              category: "Dienstleister",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#"
            },
            {
              name: "Projekt folgt",
              category: "E-Commerce",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial" data-scene>
        <TestimonialDragCarousel
          label="Kundenreferenzen"
          title="Was unsere Kunden sagen"
          description="Erfahrungen und Feedback aus der Zusammenarbeit."
          items={[
            {
              quote: "Platzhalter für Kundenreferenz.",
              name: "[Kundenname]",
              role: "[Unternehmen]",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg?_wi=2"
            },
            {
              quote: "Platzhalter für Kundenreferenz.",
              name: "[Kundenname]",
              role: "[Unternehmen]",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg?_wi=2"
            }
          ]}
          cta={{
            title: "Ihre Website hier?",
            text: "Lassen Sie uns gemeinsam Ihr Projekt umsetzen.",
            button: "Projekt starten",
            href: "mailto:kontakt@frontsite.me"
          }}
          dragText="Ziehen"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Kontakt"
          title="Lassen Sie uns reden"
          description="Erzählen Sie uns, welche Website Sie sich wünschen. Wir melden uns innerhalb eines Werktags."
          email="kontakt@frontsite.me"
          cta={{
            text: "Projekt starten",
            href: "mailto:kontakt@frontsite.me"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="Ein modernes Webdesign Studio mit warmem Licht"
        />
      </div>
    </>
  );
}