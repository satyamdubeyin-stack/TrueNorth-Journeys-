import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BRAND_CONTACT,
  CAB_CATEGORIES,
  CabCategoryId,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatINR,
} from '../config/travelData';
import {
  PAYMENT_GATEWAYS,
  PaymentGatewayId,
  PaymentResult,
  processAdvancePayment,
} from '../services/paymentGateway';

export interface CheckoutOrder {
  tripLabel: string;
  pickupCity: string;
  dropCity: string;
  travelDate: string;
  cabId: CabCategoryId;
  estimatedTotal: number;
  baseFare: number;
  driverAllowance: number;
  estimatedToll: number;
  advanceAmount: number;
  distanceKm?: number;
  note: string;
}

export interface ConfirmedBookingReceipt extends CheckoutOrder {
  bookingRef: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  pickupAddress: string;
  gstin?: string;
  payment: PaymentResult;
}

interface CheckoutModalProps {
  order: CheckoutOrder | null;
  onClose: () => void;
  onBookingConfirmed: (receipt: ConfirmedBookingReceipt) => void;
}

function generateBookingRef(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `TNJ-${num}`;
}

export function CheckoutModal({
  order,
  onClose,
  onBookingConfirmed,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [gstin, setGstin] = useState('');
  const [gateway, setGateway] = useState<PaymentGatewayId>('upi');
  const [validationError, setValidationError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<ConfirmedBookingReceipt | null>(null);

  useEffect(() => {
    if (order) {
      setReceipt(null);
      setValidationError('');
      setProcessing(false);
    }
  }, [order]);

  if (!order) return null;

  const cab = CAB_CATEGORIES.find((c) => c.id === order.cabId) ?? CAB_CATEGORIES[1];
  const balanceAfterRide = Math.max(0, order.estimatedTotal - order.advanceAmount);

  const handlePayAdvance = async (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setValidationError('Please enter the passenger full name.');
      return;
    }
    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setValidationError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!customerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setValidationError('Please enter a valid email address for the receipt.');
      return;
    }
    if (!pickupAddress.trim()) {
      setValidationError('Please enter a pickup address, airport terminal, or landmark.');
      return;
    }

    setValidationError('');
    setProcessing(true);
    const bookingRef = generateBookingRef();

    try {
      const payment = await processAdvancePayment({
        bookingRef,
        amountINR: order.advanceAmount,
        customerName: customerName.trim(),
        customerPhone: cleanPhone,
        customerEmail: customerEmail.trim(),
        tripSummary: order.tripLabel,
        gateway,
      });

      const confirmed: ConfirmedBookingReceipt = {
        ...order,
        bookingRef,
        createdAt: new Date().toISOString(),
        customerName: customerName.trim(),
        customerPhone: cleanPhone,
        customerEmail: customerEmail.trim(),
        pickupAddress: pickupAddress.trim(),
        gstin: gstin.trim() || undefined,
        payment,
      };

      setReceipt(confirmed);
      onBookingConfirmed(confirmed);
    } finally {
      setProcessing(false);
    }
  };

  const whatsappReceiptMsg = receipt
    ? `Namaste TrueNorth Journeys! Booking confirmation received:\n• Ref: ${receipt.bookingRef}\n• Trip: ${receipt.tripLabel}\n• Date: ${receipt.travelDate}\n• Cab: ${cab.name}\n• Passenger: ${receipt.customerName} (${receipt.customerPhone})\n• Pickup: ${receipt.pickupAddress}\n• Advance (${receipt.payment.gateway.toUpperCase()} Test ID: ${receipt.payment.transactionId}): ${formatINR(receipt.advanceAmount)}\n• Balance on completion: ${formatINR(balanceAfterRide)}\nPlease share driver details before departure.`
    : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="print-only-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E4E2DC] bg-[#FBFBF9] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-[#E4E2DC] bg-[#FBFBF9] px-5 py-4 sm:px-6">
          <div>
            <h2 id="checkout-modal-title" className="font-display text-xl font-semibold text-[#171A19]">
              {receipt ? 'Booking Confirmation Receipt' : 'Reserve with 20% Advance'}
            </h2>
            <p className="text-xs text-[#6E7370]">
              {receipt ? `Reference: ${receipt.bookingRef}` : 'Pluggable test-mode checkout · Zero live charge'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E2DC] text-[#525855] hover:bg-[#F3F2EE] hover:text-[#171A19] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {receipt ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#243832]/20 bg-[#EDF3F0] p-4 flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#243832] shrink-0" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#171A19]">
                    Cab reservation recorded ({receipt.bookingRef})
                  </p>
                  <p className="text-xs leading-relaxed text-[#525855]">
                    {receipt.payment.message}
                  </p>
                </div>
              </div>

              {/* Printable summary table */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E4E2DC] pb-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-[#171A19]">
                      {BRAND_CONTACT.brandName}
                    </p>
                    <p className="text-xs text-[#6E7370]">
                      {BRAND_CONTACT.phoneDisplay} · {BRAND_CONTACT.email}
                    </p>
                  </div>
                  <div className="text-right text-xs tabular-nums">
                    <p className="font-mono font-semibold text-[#171A19]">{receipt.bookingRef}</p>
                    <p className="text-[#6E7370]">
                      {new Date(receipt.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-[#6E7370]">Trip / Package</dt>
                    <dd className="font-semibold text-[#171A19]">{receipt.tripLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6E7370]">Travel Date &amp; Cab</dt>
                    <dd className="font-semibold text-[#171A19]">
                      {receipt.travelDate} · {cab.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6E7370]">Passenger</dt>
                    <dd className="font-semibold text-[#171A19]">
                      {receipt.customerName} ({receipt.customerPhone})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6E7370]">Email</dt>
                    <dd className="font-medium text-[#171A19]">{receipt.customerEmail}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#6E7370]">Pickup Address</dt>
                    <dd className="font-medium text-[#171A19]">{receipt.pickupAddress}</dd>
                  </div>
                  {receipt.gstin && (
                    <div>
                      <dt className="text-[#6E7370]">GSTIN for Invoice</dt>
                      <dd className="font-mono text-[#171A19]">{receipt.gstin}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-[#6E7370]">Gateway Transaction ID</dt>
                    <dd className="font-mono text-[#171A19]">{receipt.payment.transactionId}</dd>
                  </div>
                </dl>

                <div className="space-y-1.5 border-t border-[#E4E2DC] pt-3 text-xs tabular-nums">
                  <div className="flex justify-between text-[#525855]">
                    <span>Sample/Indicative Total Estimate</span>
                    <span className="font-mono">{formatINR(receipt.estimatedTotal)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#C85A17]">
                    <span>Advance Token Recorded (20% · {receipt.payment.gateway.toUpperCase()} Test)</span>
                    <span className="font-mono">{formatINR(receipt.advanceAmount)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#171A19]">
                    <span>Balance Payable on Ride Completion</span>
                    <span className="font-mono">{formatINR(balanceAfterRide)}</span>
                  </div>
                </div>
              </div>

              {receipt.payment.upiIntentUrl && (
                <a
                  href={receipt.payment.upiIntentUrl}
                  className="no-print flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#C85A17] bg-[#FBF1EA] px-4 text-xs font-semibold text-[#A9490F] hover:bg-[#f7e3d4]"
                >
                  Open UPI App to Send {formatINR(receipt.advanceAmount)} Token
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              <div className="no-print grid grid-cols-1 gap-2 sm:grid-cols-3">
                <a
                  href={buildWhatsAppUrl(whatsappReceiptMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#C85A17] px-3 text-xs font-semibold text-white hover:bg-[#A9490F]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Share on WhatsApp
                </a>
                <a
                  href={buildMailtoUrl(
                    `Booking Confirmation ${receipt.bookingRef} — ${receipt.tripLabel}`,
                    whatsappReceiptMsg
                  )}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-3 text-xs font-medium text-[#171A19] hover:bg-[#F3F2EE]"
                >
                  <Mail className="h-4 w-4" />
                  Email Copy
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-3 text-xs font-medium text-[#171A19] hover:bg-[#F3F2EE] cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Receipt
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePayAdvance} className="space-y-5" noValidate>
              {/* Trip Summary box */}
              <div className="rounded-xl border border-[#E4E2DC] bg-white p-4 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#6E7370]">Selected Journey</p>
                    <p className="font-display text-lg font-semibold text-[#171A19]">
                      {order.tripLabel}
                    </p>
                    <p className="text-xs text-[#525855]">
                      {order.travelDate} · {cab.name} ({cab.models})
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="text-[11px] text-[#6E7370]">20% Token Due Now</p>
                    <p className="font-mono text-2xl font-semibold text-[#C85A17]">
                      {formatINR(order.advanceAmount)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E2DC] pt-2 text-xs text-[#525855] tabular-nums">
                  <span>
                    Base {formatINR(order.baseFare)}
                    {order.driverAllowance > 0 ? ` + Allowance ${formatINR(order.driverAllowance)}` : ''}
                    {order.estimatedToll > 0 ? ` + Est. Toll ${formatINR(order.estimatedToll)}` : ''}
                  </span>
                  <span>
                    Balance after ride: <strong className="text-[#171A19]">{formatINR(balanceAfterRide)}</strong>
                  </span>
                </div>
              </div>

              {/* Passenger fields */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-name" className="mb-1 block text-xs font-medium text-[#525855]">
                    Full Name *
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rajeshwar Mishra"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-white px-3 text-sm text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-phone" className="mb-1 block text-xs font-medium text-[#525855]">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-white px-3 text-sm text-[#171A19] tabular-nums focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-email" className="mb-1 block text-xs font-medium text-[#525855]">
                    Email Address *
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-white px-3 text-sm text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-gstin" className="mb-1 block text-xs font-medium text-[#525855]">
                    GSTIN (Optional)
                  </label>
                  <input
                    id="co-gstin"
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="For corporate tax invoice"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-white px-3 text-xs font-mono text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-pickup" className="mb-1 block text-xs font-medium text-[#525855]">
                    Pickup Address / Airport / Station *
                  </label>
                  <input
                    id="co-pickup"
                    type="text"
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    placeholder="House/Hotel name, landmark, or flight/train number"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-white px-3 text-sm text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
              </div>

              {/* Pluggable Payment Gateway selector */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#525855]">
                  Select Advance Payment Method (Pluggable Gateway Layer)
                </p>
                <div className="space-y-2">
                  {PAYMENT_GATEWAYS.map((gw) => {
                    const active = gateway === gw.id;
                    return (
                      <label
                        key={gw.id}
                        className={`flex cursor-pointer items-start justify-between gap-3 rounded-lg border p-3 transition-colors ${
                          active
                            ? 'border-[#C85A17] bg-[#FBF1EA]'
                            : 'border-[#E4E2DC] bg-white hover:bg-[#F3F2EE]/60'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="payment-gateway"
                            value={gw.id}
                            checked={active}
                            onChange={() => setGateway(gw.id)}
                            className="mt-1 accent-[#C85A17]"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#171A19]">{gw.name}</p>
                            <p className="text-[11px] text-[#525855]">{gw.processingNote}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-[#6E7370] whitespace-nowrap shrink-0">
                          {gw.badge}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {validationError}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="submit"
                  disabled={processing}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#C85A17] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A9490F] disabled:opacity-70 cursor-pointer"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming test payment...
                    </>
                  ) : (
                    <>Confirm {formatINR(order.advanceAmount)} Advance (Test Mode)</>
                  )}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste TrueNorth Journeys! I prefer paying directly after confirmation for ${order.tripLabel} (${order.travelDate}, ${cab.name}). Sample total: ${formatINR(order.estimatedTotal)}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-4 text-xs font-medium text-[#171A19] hover:bg-[#F3F2EE] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#243832]" />
                  Book via WhatsApp
                </a>
              </div>

              <p className="flex items-center gap-1.5 text-[11px] text-[#6E7370]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#243832] shrink-0" />
                Demo/test checkout layer: no card is charged. Replace test adapters in the payment service to go live.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface SavedBookingsModalProps {
  open: boolean;
  bookings: ConfirmedBookingReceipt[];
  onClose: () => void;
  onClearAll: () => void;
}

export function SavedBookingsModal({
  open,
  bookings,
  onClose,
  onClearAll,
}: SavedBookingsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-bookings-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#E4E2DC] bg-[#FBFBF9] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E4E2DC] bg-[#FBFBF9] px-5 py-4">
          <h2 id="saved-bookings-title" className="font-display text-xl font-semibold text-[#171A19]">
            My Saved Bookings ({bookings.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved bookings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E2DC] text-[#525855] hover:bg-[#F3F2EE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          {bookings.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#525855]">
              No booking receipts saved on this device yet.
            </p>
          ) : (
            <>
              {bookings.map((b) => (
                <div key={b.bookingRef} className="rounded-lg border border-[#E4E2DC] bg-white p-4 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#C85A17]">{b.bookingRef}</span>
                    <span className="text-[#6E7370]">{b.travelDate}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#171A19]">{b.tripLabel}</p>
                  <p className="text-[#525855]">
                    {b.customerName} · {b.customerPhone} · Txn {b.payment.transactionId}
                  </p>
                  <div className="flex items-center justify-between border-t border-[#E4E2DC] pt-2 tabular-nums">
                    <span className="text-[#525855]">
                      Advance {formatINR(b.advanceAmount)} · Est. Total {formatINR(b.estimatedTotal)}
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        `Follow-up on booking ${b.bookingRef} (${b.tripLabel}, ${b.travelDate}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#C85A17] hover:underline"
                    >
                      WhatsApp Desk
                    </a>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={onClearAll}
                className="w-full rounded-md border border-[#E4E2DC] py-2 text-xs font-medium text-[#6E7370] hover:bg-[#F3F2EE] hover:text-[#171A19] cursor-pointer"
              >
                Clear Local Receipt History
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
