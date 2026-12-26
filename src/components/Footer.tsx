import { BRAND_CONTACT, buildMailtoUrl, buildWhatsAppUrl } from '../config/travelData';

export function Footer() {
  return (
    <footer className="no-print bg-[#FBFBF9] py-12 text-sm text-[#525855]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-2 md:col-span-5">
            <p className="font-display text-xl font-semibold text-[#171A19]">
              {BRAND_CONTACT.brandName}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-[#525855]">
              {BRAND_CONTACT.tagline}. Trusted outstation cabs and darshan-paced spiritual city tours across India with honest upfront estimates.
            </p>
          </div>

          <div className="space-y-2 md:col-span-3">
            <p className="text-xs font-semibold text-[#171A19]">Explore</p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="#routes" className="hover:text-[#171A19] hover:underline">
                  City-to-City Routes
                </a>
              </li>
              <li>
                <a href="#spiritual-tours" className="hover:text-[#171A19] hover:underline">
                  Spiritual City Tours
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-[#171A19] hover:underline">
                  Fleet &amp; Per-KM Rates
                </a>
              </li>
              <li>
                <a href="#qr-studio" className="hover:text-[#171A19] hover:underline">
                  Website &amp; WhatsApp QR Code
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2 md:col-span-4">
            <p className="text-xs font-semibold text-[#171A19]">Cab &amp; Tour Inquiries</p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Namaste TrueNorth Journeys! I want to inquire about All-India / spiritual cab fares.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#171A19] hover:text-[#C85A17] hover:underline"
                >
                  WhatsApp: {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl(
                    'Cab Booking Inquiry — TrueNorth Journeys',
                    'Namaste TrueNorth Journeys,\n\nI would like a quote for:\n'
                  )}
                  className="font-medium text-[#171A19] hover:text-[#C85A17] hover:underline"
                >
                  Email: {BRAND_CONTACT.email}
                </a>
              </li>
              <li className="text-[#6E7370]">{BRAND_CONTACT.supportHours}</li>
              <li className="text-[#6E7370]">{BRAND_CONTACT.headOfficeCity}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E4E2DC] pt-6 text-xs text-[#6E7370] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND_CONTACT.brandName}. All rights reserved.</p>
          <p>
            All displayed fares are Sample/Indicative estimates. Tolls, FASTag, parking &amp; state taxes at actuals.
          </p>
        </div>
      </div>
    </footer>
  );
}
