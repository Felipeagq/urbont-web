import CookieConsent from "@/components/cookie-consent";
import Marco from "@/components/sitio/Marco";
import "@/components/sitio/sitio.css";

/* Antes de pintar: tema guardado y marca de que hay JavaScript (para las animaciones). */
const ARRANQUE = "(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('urbont-theme')==='dark')d.setAttribute('data-theme','dark')}catch(e){}})()";

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" precedence="default" />
      <script dangerouslySetInnerHTML={{ __html: ARRANQUE }} />
      <Marco>{children}</Marco>
      <CookieConsent />
    </>
  );
}
