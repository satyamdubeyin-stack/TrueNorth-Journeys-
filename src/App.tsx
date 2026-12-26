/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  CheckoutModal,
  CheckoutOrder,
  ConfirmedBookingReceipt,
  SavedBookingsModal,
} from './components/CheckoutModal';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { HeroBookingSection, QuickBookingPayload } from './components/HeroBookingSection';
import { Navbar } from './components/Navbar';
import { PopularRoutesSection } from './components/PopularRoutesSection';
import { QRCodeSection } from './components/QRCodeSection';
import { RouteAssistant } from './components/RouteAssistant';
import { SpiritualToursSection } from './components/SpiritualToursSection';
import { TrustSection } from './components/TrustSection';
import {
  BRAND_CONTACT,
  CabCategoryId,
  CityRoute,
  SpiritualPackage,
} from './config/travelData';

const STORAGE_KEY = 'truenorth_journeys_bookings_v1';

function getTodayIso(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().split('T')[0];
}

export default function App() {
  const [selectedCabId, setSelectedCabId] = useState<CabCategoryId>('sedan');
  const [checkoutOrder, setCheckoutOrder] = useState<CheckoutOrder | null>(null);
  const [savedBookings, setSavedBookings] = useState<ConfirmedBookingReceipt[]>([]);
  const [showSavedModal, setShowSavedModal] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConfirmedBookingReceipt[];
        if (Array.isArray(parsed)) setSavedBookings(parsed);
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }, []);

  const handleBookingConfirmed = (receipt: ConfirmedBookingReceipt) => {
    setSavedBookings((prev) => {
      const next = [receipt, ...prev].slice(0, 15);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleClearBookings = () => {
    setSavedBookings([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const scrollToBooking = () => {
    const el = document.getElementById('book-widget');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleHeroProceedCheckout = (payload: QuickBookingPayload) => {
    setCheckoutOrder({
      tripLabel: payload.tripLabel,
      pickupCity: payload.pickupCity,
      dropCity: payload.dropCity,
      travelDate: payload.travelDate,
      cabId: payload.cabId,
      estimatedTotal: payload.estimatedTotal,
      baseFare: payload.baseFare,
      driverAllowance: payload.driverAllowance,
      estimatedToll: payload.estimatedToll,
      advanceAmount: payload.advanceAmount,
      distanceKm: payload.distanceKm,
      note: payload.note,
    });
  };

  const handleSelectRoute = (route: CityRoute, cabId: CabCategoryId) => {
    const baseFare = route.sampleFares[cabId];
    const estimatedToll = route.allInclusive ? 0 : route.estimatedTollOneWay;
    const total = baseFare + estimatedToll;
    const advanceAmount = Math.round((total * BRAND_CONTACT.advancePercent) / 100);
    setCheckoutOrder({
      tripLabel: `${route.from} to ${route.to} (One-Way${route.allInclusive ? ' · All-Inclusive' : ''})`,
      pickupCity: route.from,
      dropCity: route.to,
      travelDate: getTodayIso(),
      cabId,
      estimatedTotal: total,
      baseFare,
      driverAllowance: 0,
      estimatedToll,
      advanceAmount,
      distanceKm: route.distanceKm,
      note: route.allInclusive
        ? `All-inclusive one-way fare via ${route.highwayName} (toll, parking & driver allowance included).`
        : `Sample/Indicative fare via ${route.highwayName}. Tolls billed at actuals.`,
    });
  };

  const handleBookSpiritualPackage = (
    pkg: SpiritualPackage,
    duration: 'half-day' | 'full-day',
    cabId: CabCategoryId
  ) => {
    const baseFare =
      duration === 'half-day' ? pkg.halfDayFares[cabId] : pkg.fullDayFares[cabId];
    const hoursLabel = duration === 'half-day' ? pkg.halfDayHours : pkg.fullDayHours;
    const kmLimit = duration === 'half-day' ? pkg.halfDayKmLimit : pkg.fullDayKmLimit;
    const advanceAmount = Math.round((baseFare * BRAND_CONTACT.advancePercent) / 100);

    setCheckoutOrder({
      tripLabel: `${pkg.city} Spiritual Tour (${duration === 'half-day' ? 'Half-Day' : 'Full-Day'} · ${hoursLabel}/${kmLimit} km)`,
      pickupCity: pkg.city,
      dropCity: pkg.city,
      travelDate: getTodayIso(),
      cabId,
      estimatedTotal: baseFare,
      baseFare,
      driverAllowance: 0,
      estimatedToll: 0,
      advanceAmount,
      distanceKm: kmLimit,
      note: pkg.darshanTimingNote,
    });
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#171A19]">
      <Navbar
        onBookClick={scrollToBooking}
        savedCount={savedBookings.length}
        onOpenBookings={() => setShowSavedModal(true)}
      />

      <main>
        <HeroBookingSection
          selectedCabId={selectedCabId}
          onChangeCabId={setSelectedCabId}
          onProceedCheckout={handleHeroProceedCheckout}
          savedCount={savedBookings.length}
          onOpenBookings={() => setShowSavedModal(true)}
        />

        <PopularRoutesSection
          selectedCabId={selectedCabId}
          onChangeCabId={setSelectedCabId}
          onSelectRoute={handleSelectRoute}
        />

        <SpiritualToursSection
          selectedCabId={selectedCabId}
          onChangeCabId={setSelectedCabId}
          onBookPackage={handleBookSpiritualPackage}
        />

        <FleetSection
          selectedCabId={selectedCabId}
          onSelectCab={(id) => {
            setSelectedCabId(id);
            scrollToBooking();
          }}
        />

        <TrustSection />

        <QRCodeSection />
      </main>

      <Footer />

      <RouteAssistant />

      <CheckoutModal
        order={checkoutOrder}
        onClose={() => setCheckoutOrder(null)}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <SavedBookingsModal
        open={showSavedModal}
        bookings={savedBookings}
        onClose={() => setShowSavedModal(false)}
        onClearAll={handleClearBookings}
      />
    </div>
  );
}
