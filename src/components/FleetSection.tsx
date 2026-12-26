import {
  CAB_CATEGORIES,
  CabCategoryId,
  buildWhatsAppUrl,
  formatINR,
} from '../config/travelData';

interface FleetSectionProps {
  selectedCabId: CabCategoryId;
  onSelectCab: (cabId: CabCategoryId) => void;
}

export function FleetSection({ selectedCabId, onSelectCab }: FleetSectionProps) {
  return (
    <section id="fleet" className="border-b border-[#E4E2DC] bg-[#FBFBF9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-medium text-[#C85A17]">03. Our Fleet &amp; Published Rates</p>
          <h2
            className="font-display font-semibold tracking-tight text-[#171A19]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            Four well-maintained AC cab categories for every group size.
          </h2>
          <p className="text-sm leading-relaxed text-[#525855] sm:text-base">
            Selecting a category updates estimates across the quick calculator, intercity routes table, and spiritual city packages above.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAB_CATEGORIES.map((cab, idx) => {
            const active = cab.id === selectedCabId;
            return (
              <div
                key={cab.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  active
                    ? 'border-[#C85A17] bg-[#FBF1EA]'
                    : 'border-[#E4E2DC] bg-white hover:border-[#C85A17]/50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2 text-xs text-[#6E7370]">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span>{cab.seats}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#171A19]">
                      {cab.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#525855]">{cab.models}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#525855]">{cab.description}</p>

                  <dl className="space-y-1.5 border-t border-[#E4E2DC] pt-3 text-xs tabular-nums">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6E7370]">One-Way Rate</dt>
                      <dd className="font-mono font-semibold text-[#171A19]">₹{cab.perKmOneWay}/km</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6E7370]">Round-Trip Rate</dt>
                      <dd className="font-mono font-semibold text-[#171A19]">₹{cab.perKmRoundTrip}/km</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6E7370]">Driver Allowance</dt>
                      <dd className="font-mono text-[#171A19]">{formatINR(cab.driverAllowancePerDay)}/day</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6E7370]">Luggage Capacity</dt>
                      <dd className="text-[#171A19]">{cab.luggage}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCab(cab.id)}
                    className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#171A19] text-white'
                        : 'bg-[#C85A17] text-white hover:bg-[#A9490F]'
                    }`}
                  >
                    {active ? 'Selected' : 'Use Rates'}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste TrueNorth Journeys! I want to inquire about hiring a ${cab.name} (${cab.models}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#E4E2DC] bg-white px-2.5 py-2 text-xs font-medium text-[#171A19] hover:bg-[#F3F2EE] whitespace-nowrap"
                  >
                    Ask
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
