import { FileText, Mail, MessageCircle, Phone, ShieldCheck, Star } from 'lucide-react';
import {
  BILLING_TRANSPARENCY_POINTS,
  BRAND_CONTACT,
  CUSTOMER_REVIEWS,
  TRUST_CREDENTIALS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../config/travelData';

export function TrustSection() {
  return (
    <section id="trust" className="border-b border-[#E4E2DC] bg-[#F3F2EE]/50 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Trust & Billing transparency */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#C85A17]">04. Trust &amp; Transparency</p>
              <h2
                className="font-display font-semibold tracking-tight text-[#171A19]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Built on clear billing, verified drivers, and real human dispatch.
              </h2>
            </div>

            {/* Verified Driver Badges (clean editorial grid, zero pill soup) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {TRUST_CREDENTIALS.map((cred) => (
                <div key={cred.title} className="rounded-xl border border-[#E4E2DC] bg-white p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#171A19]">
                    <ShieldCheck className="h-4 w-4 text-[#C85A17] shrink-0" />
                    <span>{cred.title}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#525855]">{cred.detail}</p>
                </div>
              ))}
            </div>

            {/* Transparent Billing Breakdown */}
            <div className="rounded-xl border border-[#E4E2DC] bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-[#171A19]">
                How your final cab bill is calculated
              </h3>
              <dl className="mt-4 divide-y divide-[#E4E2DC] text-sm">
                {BILLING_TRANSPARENCY_POINTS.map((pt, i) => (
                  <div key={pt.title} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6 first:pt-0 last:pb-0">
                    <dt className="flex items-baseline gap-2.5 sm:w-52 shrink-0 font-medium text-[#171A19]">
                      <span className="font-mono text-xs text-[#6E7370] tabular-nums">0{i + 1}</span>
                      <span>{pt.title}</span>
                    </dt>
                    <dd className="text-xs leading-relaxed text-[#525855]">{pt.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: 24x7 Direct Support & GST Invoice Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-[#E4E2DC] bg-[#171A19] p-6 text-[#FBFBF9] sm:p-7">
              <p className="text-xs font-medium tracking-wide text-[#F0CFA8]">
                Direct Dispatch Desk · All-India &amp; Pilgrimage Inquiries
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Speak directly with our trip coordinator.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D2CC]">
                No automated IVR loops. Message us your pickup city, travel date, and passenger count on WhatsApp or email for an honest confirmed cab quote.
              </p>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <a
                  href={buildWhatsAppUrl(
                    'Namaste TrueNorth Journeys! I want to inquire about All-India / spiritual city cab booking.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg bg-[#C85A17] px-4 py-3 font-medium text-white transition-colors hover:bg-[#A9490F]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {BRAND_CONTACT.phonePlain}
                  </span>
                  <span className="text-xs text-white/90">Instant reply</span>
                </a>
                <a
                  href={`tel:+${BRAND_CONTACT.whatsappDigits}`}
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3 font-medium text-white transition-colors hover:bg-white/10"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#F0CFA8]" />
                    {BRAND_CONTACT.phoneDisplay}
                  </span>
                  <span className="text-xs text-[#D4D2CC]">24×7 Call</span>
                </a>
                <a
                  href={buildMailtoUrl(
                    'All-India / Spiritual Tour Cab Inquiry',
                    'Namaste TrueNorth Journeys,\n\nI would like to request a cab fare quote:\nPickup City:\nDestination / Temple City:\nDate:\nPassengers:\nCab Preference:\n'
                  )}
                  className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-3 font-medium text-white transition-colors hover:bg-white/10"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 text-[#F0CFA8] shrink-0" />
                    <span className="truncate">{BRAND_CONTACT.email}</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#E4E2DC] bg-white p-5">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 text-[#C85A17] shrink-0" />
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#171A19]">
                    GST &amp; Corporate Tax Invoice
                  </h3>
                  <p className="text-xs leading-relaxed text-[#525855]">
                    {BRAND_CONTACT.gstNote} Share your company name and GSTIN during checkout to receive a reimbursement-ready PDF invoice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Attributable Customer Reviews */}
        <div className="mt-14 border-t border-[#E4E2DC] pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-semibold text-[#171A19]">
              What recent travelers say
            </h3>
            <p className="text-xs text-[#6E7370]">
              Verified intercity &amp; family pilgrimage bookings
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4E2DC] bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#C85A17] text-[#C85A17]"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-relaxed text-[#171A19]">
                    “{review.quote}”
                  </blockquote>
                </div>
                <figcaption className="border-t border-[#E4E2DC] pt-3 text-xs">
                  <p className="font-semibold text-[#171A19]">
                    {review.name} · {review.city}
                  </p>
                  <p className="mt-0.5 text-[#6E7370]">
                    {review.route} · {review.date}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
