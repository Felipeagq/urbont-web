"use client";

/* Portada desde la propuesta de diseno (pasajeros.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";
import { BloqueDescarga } from "../Bloques";

export default function Pasajeros() {
  const { t } = useIdioma();
  useTitulo("Urbont · Pasajeros", "Urbont · Passengers");
  return (
    <main>
      <section className="phead">
        <div className="wrap phead-in">
          <div className="phead-l">
            <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Para Pasajeros", "For Passengers")}</span>
            <h1 className="h1 enter" style={{ fontSize: "clamp(42px, 5.4vw, 80px)", "--d": "270ms" } as React.CSSProperties}>
              <span>{t("Diseñado para", "Designed for")}</span>
              {" "}
              <span className="g">{t("tu comodidad", "your comfort")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("Viajar nunca ha sido tan fácil. Nos enfocamos en ofrecerte la mejor experiencia desde que pides tu viaje hasta que llegas.", "Traveling has never been easier. We focus on delivering the best experience from the moment you request a ride until you arrive.")}</p>
            <div className="cta-row enter" style={{ display: "flex", flexWrap: "wrap", gap: "10px", "--d": "510ms" } as React.CSSProperties}>
              <a className="btn btn-gold" href="/login"><span>{t("Regístrate", "Sign up")}</span></a>
              <a className="btn btn-line" href="#servicios"><span>{t("Elige tu servicio", "Choose your service")}</span></a>
            </div>
          </div>
          <div className="ph" data-rv="clip">
            <img src="/sitio/banco-de-fotos/06_interior-asiento/urbont_interior-asiento_03_pexels-12070993.jpg" alt="" />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="grid g4" data-stagger="">
            <div className="card feat tilt" data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </span>
              <h3 className="h3">{t("Rápido y puntual", "Fast and on time")}</h3>
              <p>{t("Encuentra un conductor en minutos. Nuestro algoritmo te conecta con el vehículo más cercano en tiempo real.", "Find a driver in minutes. Our algorithm connects you with the nearest vehicle in real time.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M20 12l-8 8-9-9V3h8l9 9z" />
                  <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
              </span>
              <h3 className="h3">{t("Precios transparentes", "Transparent pricing")}</h3>
              <p>{t("Conoce la tarifa exacta antes de confirmar tu viaje. Sin cargos ocultos, sin sorpresas al llegar.", "Know the exact fare before confirming your ride. No hidden charges, no surprises on arrival.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <h3 className="h3">{t("Tu seguridad primero", "Your safety first")}</h3>
              <p>{t("Conductores verificados presencialmente, botón de emergencia integrado y seguimiento en vivo para tus seres queridos.", "In-person verified drivers, integrated SOS button and live tracking so your loved ones always know where you are.")}</p>
            </div>
            <div className="card feat tilt" data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <span className="ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="6" width="18" height="13" rx="2" />
                  <path d="M3 10h18M7 15h4" />
                </svg>
              </span>
              <h3 className="h3">{t("Experiencia sin fricción", "Friction-free experience")}</h3>
              <p>{t("Pago digital, recibo automático y calificación bidireccional para garantizar un estándar de servicio excepcional.", "Digital payment, automatic receipt and two-way ratings to guarantee an exceptional service standard.")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec-t" id="servicios" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap">
          <div className="head" data-rv="">
            <div>
              <span className="ey">{t("Elige tu servicio", "Choose your service")}</span>
              <h2 className="h2">
                <span>{t("Una categoría para", "A category for")}</span>
                {" "}
                <span className="g">{t("cada necesidad", "every need")}</span>
              </h2>
            </div>
            <p className="lead">{t("Desde el viaje diario hasta soluciones para tu empresa. Urbont tiene el servicio perfecto para cada momento.", "From daily commutes to enterprise solutions. Urbont has the perfect service for every moment.")}</p>
          </div>
          <div className="grid g3 scroll-x" data-stagger="clip">
            <a className="pcard" href="/login" data-rv="clip" style={{ "--d": "0ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_02_pexels-8425380.jpg" alt="" />
              <span className="tg">{t("Estándar", "Standard")}</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont Go</h3>
                <p>{t("El servicio diario que te lleva a donde necesitas. Rápido, cómodo y al mejor precio.", "The daily service that gets you where you need to go. Fast, comfortable and at the best price.")}</p>
              </span>
            </a>
            <a className="pcard" href="/login" data-rv="clip" style={{ "--d": "90ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/12_vehiculos/urbont_vehicle_sedan-2026_pexels-26691371.jpg" alt="" />
              <span className="tg">{t("Lujo", "Luxury")}</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont Premium</h3>
                <p>{t("Vehículos de alta gama con conductores de élite. Experiencia ejecutiva de principio a fin.", "High-end vehicles with elite drivers. Executive experience from start to finish.")}</p>
              </span>
            </a>
            <a className="pcard" href="/login" data-rv="clip" style={{ "--d": "180ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/12_vehiculos/urbont_vehicle_van15_pexels-36377071.jpg" alt="" />
              <span className="tg">{t("Compartido", "Shared")}</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont Pool</h3>
                <p>{t("Vans de hasta 15 pasajeros. Comparte el viaje con personas en tu misma ruta, ahorra dinero y reduce tu huella de carbono.", "Vans for up to 15 passengers. Share your ride with people on the same route, save money and reduce your carbon footprint.")}</p>
              </span>
            </a>
            <a className="pcard" href="/login" data-rv="clip" style={{ "--d": "270ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/12_vehiculos/urbont_vehicle_suv-2026b_pexels-33525861.jpg" alt="" />
              <span className="tg">{t("Grupos", "Groups")}</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont SUV</h3>
                <p>{t("Vehículos espaciosos para grupos de hasta 6 personas. Perfecto para familias o salidas con amigos.", "Spacious vehicles for groups of up to 6 people. Perfect for families or outings with friends.")}</p>
              </span>
            </a>
            <a className="pcard" href="/empresas#valet" data-rv="clip" style={{ "--d": "0ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/02_valet-hotel/urbont_valet-hotel_03_pexels-20680710.jpg" alt="" />
              <span className="tg">Valet</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont Valet</h3>
                <p>{t("Conviértete en agente Valet Front Desk: trabaja en hoteles, restaurantes o eventos y consigue conductores Urbont para los huéspedes en segundos.", "Become a Valet Front Desk agent: get stationed at hotels, restaurants or events and rapidly dispatch Urbont drivers to guests on the spot.")}</p>
              </span>
            </a>
            <a className="pcard" href="/empresas" data-rv="clip" style={{ "--d": "90ms" } as React.CSSProperties}>
              <img src="/sitio/banco-de-fotos/01_llegada-chofer-puerta/urbont_llegada-chofer-puerta_03_pexels-8425057.jpg" alt="" />
              <span className="tg">{t("Empresas", "Enterprise")}</span>
              <span className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span className="tx">
                <h3>Urbont Business</h3>
                <p>{t("Soluciones de movilidad corporativa con panel de control, facturas centralizadas y reportes detallados.", "Corporate mobility solutions with dashboard, centralized invoices and detailed reports.")}</p>
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="sec sec-t"><div className="wrap"><BloqueDescarga /></div></section>
    </main>
  );
}
