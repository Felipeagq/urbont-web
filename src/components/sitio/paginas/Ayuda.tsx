"use client";

/* Portada desde la propuesta de diseno (ayuda.html). */

import React from "react";
import { useIdioma, useTitulo } from "../idioma";

export default function Ayuda() {
  const { t } = useIdioma();
  useTitulo("Urbont · Preguntas frecuentes", "Urbont · FAQ");
  return (
    <main>
      <section className="phead sec" style={{ paddingTop: "130px" }}>
        <div className="wrap grid split" style={{ gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 1.2fr)", gap: "clamp(28px, 4vw, 64px)", alignItems: "start" }}>
          <div className="faq-side" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <span className="ey enter" style={{ "--d": "150ms" } as React.CSSProperties}>{t("Preguntas frecuentes", "FAQ")}</span>
            <h1 className="h1 enter" style={{ fontSize: "clamp(40px, 4.6vw, 68px)", "--d": "270ms" } as React.CSSProperties}>
              <span>{t("Todo lo que", "Everything you")}</span>
              {" "}
              <span className="g">{t("necesitas saber", "need to know")}</span>
            </h1>
            <p className="lead enter" style={{ "--d": "390ms" } as React.CSSProperties}>{t("¿Tienes dudas? Aquí respondemos las preguntas más comunes.", "Have questions? We answer the most common ones here.")}</p>
            <div className="card enter" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px", borderRadius: "20px", "--d": "510ms" } as React.CSSProperties}>
              <b>{t("¿No encontraste tu respuesta?", "Didn't find your answer?")}</b>
              <span className="contact-list">
                <a href="mailto:contact@urbont.com">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  contact@urbont.com
                </a>
                <a href="tel:+18666407712">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                  +1 (866) 640-7712
                </a>
                <a href="https://wa.me/15616632691" target="_blank" rel="noopener">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
                  </svg>
                  WhatsApp +1 (561) 663-2691
                </a>
              </span>
              <a className="btn btn-line btn-sm" href="mailto:contact@urbont.com" style={{ alignSelf: "flex-start" }}>
                <span>{t("Centro de ayuda", "Help center")}</span>
              </a>
            </div>
          </div>
          <div className="faq" data-stagger="">
            <details open data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Cómo funciona Urbont?", "How does Urbont work?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Descarga la app, crea tu cuenta en minutos y solicita un viaje. Nuestro algoritmo de IA te conecta con el conductor verificado más cercano en tiempo real. Pagas digitalmente al llegar — sin efectivo, sin complicaciones.", "Download the app, create your account in minutes and request a ride. Our AI algorithm connects you with the nearest verified driver in real time. You pay digitally on arrival — no cash, no hassle.")}</p>
            </details>
            <details data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Cuánto cuesta un viaje?", "How much does a ride cost?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("El precio se calcula automáticamente según la distancia, el tiempo estimado y la demanda en tu zona. Siempre verás la tarifa exacta antes de confirmar. No hay cargos ocultos ni sorpresas al llegar.", "The price is automatically calculated based on distance, estimated time and demand in your area. You always see the exact fare before confirming. No hidden charges or surprises on arrival.")}</p>
            </details>
            <details id="q-conductor" data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Cómo me convierto en conductor?", "How do I become a driver?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Regístrate en /conductor, sube tus documentos (licencia, registro, seguro), pasa nuestra verificación presencial y comienza a ganar. El proceso completo tarda menos de 48 horas.", "Sign up at /driver, upload your documents (license, registration, insurance), pass our in-person verification and start earning. The full process takes less than 48 hours.")}</p>
            </details>
            <details data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Es seguro viajar con Urbont?", "Is it safe to ride with Urbont?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Sí. Todos los conductores pasan verificación presencial de identidad, prueba de manejo y revisión de antecedentes penales. Además, cada viaje incluye seguimiento en tiempo real, botón SOS y compartición de viaje con contactos de confianza.", "Yes. All drivers go through in-person identity verification, driving test and criminal background check. Every ride also includes live tracking, SOS button and trip sharing with trusted contacts.")}</p>
            </details>
            <details data-rv="" style={{ "--d": "0ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿En qué ciudades opera Urbont?", "Which cities does Urbont operate in?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Actualmente operamos en Miami, Florida. Estamos en proceso de expansión a Orlando, Tampa, Fort Lauderdale, Houston y Dallas. ¡Regístrate en nuestra lista de espera para ser el primero en tu ciudad!", "We currently operate in Miami, Florida. We're expanding to Orlando, Tampa, Fort Lauderdale, Houston and Dallas. Sign up for our waitlist to be first in your city!")}</p>
            </details>
            <details data-rv="" style={{ "--d": "90ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Cómo se procesan los pagos?", "How are payments processed?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Todos los pagos son 100% digitales y procesados de forma segura. Aceptamos tarjeta de crédito/débito, Apple Pay y Google Pay. Los conductores reciben sus pagos semanalmente directamente en su cuenta bancaria.", "All payments are 100% digital and processed securely. We accept credit/debit cards, Apple Pay and Google Pay. Drivers receive their payments weekly directly to their bank account.")}</p>
            </details>
            <details data-rv="" style={{ "--d": "180ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Qué es Urbont Valet Front Desk?", "What is Urbont Valet?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Urbont Valet Front Desk es un rol — como el del conductor — en el que el agente trabaja en hoteles, restaurantes o eventos y despacha conductores Urbont para los pasajeros de forma inmediata. El agente valet es el enlace humano entre el huésped que necesita transporte y la red de conductores Urbont.", "Urbont Valet Front Desk is a role — like a driver — where the agent works at hotels, restaurants or events and rapidly dispatches Urbont drivers to passengers on the spot. The valet is the human link between the guest who needs a ride and the Urbont driver network.")}</p>
            </details>
            <details data-rv="" style={{ "--d": "270ms" } as React.CSSProperties}>
              <summary>
                <span>{t("¿Cuál es la comisión de Urbont para conductores?", "What is Urbont's driver commission?")}</span>
                <span className="pm" aria-hidden="true">+</span>
              </summary>
              <p>{t("Urbont cobra únicamente el 15% de comisión — la más baja del mercado. Esto significa que tú te quedas con el 85% de cada viaje. Otras plataformas cobran hasta el 25-30%. Más dinero en tu bolsillo, siempre.", "Urbont charges only 15% commission — the lowest in the market. That means you keep 85% of every ride. Other platforms charge up to 25-30%. More money in your pocket, always.")}</p>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
