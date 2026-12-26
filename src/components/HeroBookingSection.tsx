import { ArrowLeftRight, Car, Check, Loader2, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { HERO_IMAGE_PATH } from '../config/imageAssets';
import {
  BRAND_CONTACT,
  CAB_CATEGORIES,
  CabCategoryId,
  POPULAR_CITIES,
  TripType,
  buildMailtoUrl,
  buildWhatsAppUrl,
  estimateTripFare,
  formatINR,
} from '../config/travelData';

export interface QuickBookingPayload {
  tripLabel: string;
  pickupCity: string;
  dropCity: string;
  travelDate: string;
  tripType: TripType;
  days: number;
  cabId: CabCategoryId;
  estimatedTotal: number;
  baseFare: number;
  driverAllowance: number;
  estimatedToll: number;
  advanceAmount: number;
  distanceKm: number;
  note: string;
}

interface HeroBookingSectionProps {
  selectedCabId: CabCategoryId;
  onChangeCabId: (cabId: CabCategoryId) => void;
  onProceedCheckout: (payload: QuickBookingPayload) => void;
  savedCount: number;
  onOpenBookings: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().split('T')[0];
}

export function HeroBookingSection({
  selectedCabId,
  onChangeCabId,
  onProceedCheckout,
  savedCount,
  onOpenBookings,
}: HeroBookingSectionProps) {
  const [tripType, setTripType] = useState<TripType>('one-way');
  const [pickupCity, setPickupCity] = useState('Delhi');
  const [dropCity, setDropCity] = useState('Agra');
  const [travelDate, setTravelDate] = useState(getTodayIso());
  const [days, setDays] = useState(2);
  const [formError, setFormError] = useState('');
  const [imageError, setImageError] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Instant callback mini-form state
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackLoading, setCallbackLoading] = useState(false);
  const [callbackError, setCallbackError] = useState('');
  const [callbackDone, setCallbackDone] = useState(false);

  const estimate = useMemo(
    () =>
      estimateTripFare({
        from: pickupCity || 'Delhi',
        to: dropCity || 'Agra',
        cabId: selectedCabId,
        tripType,
        days,
      }),
    [pickupCity, dropCity, selectedCabId, tripType, days]
  );

  const selectedCab =
    CAB_CATEGORIES.find((c) => c.id === selectedCabId) ?? CAB_CATEGORIES[1];

  const handleSwapCities = () => {
    setPickupCity(dropCity);
    setDropCity(pickupCity);
  };

  const validateBooking = (): boolean => {
    if (!pickupCity.trim()) {
      setFormError('Please enter a pickup city.');
      return false;
    }
    if (!dropCity.trim()) {
      setFormError('Please enter a destination city.');
      return false;
    }
    if (pickupCity.trim().toLowerCase() === dropCity.trim().toLowerCase()) {
      setFormError('Pickup and drop cities should be different for intercity rides.');
      return false;
    }
    if (!travelDate) {
      setFormError('Please select a travel date.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleSubmitBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateBooking()) return;

    setIsCalculating(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    setIsCalculating(false);

    onProceedCheckout({
      tripLabel: `${pickupCity.trim()} to ${dropCity.trim()} (${tripType === 'one-way' ? 'One-Way' : `Round-Trip · ${days} day${days > 1 ? 's' : ''}`})`,
      pickupCity: pickupCity.trim(),
      dropCity: dropCity.trim(),
      travelDate,
      tripType,
      days: tripType === 'round-trip' ? days : 1,
      cabId: selectedCabId,
      estimatedTotal: estimate.totalEstimated,
      baseFare: estimate.baseFare,
      driverAllowance: estimate.driverAllowance,
      estimatedToll: estimate.estimatedToll,
      advanceAmount: estimate.advanceAmount,
      distanceKm: estimate.distanceKm,
      note: estimate.note,
    });
  };

  const inquiryMessage = `Namaste TrueNorth Journeys! I want a cab fare quote:\n• Route: ${pickupCity || 'TBD'} to ${dropCity || 'TBD'}\n• Trip Type: ${tripType === 'one-way' ? 'One-Way' : `Round-Trip (${days} days)`}\n• Date: ${travelDate || 'Flexible'}\n• Cab: ${selectedCab.name} (${selectedCab.models})\n• Shown Sample/Indicative Estimate: ${formatINR(estimate.totalEstimated)}`;

  const handleCallbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!callbackName.trim()) {
      setCallbackError('Please enter your name.');
      return;
    }
    const cleanPhone = callbackPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setCallbackError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setCallbackError('');
    setCallbackLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setCallbackLoading(false);
    setCallbackDone(true);
  };

  return (
    <section id="top" className="border-b border-[#E4E2DC] bg-[#FBFBF9]">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
        {/* Main 2-column balanced hero split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Headline + editorial hero photograph */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#C85A17]">
                All-India Outstation Cabs &amp; Spiritual Tours · Dispatch 24x7
              </p>
              <h1
                className="font-display text-[#171A19] font-semibold tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Honest cab journeys across India and its sacred cities.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#525855]">
                Verified drivers, clear per-km fares with zero hidden commissions, and darshan-friendly schedules for Varanasi, Ayodhya, Mathura–Vrindavan, Haridwar–Rishikesh, Tirupati, and Amritsar.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-[#525855]">
                <a
                  href={`tel:+${BRAND_CONTACT.whatsappDigits}`}
                  className="font-medium text-[#171A19] underline decoration-[#E4E2DC] underline-offset-4 hover:decoration-[#C85A17]"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="font-medium text-[#171A19] underline decoration-[#E4E2DC] underline-offset-4 hover:decoration-[#C85A17]"
                >
                  {BRAND_CONTACT.email}
                </a>
                {savedCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={onOpenBookings}
                      className="font-medium text-[#C85A17] hover:underline cursor-pointer"
                    >
                      My Bookings ({savedCount})
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Editorial photo container */}
            <div className="relative overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#F3F2EE] aspect-[16/9] lg:min-h-[300px] lg:flex-1">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="White executive touring SUV driving smoothly across an open golden-hour Indian highway"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3F2EE] via-[#EFE7DC] to-[#E5D7C6] p-6 text-center">
                  <Car className="mb-3 h-10 w-10 text-[#C85A17]" />
                  <p className="font-display text-xl text-[#171A19]">TrueNorth Journeys Fleet</p>
                  <p className="text-sm text-[#525855]">All-India AC Touring Cabs</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 sm:p-5">
                <p className="text-xs font-medium text-white/90">
                  Doorstep pickup · Airport &amp; railway transfers · Senior-friendly pilgrimage pace
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Quick Booking Widget */}
          <div
            id="book-widget"
            className="flex flex-col justify-between rounded-xl border border-[#E4E2DC] bg-white p-5 sm:p-6 lg:col-span-5"
          >
            <form onSubmit={handleSubmitBooking} className="flex h-full flex-col justify-between gap-4" noValidate>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-[#E4E2DC] pb-3">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#171A19]">Quick Fare Estimate</h2>
                    <p className="text-xs text-[#6E7370]">Sample/Indicative pricing · Updated 2026</p>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Trip type"
                    className="inline-flex rounded-md bg-[#F3F2EE] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tripType === 'one-way'}
                      onClick={() => setTripType('one-way')}
                      className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tripType === 'one-way'
                          ? 'bg-white text-[#171A19] shadow-xs'
                          : 'text-[#525855] hover:text-[#171A19]'
                      }`}
                    >
                      One-Way
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={tripType === 'round-trip'}
                      onClick={() => setTripType('round-trip')}
                      className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tripType === 'round-trip'
                          ? 'bg-white text-[#171A19] shadow-xs'
                          : 'text-[#525855] hover:text-[#171A19]'
                      }`}
                    >
                      Round-Trip
                    </button>
                  </div>
                </div>

                {/* Pickup / Drop cities */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                  <div>
                    <label htmlFor="pickup-city" className="mb-1 block text-xs font-medium text-[#525855]">
                      Pickup City
                    </label>
                    <input
                      id="pickup-city"
                      list="indian-cities-list"
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      placeholder="e.g. Delhi, Kanpur"
                      className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-sm text-[#171A19] placeholder:text-[#6E7370] focus:border-[#C85A17] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleSwapCities}
                    aria-label="Swap pickup and drop city"
                    className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4E2DC] bg-[#F3F2EE] text-[#525855] transition-colors hover:bg-[#E4E2DC] hover:text-[#171A19] cursor-pointer"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>
                  <div>
                    <label htmlFor="drop-city" className="mb-1 block text-xs font-medium text-[#525855]">
                      Drop City
                    </label>
                    <input
                      id="drop-city"
                      list="indian-cities-list"
                      value={dropCity}
                      onChange={(e) => setDropCity(e.target.value)}
                      placeholder="e.g. Agra, Ayodhya"
                      className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-sm text-[#171A19] placeholder:text-[#6E7370] focus:border-[#C85A17] focus:outline-none"
                    />
                  </div>
                </div>

                <datalist id="indian-cities-list">
                  {POPULAR_CITIES.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                {/* Date & Days */}
                <div className={`grid gap-3 ${tripType === 'round-trip' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  <div>
                    <label htmlFor="travel-date" className="mb-1 block text-xs font-medium text-[#525855]">
                      Travel Date
                    </label>
                    <input
                      id="travel-date"
                      type="date"
                      min={getTodayIso()}
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-sm text-[#171A19] tabular-nums focus:border-[#C85A17] focus:outline-none"
                    />
                  </div>
                  {tripType === 'round-trip' && (
                    <div>
                      <label htmlFor="trip-days" className="mb-1 block text-xs font-medium text-[#525855]">
                        Duration (Days)
                      </label>
                      <select
                        id="trip-days"
                        value={days}
                        onChange={(e) => setDays(Number(e.target.value))}
                        className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-sm text-[#171A19] tabular-nums focus:border-[#C85A17] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 10].map((d) => (
                          <option key={d} value={d}>
                            {d} Day{d > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {/* Cab category selector */}
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#525855]">
                    Cab Category
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {CAB_CATEGORIES.map((cab) => {
                      const active = cab.id === selectedCabId;
                      return (
                        <button
                          key={cab.id}
                          type="button"
                          onClick={() => onChangeCabId(cab.id)}
                          className={`flex flex-col items-start rounded-md border px-3 py-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C85A17] bg-[#FBF1EA] text-[#171A19]'
                              : 'border-[#E4E2DC] bg-[#FBFBF9] text-[#525855] hover:border-[#C85A17]/50 hover:text-[#171A19]'
                          }`}
                        >
                          <span className="text-sm font-semibold text-[#171A19] whitespace-nowrap">
                            {cab.name}
                          </span>
                          <span className="text-xs text-[#525855] tabular-nums">
                            {cab.seats.replace(' Passengers', ' pax')} · ₹{tripType === 'one-way' ? cab.perKmOneWay : cab.perKmRoundTrip}/km
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live fare breakdown */}
                <div className="rounded-lg bg-[#F3F2EE] p-4 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#525855]">
                      {estimate.allInclusive
                        ? `All-Inclusive One-Way (${estimate.distanceKm} km)`
                        : `Sample/Indicative Total (${estimate.distanceKm} km)`}
                    </span>
                    <span className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">
                      {formatINR(estimate.totalEstimated)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E2DC] pt-2 text-xs text-[#525855] tabular-nums">
                    <span>
                      {estimate.allInclusive
                        ? 'Toll, parking & driver included'
                        : `Base ${formatINR(estimate.baseFare)}${estimate.driverAllowance > 0 ? ` + Driver ${formatINR(estimate.driverAllowance)}` : ''}${estimate.estimatedToll > 0 ? ` + Est. Toll ${formatINR(estimate.estimatedToll)}` : ''}`}
                    </span>
                    <span className="font-semibold text-[#C85A17]">
                      20% Advance: {formatINR(estimate.advanceAmount)}
                    </span>
                  </div>
                  <p className="text-[11px] leading-snug text-[#6E7370]">
                    {estimate.note}
                  </p>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isCalculating}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#C85A17] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#A9490F] disabled:opacity-70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                >
                  {isCalculating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Preparing summary...
                    </>
                  ) : (
                    <>Reserve with {formatINR(estimate.advanceAmount)} Advance</>
                  )}
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={buildWhatsAppUrl(inquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-2 text-xs font-medium text-[#171A19] transition-colors hover:bg-[#F3F2EE] whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#243832]" />
                    WhatsApp
                  </a>
                  <a
                    href={buildMailtoUrl(
                      `Cab Fare Inquiry: ${pickupCity} to ${dropCity}`,
                      inquiryMessage
                    )}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-2 text-xs font-medium text-[#171A19] transition-colors hover:bg-[#F3F2EE] whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#525855]" />
                    Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCallbackForm((v) => !v);
                      setCallbackDone(false);
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-2 text-xs font-medium text-[#171A19] transition-colors hover:bg-[#F3F2EE] whitespace-nowrap cursor-pointer"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#C85A17]" />
                    Callback
                  </button>
                </div>

                {/* Inline callback request form */}
                {showCallbackForm && (
                  <div className="rounded-lg border border-[#E4E2DC] bg-[#FBFBF9] p-3">
                    {callbackDone ? (
                      <div className="flex items-start gap-2 text-xs text-[#243832]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#243832]" />
                        <div>
                          <p className="font-semibold">Callback requested for {callbackName}.</p>
                          <p className="text-[#525855]">
                            Our desk (+91 {BRAND_CONTACT.phonePlain}) will call shortly with the confirmed quote. You can also send it directly on{' '}
                            <a
                              href={buildWhatsAppUrl(
                                `Callback request from ${callbackName} (${callbackPhone}) for ${pickupCity} to ${dropCity} on ${travelDate}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium underline text-[#C85A17]"
                            >
                              WhatsApp
                            </a>
                            .
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-[#171A19]">
                          Get a call back in 5 minutes
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <input
                            type="text"
                            value={callbackName}
                            onChange={(e) => setCallbackName(e.target.value)}
                            placeholder="Your name"
                            aria-label="Your name"
                            className="h-9 rounded-md border border-[#E4E2DC] bg-white px-2.5 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                          />
                          <input
                            type="tel"
                            value={callbackPhone}
                            onChange={(e) => setCallbackPhone(e.target.value)}
                            placeholder="10-digit mobile"
                            aria-label="10-digit mobile number"
                            className="h-9 rounded-md border border-[#E4E2DC] bg-white px-2.5 text-xs text-[#171A19] tabular-nums focus:border-[#C85A17] focus:outline-none"
                          />
                        </div>
                        {callbackError && (
                          <p className="text-[11px] text-red-700">{callbackError}</p>
                        )}
                        <button
                          type="button"
                          onClick={handleCallbackSubmit}
                          disabled={callbackLoading}
                          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-[#171A19] px-3 text-xs font-medium text-white hover:bg-[#2c312f] disabled:opacity-70 cursor-pointer"
                        >
                          {callbackLoading ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              Sending request...
                            </>
                          ) : (
                            'Confirm Callback Request'
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Full-width 4-column key facts strip below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E4E2DC] pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">₹10/km</p>
            <p className="mt-1 text-xs text-[#525855]">Starting round-trip AC hatchback rate</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">6 Cities</p>
            <p className="mt-1 text-xs text-[#525855]">Curated darshan-friendly spiritual cab tours</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">20%</p>
            <p className="mt-1 text-xs text-[#525855]">Token advance to lock your vehicle &amp; date</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-[#171A19] tabular-nums">24×7</p>
            <p className="mt-1 text-xs text-[#525855]">WhatsApp &amp; phone desk · {BRAND_CONTACT.phonePlain}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
