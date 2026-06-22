"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GooglePlayBadge } from "./google-play-badge";

type BillingCycle = "monthly" | "yearly";

export function PricingOffer({ locale = "sr" }: { locale?: "sr" | "en" }) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("yearly");
  const reduceMotion = useReducedMotion();
  const isYearly = billingCycle === "yearly";
  const isEnglish = locale === "en";
  const pricingFeatures = isEnglish
    ? {
        monthly: [
          "Unlimited jobs and clients after the first 3",
          "Flexible — cancel anytime through Google Play",
        ],
        yearly: [
          "Unlimited jobs and clients for the entire year",
          "The best value for an established business",
        ],
      }
    : {
        monthly: [
          "Neograničen broj poslova i klijenata nakon prva 3",
          "Fleksibilnost - otkažite bilo kada kroz Google Play",
        ],
        yearly: [
          "Neograničen broj poslova i klijenata tokom cele godine",
          "Najisplativija opcija za stabilan biznis",
        ],
      };

  return (
    <div className="w-full max-w-[520px] lg:ml-auto">
      <div
        aria-label={isEnglish ? "Choose billing period" : "Izaberite period plaćanja"}
        className="inline-flex rounded-full border border-white/15 p-1 text-sm text-[#7E7E86]"
        role="group"
      >
        <button
          type="button"
          aria-pressed={!isYearly}
          onClick={() => setBillingCycle("monthly")}
          className={`relative min-h-9 rounded-full px-4 transition duration-200 ${
            !isYearly ? "text-[#1B1D26]" : "text-[#7E7E86] hover:text-[#F5F5F7]"
          }`}
        >
          {!isYearly ? (
            <motion.span
              layoutId="billing-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 34 }
              }
            />
          ) : null}
          <span className="relative z-10">{isEnglish ? "Monthly" : "Mesečno"}</span>
        </button>
        <button
          type="button"
          aria-pressed={isYearly}
          onClick={() => setBillingCycle("yearly")}
          className={`relative min-h-9 rounded-full px-4 transition duration-200 ${
            isYearly ? "text-[#1B1D26]" : "text-[#7E7E86] hover:text-[#F5F5F7]"
          }`}
        >
          {isYearly ? (
            <motion.span
              layoutId="billing-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 34 }
              }
            />
          ) : null}
          <span className="relative z-10">{isEnglish ? "Yearly" : "Godišnje"}</span>
        </button>
      </div>

      <motion.div layout className="mt-9 flex items-end gap-3">
        <p className="text-6xl font-light leading-none tracking-tight text-[#F5F5F7] sm:text-7xl">
          {isYearly ? "70€" : "10€"}
        </p>
        <p className="pb-2 text-base text-[#7E7E86]">
          / {isYearly ? (isEnglish ? "year" : "godišnje") : (isEnglish ? "month" : "mesečno")}
        </p>
      </motion.div>
      {isYearly ? (
        <p className="mt-4 text-sm leading-6 text-[#7E7E86]">
          {isEnglish ? "Save €50 compared with monthly billing." : "Ušteda 50€ u odnosu na mesečni nivo."}
        </p>
      ) : null}

      <motion.ul layout className="mt-10 space-y-5">
        {pricingFeatures[billingCycle].map((feature) => (
          <motion.li
            layout
            key={feature}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="pricing-check-item flex items-start gap-4 text-base leading-7 text-[#F5F5F7]"
          >
            <span
              aria-hidden="true"
              className="pricing-check-circle mt-1 size-5 shrink-0 rounded-full border border-[#7E7E86]"
            />
            <span>{feature}</span>
          </motion.li>
        ))}
      </motion.ul>

      <GooglePlayBadge
        locale={locale}
        ariaLabel={isEnglish ? "Get eTefter on Google Play" : "Preuzmite eTefter na Google Play prodavnici"}
        className="mt-8"
      />
      <p className="mt-4 text-xs leading-6 text-[#7E7E86]">
        {isEnglish
          ? "Your first 3 jobs and 3 clients are free. No card required."
          : "Prva 3 posla i 3 klijenta su besplatni. Bez unosa kartice."}
      </p>
    </div>
  );
}
