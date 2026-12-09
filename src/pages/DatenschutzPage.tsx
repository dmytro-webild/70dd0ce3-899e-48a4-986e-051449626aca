import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import MarkerText from "@/components/kit/MarkerText";

export default function DatenschutzPage() {
  return (
    <div className="min-h-svh bg-black text-white flex flex-col justify-between">
      <div className="px-6 pt-12 md:px-12 md:pt-16">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-white/10"
          >
            <ArrowLeft className="size-4" />
            <span>Zurück zur Startseite</span>
          </Link>
        </div>
      </div>

      <main className="px-6 py-12 md:px-12 md:py-20 flex-grow">
        <div className="mx-auto max-w-4xl space-y-12">
          <div className="flex flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.25em] text-white">RECHTLICHES</p>
            <MarkerText as="h1" className="text-white font-(family-name:--font-heading) text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] tracking-tight">
              DATENSCHUTZERKLÄRUNG
            </MarkerText>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm transition-colors duration-500 hover:border-white/20">
              <h2 className="font-(family-name:--font-heading) text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight">1. Verantwortlicher</h2>
              <p className="text-base text-white leading-relaxed">
                Niklas Küpper, Nagahama-Allee 76, 86153 Augsburg, E-Mail:{" "}
                <a href="mailto:kontakt@frontsite.me" className="underline hover:opacity-80 transition-opacity">
                  kontakt@frontsite.me
                </a>
                , Telefon:{" "}
                <a href="tel:+4917670044927" className="underline hover:opacity-80 transition-opacity">
                  +49 176 70044927
                </a>
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm transition-colors duration-500 hover:border-white/20 space-y-6">
              <div>
                <h2 className="font-(family-name:--font-heading) text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight">2. Allgemeine Hinweise zur Datenverarbeitung</h2>
                <p className="text-base text-white leading-relaxed">
                  Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h2 className="font-(family-name:--font-heading) text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight">3. Kontaktaufnahme</h2>
                <p className="text-base text-white leading-relaxed">
                  Bei der Kontaktaufnahme mit uns (z. B. per E-Mail oder Telefon) werden die Angaben des Nutzers zur Bearbeitung der Kontaktanfrage und deren Abwicklung verarbeitet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-black border-t border-white/10 text-white py-12 px-6 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <img src="https://storage.googleapis.com/webild/users/user_3N9OwwG71cRvAqhXyp6uHAaymCZ/uploaded-1796744920300-fv5hatsq.png" alt="Frontsite Logo" className="h-6 w-auto object-contain" />
            <span className="text-sm text-white">Augsburg · München</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-white">
            <Link to="/impressum" className="transition-opacity hover:opacity-80">Impressum</Link>
            <Link to="/datenschutz" className="transition-opacity hover:opacity-80">Datenschutz</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
