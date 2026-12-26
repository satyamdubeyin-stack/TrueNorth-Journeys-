import { MessageCircle, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ROUTE_AGRA_IMAGE_PATH } from '../config/imageAssets';
import {
  BRAND_CONTACT,
  CAB_CATEGORIES,
  CITY_ROUTES,
  CabCategoryId,
  CityRoute,
  RouteRegion,
  buildWhatsAppUrl,
  formatINR,
} from '../config/travelData';

interface PopularRoutesSectionProps {
  selectedCabId: CabCategoryId;
  onChangeCabId: (cabId: CabCategoryId) => void;
  onSelectRoute: (route: CityRoute, cabId: CabCategoryId) => void;
}

const REGION_FILTERS: Array<'All' | RouteRegion> = ['All', 'North', 'West', 'South'];

export function PopularRoutesSection({
  selectedCabId,
  onChangeCabId,
  onSelectRoute,
}: PopularRoutesSectionProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | RouteRegion>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [agraImgError, setAgraImgError] = useState(false);

  const selectedCab =
    CAB_CATEGORIES.find((c) => c.id === selectedCabId) ?? CAB_CATEGORIES[1];

  const featuredRoutes = useMemo(() => CITY_ROUTES.filter((r) => r.isFeatured), []);

  const filteredRoutes = useMemo(() => {
    return CITY_ROUTES.filter((route) => {
      const matchesRegion = regionFilter === 'All' || route.region === regionFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        route.from.toLowerCase().includes(q) ||
        route.to.toLowerCase().includes(q) ||
        route.highwayName.toLowerCase().includes(q) ||
        route.bestFor.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, searchQuery]);

  const delhiAgraRoute = featuredRoutes.find((r) => r.id === 'delhi-agra') ?? featuredRoutes[0];
  const otherFeatured = featuredRoutes.filter((r) => r.id !== delhiAgraRoute?.id);

  return (
    <section id="routes" className="border-b border-[#E4E2DC] bg-[#FBFBF9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-[#C85A17]">01. City-to-City Routes</p>
            <h2
              className="font-display font-semibold tracking-tight text-[#171A19]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              All-inclusive one-way cab fares across India.
            </h2>
            <p className="text-sm leading-relaxed text-[#525855] sm:text-base">
              All listed one-way route fares are <strong className="font-semibold text-[#171A19]">inclusive of toll, parking, and driver allowance</strong>. Zero hidden extras at drop-off.
            </p>
          </div>

          {/* Cab switcher synced across routes */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F3F2EE] p-1 self-start md:self-auto">
            {CAB_CATEGORIES.map((cab) => (
              <button
                key={cab.id}
                type="button"
                onClick={() => onChangeCabId(cab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cab.id === selectedCabId
                    ? 'bg-white text-[#171A19] shadow-xs'
                    : 'text-[#525855] hover:text-[#171A19]'
                }`}
              >
                {cab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Featured Route Bento */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Spotlight card: Delhi–Agra */}
          {delhiAgraRoute && (
            <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-white lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
                {!agraImgError ? (
                  <img
                    src={ROUTE_AGRA_IMAGE_PATH}
                    alt="Sunrise view of the Taj Mahal courtyard in Agra"
                    referrerPolicy="no-referrer"
                    onError={() => setAgraImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EFE7DC] p-6 text-center">
                    <span className="font-display text-2xl text-[#171A19]">Delhi – Agra</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-2">
                  <p className="text-xs text-[#6E7370]">
                    {delhiAgraRoute.distanceKm} km · {delhiAgraRoute.durationLabel} · Incl. toll &amp; parking
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#171A19]">
                    {delhiAgraRoute.from} to {delhiAgraRoute.to}
                  </h3>
                  <p className="text-sm text-[#525855]">
                    {delhiAgraRoute.bestFor} via {delhiAgraRoute.highwayName}.{' '}
                    <span className="font-medium text-[#171A19]">
                      Sedan {formatINR(delhiAgraRoute.sampleFares.sedan)} · SUV {formatINR(delhiAgraRoute.sampleFares.suv)}
                    </span>{' '}
                    all-inclusive.
                  </p>
                </div>
                <div className="flex items-end justify-between gap-4 border-t border-[#E4E2DC] pt-4">
                  <div>
                    <p className="text-xs text-[#6E7370]">{selectedCab.name} · All-Inclusive</p>
                    <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">
                      {formatINR(delhiAgraRoute.sampleFares[selectedCabId])}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoute(delhiAgraRoute, selectedCabId)}
                    className="rounded-md bg-[#C85A17] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A9490F] whitespace-nowrap cursor-pointer"
                  >
                    Reserve Cab
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Other featured routes grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {otherFeatured.slice(0, 4).map((route) => {
              const fare = route.sampleFares[selectedCabId];
              return (
                <article
                  key={route.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4E2DC] bg-white p-5 transition-colors hover:border-[#C85A17]/50"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#6E7370]">
                      {route.distanceKm} km · {route.durationLabel} · {route.region}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#171A19]">
                      {route.from} to {route.to}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#525855]">
                      Incl. toll &amp; parking · Sedan {formatINR(route.sampleFares.sedan)} / SUV {formatINR(route.sampleFares.suv)}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-3 border-t border-[#E4E2DC] pt-3">
                    <div>
                      <p className="text-[11px] text-[#6E7370]">All-Inclusive ({selectedCab.name})</p>
                      <p className="font-mono text-xl font-semibold text-[#171A19] tabular-nums">
                        {formatINR(fare)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectRoute(route, selectedCabId)}
                      className="rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 py-1.5 text-xs font-medium text-[#171A19] transition-colors hover:border-[#C85A17] hover:bg-[#FBF1EA] whitespace-nowrap cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Filterable Fare Table */}
        <div className="mt-12 rounded-xl border border-[#E4E2DC] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#E4E2DC] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {REGION_FILTERS.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    regionFilter === region
                      ? 'bg-[#171A19] text-white'
                      : 'bg-[#F3F2EE] text-[#525855] hover:text-[#171A19]'
                  }`}
                >
                  {region === 'All' ? 'All Regions' : region}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7370]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or highway..."
                aria-label="Search routes"
                className="h-9 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] pl-9 pr-3 text-xs text-[#171A19] placeholder:text-[#6E7370] focus:border-[#C85A17] focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E4E2DC] bg-[#F3F2EE]/60 text-xs font-medium text-[#525855]">
                  <th className="px-5 py-3">Route &amp; Highway</th>
                  <th className="px-4 py-3 text-right">Distance</th>
                  <th className="px-4 py-3">Est. Time</th>
                  <th className="px-4 py-3 text-right">Sedan (All-Incl.)</th>
                  <th className="px-4 py-3 text-right">SUV (All-Incl.)</th>
                  <th className="px-4 py-3">Toll / Parking</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E2DC] text-sm">
                {filteredRoutes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#525855]">
                      No preset routes matched “{searchQuery}”. We operate All-India — message us on{' '}
                      <a
                        href={buildWhatsAppUrl(
                          `Namaste TrueNorth Journeys! I need a custom cab fare for "${searchQuery}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#C85A17] underline"
                      >
                        WhatsApp ({BRAND_CONTACT.phoneDisplay})
                      </a>{' '}
                      for an exact quote.
                    </td>
                  </tr>
                ) : (
                  filteredRoutes.map((route) => {
                    const waText = `Namaste TrueNorth Journeys! Quote please for ${route.from} to ${route.to} (${selectedCab.name}, all-inclusive fare shown: ${formatINR(route.sampleFares[selectedCabId])} including toll & parking).`;
                    return (
                      <tr key={route.id} className="transition-colors hover:bg-[#FBFBF9]">
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#171A19]">
                            {route.from} – {route.to}
                          </div>
                          <div className="text-xs text-[#6E7370]">
                            {route.highwayName} · {route.region}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-xs text-[#525855] tabular-nums">
                          {route.distanceKm} km
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#525855] whitespace-nowrap">
                          {route.durationLabel}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-[#171A19] tabular-nums">
                          {formatINR(route.sampleFares.sedan)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-[#171A19] tabular-nums">
                          {formatINR(route.sampleFares.suv)}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#243832] whitespace-nowrap">
                          {route.allInclusive ? 'Included' : `~${formatINR(route.estimatedTollOneWay)}`}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <a
                              href={buildWhatsAppUrl(waText)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Inquire on WhatsApp for ${route.from} to ${route.to}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E2DC] text-[#243832] transition-colors hover:bg-[#F3F2EE]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                            <button
                              type="button"
                              onClick={() => onSelectRoute(route, selectedCabId)}
                              className="rounded-md bg-[#C85A17] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#A9490F] cursor-pointer"
                            >
                              Book
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2 border-t border-[#E4E2DC] bg-[#F3F2EE]/40 px-5 py-3 text-xs text-[#6E7370] sm:flex-row sm:items-center sm:justify-between">
            <span>
              All 6 one-way fares above include toll, parking, and driver allowance. Custom routes &amp; multi-day round-trips available All-India.
            </span>
            <a
              href={buildWhatsAppUrl(
                `Namaste TrueNorth Journeys! I want to inquire about an All-India cab route not listed in your table.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C85A17] hover:underline whitespace-nowrap shrink-0"
            >
              Ask custom All-India route →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
