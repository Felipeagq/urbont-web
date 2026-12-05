import type { Metadata } from "next";
import React from "react";
import { ArrowLeft, Mail, Trash2 } from "lucide-react";

/*
 * URL publica de eliminacion de cuenta (la piden Google Play y App Store).
 * El texto describe lo que hace urbont-api (services/accountDeletion y
 * accountDeletionSchedule): si ese comportamiento cambia, actualizar aqui.
 */

const CORREO = "contact@urbont.com";

const MAILTO = `mailto:${CORREO}?subject=${encodeURIComponent("Delete my account")}&body=${encodeURIComponent(
  [
    "Please delete my URBONT account.",
    "",
    "Full name:",
    "Phone number on the account:",
    "Account type (rider, driver or Valet Front Desk):",
    "Standard or permanent deletion:",
  ].join("\n"),
)}`;

export const metadata: Metadata = {
  title: "Delete your account | Urbont",
  description:
    "How to delete your URBONT account and associated data: in the app or by email, what is removed and what is kept.",
  alternates: { canonical: "https://urbont.com/delete-account" },
};

const SECTIONS: Array<{ title: string; intro?: string; content: string[] }> = [
  {
    title: "1. Delete Your Account in the App",
    content: [
      "**Riders:** open your profile, tap **Settings**, then **Delete account**, and confirm.",
      "**Drivers:** open **Profile**, tap **Personal info**, scroll to the bottom, tap **Delete Account**, and confirm.",
      "**Valet Front Desk:** open your profile, scroll to the bottom, tap **Delete account**, and confirm.",
      "If you have a ride in progress or scheduled, finish or cancel it first.",
    ],
  },
  {
    title: "2. Request Deletion Without the App",
    intro: "You do not need to have the app installed. Send us a request by email:",
    content: [
      `Write to **${CORREO}** with the subject **Delete my account**, from the email address on your account.`,
      "Include your full name, the phone number on the account, and your account type (rider, driver or Valet Front Desk).",
      "We may ask you to confirm that the account is yours. Never send us passwords, verification codes or card numbers.",
      "Once the account is deleted, we send you a confirmation by email.",
    ],
  },
  {
    title: "3. What Happens After You Confirm in the App",
    content: [
      "**30-day waiting period:** your account is scheduled for deletion 30 days after you confirm, and you are signed out.",
      "**Changed your mind?** Sign in before the deletion date and cancel. Your account continues as it was, including any approval.",
      "**Drivers:** you go offline and do not receive ride requests while the deletion is pending.",
    ],
  },
  {
    title: "4. Data That Is Deleted",
    intro: "On the deletion date, the standard deletion removes:",
    content: [
      "Your name, email address, phone number, profile photo link and business name from your profile.",
      "Your access to the account, including linked Apple and Google sign-in.",
      "Your name on past rides, which is replaced with “Deleted User”.",
      "Valet Front Desk applications associated with your email address (valet accounts).",
    ],
  },
  {
    title: "5. Data That Is Kept",
    content: [
      "**Ride and payment records** (such as pick-up and drop-off locations, dates, fares and payments), without your name or phone number. Trip history is retained for up to 7 years for legal and tax compliance.",
      "**Records held by our payment processors**, which they keep under their own legal obligations.",
      "**Other account data**, such as saved places, notifications, uploaded photos and, for drivers, submitted documents, can remain after a standard deletion. To erase it, request permanent deletion (see below).",
    ],
  },
  {
    title: "6. Permanent Deletion",
    intro: `To have your account erased completely, write to ${CORREO} and ask for permanent deletion. It removes:`,
    content: [
      "The account itself and your profile.",
      "Saved places and notifications.",
      "Uploaded profile and vehicle photos and, for drivers, submitted documents.",
      "Ride records are still kept for accounting and legal reasons, no longer linked to you.",
    ],
  },
];

function conNegritas(texto: string) {
  return texto.split(/\*\*(.*?)\*\*/g).map((parte, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-800">{parte}</strong> : parte,
  );
}

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/urbont-logo.png" alt="Urbont" className="h-8 w-8 object-contain rounded-lg" />
            <span className="text-lg font-extrabold tracking-tight text-gray-900">Urbont</span>
          </a>
          <a href="/" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            <ArrowLeft size={16} />
            Back to home
          </a>
        </div>
      </header>

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-5">
              <Trash2 size={14} />
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Delete Your Account
            </h1>
            <p className="text-gray-500 text-base">
              Last updated: <strong>December 5, 2026</strong>
            </p>
            <p className="text-gray-600 mt-4 leading-relaxed">
              This page explains how to delete your account in the <strong>URBONT</strong> app, by Urbont
              Technologies Inc. It applies to riders, drivers and Valet Front Desk users, and describes which
              data is deleted and which is kept.
            </p>
            <a href={MAILTO} className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity">
              <Mail size={16} />
              Request deletion by email
            </a>
          </div>

          <div className="space-y-10">
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
                  {section.title}
                </h2>
                {section.intro && <p className="text-gray-600 leading-relaxed text-sm mb-3">{section.intro}</p>}
                <ul className="space-y-3 list-disc pl-5 marker:text-gray-300">
                  {section.content.map((item) => (
                    <li key={item} className="text-gray-600 leading-relaxed text-sm">{conNegritas(item)}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-16 p-6 bg-primary/5 rounded-2xl border border-primary/20">
            <p className="text-sm text-gray-600 leading-relaxed">
              Questions about your data? Write to{" "}
              <a href={`mailto:${CORREO}`} className="text-primary font-semibold hover:underline">{CORREO}</a>{" "}
              or call <a href="tel:+18666407712" className="text-primary font-semibold hover:underline">+1 (866) 640-7712</a>.
              See also our{" "}
              <a href="/privacy" className="text-primary font-semibold hover:underline">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-100 py-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Urbont Technologies Inc. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 whitespace-nowrap">
            <a href="/privacy" className="hover:text-gray-600 font-medium transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-gray-600 font-medium transition-colors">Terms of Service</a>
            <a href="/delete-account" className="text-primary font-semibold">Delete Account</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
