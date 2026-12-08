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
          brand="Frontside"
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
            title: "Frontside",
            description: "Ein Webdesign-Studio aus Augsburg. Wir bauen Websites, die man nicht wegscrollt."
          }}
          chapters={[
            {
              index: "01",
              title: "Jede Wand zeigt ein Projekt von uns.",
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
          description="Ein Studio für alles, was Ihre Website braucht – von der ersten Skizze bis zum tausendsten Besucher."
          items={[
            {
              title: "Webdesign",
              description: "Websites, die nach Ihnen aussehen. Layout, Animation und Texte aus einer Hand.",
              tags: [
                "Design",
                "Animation",
                "Mobil"
              ],
              icon: "browser"
            },
            {
              title: "Umsetzung",
              description: "Schnell online, sauber gebaut, auf jedem Gerät flüssig.",
              tags: [
                "7 Tage",
                "Responsive",
                "Pflege"
              ],
              icon: "code"
            },
            {
              title: "Logo & Auftritt",
              description: "Logo, Farben und Schrift, damit Ihr Betrieb überall gleich aussieht.",
              tags: [
                "Logo",
                "Farben",
                "Schrift"
              ],
              icon: "nib"
            },
            {
              title: "Domain & Hosting",
              description: "Domain, Hosting und E-Mail – wir richten alles ein.",
              tags: [
                "Domain",
                "Hosting",
                "E-Mail"
              ],
              icon: "bag"
            },
            {
              title: "Google & Sichtbarkeit",
              description: "Damit Sie gefunden werden: Google-Profil und lokale Suche.",
              tags: [
                "Google",
                "SEO",
                "Lokale Suche"
              ],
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
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#"
            },
            {
              name: "[Projekt folgt]",
              category: "[Café/Handwerk/etc]",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Referenzen"
          title="Kunden über uns"
          description="Was unsere Kunden über die Zusammenarbeit mit uns sagen."
          dragText="Ziehen"
          items={[
            {
              quote: "[Kundenstimme folgt]",
              name: "[Name]",
              role: "[Betrieb]",
              imageSrc: "data:image/svg+xml,%3Csvg xmlns=?_wi=1'http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a1a24'/%3E%3Cpath d='M50 42a14 14 0 100-28 14 14 0 000 28zm0 8c-18.7 0-34 11.3-34 25v3h68v-3c0-13.7-15.3-25-34-25z' fill='%23333344'/%3E%3C/svg%3E",
              imageAlt: "[Name]"
            },
            {
              quote: "[Kundenstimme folgt]",
              name: "[Name]",
              role: "[Betrieb]",
              imageSrc: "data:image/svg+xml,%3Csvg xmlns=?_wi=2'http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a1a24'/%3E%3Cpath d='M50 42a14 14 0 100-28 14 14 0 000 28zm0 8c-18.7 0-34 11.3-34 25v3h68v-3c0-13.7-15.3-25-34-25z' fill='%23333344'/%3E%3C/svg%3E",
              imageAlt: "[Name]"
            },
            {
              quote: "[Kundenstimme folgt]",
              name: "[Name]",
              role: "[Betrieb]",
              imageSrc: "data:image/svg+xml,%3Csvg xmlns=?_wi=3'http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a1a24'/%3E%3Cpath d='M50 42a14 14 0 100-28 14 14 0 000 28zm0 8c-18.7 0-34 11.3-34 25v3h68v-3c0-13.7-15.3-25-34-25z' fill='%23333344'/%3E%3C/svg%3E",
              imageAlt: "[Name]"
            }
          ]}
          cta={{
            title: "Ihre Website als nächste Erfolgsgeschichte.",
            text: "Sprechen Sie mit uns über Ihr Vorhaben.",
            button: "Projekt starten",
            href: "mailto:kontakt@frontside.digital"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Kontakt"
          title="Lassen Sie uns reden"
          description="Erzählen Sie uns, welche Website Sie sich wünschen. Wir melden uns innerhalb eines Werktags."
          email="kontakt@frontside.digital"
          cta={{
            text: "Projekt starten",
            href: "mailto:kontakt@frontside.digital"
          }}
          contactPerson="Niklas Küpper"
          phone="[NUMMER]"
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="Ein modernes Webdesign Studio mit warmem Licht"
        />
      </div>

      <div id="footer" data-webild-section="Footer" data-section="footer">
        <footer className="bg-black border-t border-white/10 text-white py-12 px-6 md:px-12">
          <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <img src="https://storage.googleapis.com/webild/users/user_3N9OwwG71cRvAqhXyp6uHAaymCZ/uploaded-1796744920300-fv5hatsq.png" alt="Frontside Logo" className="h-6 w-auto object-contain" />
              <span className="text-sm text-white/50">Augsburg · München</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <a href="#" className="transition-colors hover:text-white">Impressum</a>
              <a href="#" className="transition-colors hover:text-white">Datenschutz</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
