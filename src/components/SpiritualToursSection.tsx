import { ChevronDown, ChevronUp, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { SPIRITUAL_IMAGE_MAP } from '../config/imageAssets';
import {
  CAB_CATEGORIES,
  CabCategoryId,
  SPIRITUAL_PACKAGES,
  SpiritualPackage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatINR,
} from '../config/travelData';

interface SpiritualToursSectionProps {
  selectedCabId: CabCategoryId;
  onChangeCabId: (cabId: CabCategoryId) => void;
  onBookPackage: (
    pkg: SpiritualPackage,
    duration: 'half-day' | 'full-day',
    cabId: CabCategoryId
  ) => void;
}

function ArchMotifCard({ city, subtitle }: { city: string; subtitle: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B241D] via-[#3A2E23] to-[#513B26] px-6 text-center text-[#FBFBF9]">
      <svg
        aria-hidden="true"
        viewBox="0 0 280 200"
        className="absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <path
          d="M50 200V95C50 55 100 35 140 15C180 35 230 55 230 95V200"
          stroke="#F3D9BC"
          strokeWidth="1.2"
        />
        <path
          d="M74 200V105C74 72 110 56 140 40C170 56 206 72 206 105V200"
          stroke="#F3D9BC"
          strokeWidth="0.9"
        />
        <circle cx="140" cy="100" r="34" stroke="#F3D9BC" strokeWidth="0.8" />
        <line x1="20" y1="168" x2="260" y2="168" stroke="#F3D9BC" strokeWidth="0.8" />
      </svg>
      <p className="relative text-xs font-medium tracking-wide text-[#F0CFA8]">
        {subtitle}
      </p>
      <p className="relative mt-1.5 font-display text-2xl font-semibold text-white">
        {city}
      </p>
    </div>
  );
}

export function SpiritualToursSection({
  selectedCabId,
  onChangeCabId,
  onBookPackage,
}: SpiritualToursSectionProps) {
  const [durationMode, setDurationMode] = useState<'half-day' | 'full-day'>('full-day');
  const [expandedId, setExpandedId] = useState<string | null>('varanasi');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedCab =
    CAB_CATEGORIES.find((c) => c.id === selectedCabId) ?? CAB_CATEGORIES[1];

  return (
    <section
      id="spiritual-tours"
      className="border-b border-[#E4E2DC] bg-[#F3F2EE]/60 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-[#C85A17]">02. Sacred City Packages</p>
            <h2
              className="font-display font-semibold tracking-tight text-[#171A19]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Darshan-friendly cab tours built around real temple timings.
            </h2>
            <p className="text-sm leading-relaxed text-[#525855] sm:text-base">
              Patient drivers who understand morning Mangala Aarti, afternoon temple breaks, barricade drop points, and senior-citizen pace across India’s six most visited pilgrimage cities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="inline-flex rounded-lg bg-white p-1 border border-[#E4E2DC]">
              <button
                type="button"
                onClick={() => setDurationMode('half-day')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  durationMode === 'half-day'
                    ? 'bg-[#C85A17] text-white'
                    : 'text-[#525855] hover:text-[#171A19]'
                }`}
              >
                Half-Day Darshan
              </button>
              <button
                type="button"
                onClick={() => setDurationMode('full-day')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  durationMode === 'full-day'
                    ? 'bg-[#C85A17] text-white'
                    : 'text-[#525855] hover:text-[#171A19]'
                }`}
              >
                Full-Day Darshan
              </button>
            </div>

            <select
              aria-label="Select cab category for spiritual packages"
              value={selectedCabId}
              onChange={(e) => onChangeCabId(e.target.value as CabCategoryId)}
              className="h-9 rounded-lg border border-[#E4E2DC] bg-white px-3 text-xs font-medium text-[#171A19] focus:border-[#C85A17] focus:outline-none cursor-pointer"
            >
              {CAB_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.seats.replace(' Passengers', ' pax')})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 6 Spiritual City Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPIRITUAL_PACKAGES.map((pkg) => {
            const imgSrc = pkg.imageKey ? SPIRITUAL_IMAGE_MAP[pkg.imageKey] : undefined;
            const showPhoto = imgSrc && !failedImages[pkg.id];
            const isExpanded = expandedId === pkg.id;
            const fare =
              durationMode === 'half-day'
                ? pkg.halfDayFares[selectedCabId]
                : pkg.fullDayFares[selectedCabId];
            const hoursLabel =
              durationMode === 'half-day' ? pkg.halfDayHours : pkg.fullDayHours;
            const kmLimit =
              durationMode === 'half-day' ? pkg.halfDayKmLimit : pkg.fullDayKmLimit;

            const waMsg = `Namaste TrueNorth Journeys! Inquiry for ${pkg.city} Spiritual Tour (${durationMode === 'half-day' ? 'Half-Day' : 'Full-Day'} ${hoursLabel}/${kmLimit}km).\nCab: ${selectedCab.name}\nShown Sample/Indicative Fare: ${formatINR(fare)}\nPlease confirm availability & exact darshan pickup plan.`;

            return (
              <article
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-white"
              >
                {/* Visual header */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#2B241D]">
                  {showPhoto ? (
                    <img
                      src={imgSrc}
                      alt={`${pkg.city} — ${pkg.title}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ArchMotifCard
                      city={pkg.city}
                      subtitle={pkg.motifSubtitle ?? pkg.state}
                    />
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#6E7370]">
                      {pkg.state} · {hoursLabel} / {kmLimit} km · Sample Fare
                    </p>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#171A19]">
                        {pkg.city}
                      </h3>
                      <p className="text-sm font-medium text-[#525855]">{pkg.title}</p>
                    </div>
                    <p className="text-xs leading-relaxed text-[#525855]">
                      {pkg.summary}
                    </p>

                    {/* Darshan timing highlight (clean surface, no left accent bar) */}
                    <div className="rounded-lg bg-[#FBF1EA] p-3 text-xs leading-relaxed text-[#3D2514]">
                      <span className="font-semibold text-[#A9490F]">Darshan timing note: </span>
                      {pkg.darshanTimingNote}
                    </div>

                    {/* Expandable inclusions/exclusions */}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : pkg.id)}
                      className="flex w-full items-center justify-between border-t border-[#E4E2DC] pt-3 text-xs font-medium text-[#171A19] hover:text-[#C85A17] cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide inclusions & exclusions' : 'View inclusions & exclusions'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="space-y-3 pt-1 text-xs text-[#525855]">
                        <div>
                          <p className="font-semibold text-[#171A19]">Included</p>
                          <ul className="mt-1 space-y-1 list-disc pl-4">
                            {pkg.inclusions.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-[#171A19]">Excluded (Actuals)</p>
                          <ul className="mt-1 space-y-1 list-disc pl-4">
                            {pkg.exclusions.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-[#171A19]">Pickup Points</p>
                          <p className="mt-1 text-[#6E7370]">
                            {pkg.pickupPoints.join(' · ')}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Price & CTAs */}
                  <div className="mt-5 space-y-3 border-t border-[#E4E2DC] pt-4">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-[#6E7370]">
                          {durationMode === 'half-day' ? 'Half-Day' : 'Full-Day'} · {selectedCab.name}
                        </p>
                        <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">
                          {formatINR(fare)}
                        </p>
                      </div>
                      <span className="text-[11px] text-[#6E7370] text-right tabular-nums">
                        Half {formatINR(pkg.halfDayFares[selectedCabId])} / Full{' '}
                        {formatINR(pkg.fullDayFares[selectedCabId])}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onBookPackage(pkg, durationMode, selectedCabId)}
                        className="flex-1 rounded-md bg-[#C85A17] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A9490F] whitespace-nowrap cursor-pointer"
                      >
                        Book Tour Cab
                      </button>
                      <a
                        href={buildWhatsAppUrl(waMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp inquiry for ${pkg.city} tour`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E2DC] bg-white text-[#243832] transition-colors hover:bg-[#F3F2EE]"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      <a
                        href={buildMailtoUrl(
                          `Spiritual Tour Inquiry: ${pkg.city} (${selectedCab.name})`,
                          waMsg
                        )}
                        aria-label={`Email inquiry for ${pkg.city} tour`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E2DC] bg-white text-[#525855] transition-colors hover:bg-[#F3F2EE]"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
