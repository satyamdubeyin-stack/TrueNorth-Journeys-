import { AlertCircle, Calculator, Loader2, MessageCircle, Send, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  BRAND_CONTACT,
  CAB_CATEGORIES,
  CabCategoryId,
  POPULAR_CITIES,
  SPIRITUAL_PACKAGES,
  TripType,
  buildWhatsAppUrl,
  estimateTripFare,
  formatINR,
} from '../config/travelData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
}

const QUICK_PROMPTS = [
  'Delhi to Agra Sedan fare & toll?',
  'Varanasi Kashi darshan timing note?',
  'Driver allowance & night charges?',
  'Kanpur to Ayodhya SUV estimate?',
];

export function RouteAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'ai' | 'calc'>('ai');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Namaste! Ask me about All-India cab fares, tolls, driver allowances, pickup points, or darshan timings for Varanasi, Ayodhya, Mathura–Vrindavan, Haridwar–Rishikesh, Tirupati, and Amritsar.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Quick offline calculator state
  const [calcFrom, setCalcFrom] = useState('Kanpur');
  const [calcTo, setCalcTo] = useState('Ayodhya');
  const [calcCab, setCalcCab] = useState<CabCategoryId>('sedan');
  const [calcType, setCalcType] = useState<TripType>('one-way');
  const [calcDays, setCalcDays] = useState(2);

  const calcResult = useMemo(
    () =>
      estimateTripFare({
        from: calcFrom || 'Kanpur',
        to: calcTo || 'Ayodhya',
        cabId: calcCab,
        tripType: calcType,
        days: calcDays,
      }),
    [calcFrom, calcTo, calcCab, calcType, calcDays]
  );

  useEffect(() => {
    if (open && mode === 'ai') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, mode]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .slice(-6)
      .map((m) => ({ role: m.role as 'user' | 'assistant', text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'error',
            text:
              data.error ??
              'Unable to reach the route assistant right now. Try the Quick Calculator tab or WhatsApp us.',
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'error',
          text: `Network error reaching the AI assistant. Please switch to Quick Calculator or message us on WhatsApp (${BRAND_CONTACT.phoneDisplay}).`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {open ? (
        <div
          role="dialog"
          aria-label="Route and Fare Assistant"
          className="flex h-[min(560px,calc(100vh-110px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#FBFBF9] shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E4E2DC] bg-[#171A19] px-4 py-3 text-white">
            <div>
              <p className="font-display text-base font-semibold leading-tight">
                Route &amp; Fare Assistant
              </p>
              <p className="text-[11px] text-[#D4D2CC]">
                Tolls, darshan timings &amp; quick estimates
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close route assistant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#D4D2CC] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode tabs */}
          <div className="grid grid-cols-2 border-b border-[#E4E2DC] bg-[#F3F2EE] p-1">
            <button
              type="button"
              onClick={() => setMode('ai')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'ai'
                  ? 'bg-white text-[#171A19] shadow-xs'
                  : 'text-[#525855] hover:text-[#171A19]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              AI Assistant
            </button>
            <button
              type="button"
              onClick={() => setMode('calc')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'calc'
                  ? 'bg-white text-[#171A19] shadow-xs'
                  : 'text-[#525855] hover:text-[#171A19]'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Quick Calculator
            </button>
          </div>

          {mode === 'ai' ? (
            <>
              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((msg) => {
                  if (msg.role === 'user') {
                    return (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-lg bg-[#C85A17] px-3 py-2 text-xs leading-relaxed text-white">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }
                  if (msg.role === 'error') {
                    return (
                      <div
                        key={msg.id}
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                        <div className="space-y-1.5">
                          <p>{msg.text}</p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setMode('calc')}
                              className="font-semibold underline cursor-pointer"
                            >
                              Open Quick Calculator
                            </button>
                            <a
                              href={buildWhatsAppUrl(
                                'Namaste TrueNorth Journeys! I have a route & fare question.'
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold underline"
                            >
                              Ask on WhatsApp
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={msg.id} className="flex justify-start">
                      <div className="max-w-[88%] whitespace-pre-line rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-xs leading-relaxed text-[#171A19]">
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
                {loading && (
                  <div className="flex items-center gap-2 text-xs text-[#6E7370]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C85A17]" />
                    Checking routes &amp; fares...
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Quick suggestion chips */}
              <div className="flex gap-1.5 overflow-x-auto border-t border-[#E4E2DC] bg-[#F3F2EE]/60 px-3 py-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(q)}
                    className="rounded-md border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#525855] hover:border-[#C85A17] hover:text-[#171A19] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[#E4E2DC] bg-white p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask route, toll, or darshan timing..."
                  aria-label="Ask route assistant"
                  className="h-9 flex-1 rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#C85A17] text-white hover:bg-[#A9490F] disabled:opacity-50 cursor-pointer shrink-0"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="calc-from" className="mb-1 block text-[11px] font-medium text-[#525855]">
                      From City
                    </label>
                    <input
                      id="calc-from"
                      list="assistant-cities"
                      value={calcFrom}
                      onChange={(e) => setCalcFrom(e.target.value)}
                      className="h-9 w-full rounded-md border border-[#E4E2DC] bg-white px-2.5 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="calc-to" className="mb-1 block text-[11px] font-medium text-[#525855]">
                      To City
                    </label>
                    <input
                      id="calc-to"
                      list="assistant-cities"
                      value={calcTo}
                      onChange={(e) => setCalcTo(e.target.value)}
                      className="h-9 w-full rounded-md border border-[#E4E2DC] bg-white px-2.5 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                    />
                  </div>
                </div>
                <datalist id="assistant-cities">
                  {POPULAR_CITIES.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="calc-cab" className="mb-1 block text-[11px] font-medium text-[#525855]">
                      Cab Type
                    </label>
                    <select
                      id="calc-cab"
                      value={calcCab}
                      onChange={(e) => setCalcCab(e.target.value as CabCategoryId)}
                      className="h-9 w-full rounded-md border border-[#E4E2DC] bg-white px-2 text-xs text-[#171A19]"
                    >
                      {CAB_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="calc-type" className="mb-1 block text-[11px] font-medium text-[#525855]">
                      Trip Type
                    </label>
                    <select
                      id="calc-type"
                      value={calcType}
                      onChange={(e) => setCalcType(e.target.value as TripType)}
                      className="h-9 w-full rounded-md border border-[#E4E2DC] bg-white px-2 text-xs text-[#171A19]"
                    >
                      <option value="one-way">One-Way</option>
                      <option value="round-trip">Round-Trip</option>
                    </select>
                  </div>
                </div>

                {calcType === 'round-trip' && (
                  <div>
                    <label htmlFor="calc-days" className="mb-1 block text-[11px] font-medium text-[#525855]">
                      Days
                    </label>
                    <input
                      id="calc-days"
                      type="number"
                      min={1}
                      max={15}
                      value={calcDays}
                      onChange={(e) => setCalcDays(Math.max(1, Number(e.target.value) || 1))}
                      className="h-9 w-full rounded-md border border-[#E4E2DC] bg-white px-2.5 text-xs text-[#171A19] tabular-nums"
                    />
                  </div>
                )}
              </div>

              {/* Result card */}
              <div className="rounded-lg border border-[#E4E2DC] bg-white p-3.5 space-y-2 text-xs tabular-nums">
                <div className="flex items-baseline justify-between">
                  <span className="text-[#6E7370]">
                    {calcResult.allInclusive ? 'All-Inclusive One-Way' : 'Sample/Indicative Total'}
                  </span>
                  <span className="font-mono text-xl font-semibold text-[#171A19]">
                    {formatINR(calcResult.totalEstimated)}
                  </span>
                </div>
                <div className="space-y-1 border-t border-[#E4E2DC] pt-2 text-[#525855]">
                  <div className="flex justify-between">
                    <span>Est. Distance</span>
                    <span className="font-mono">{calcResult.distanceKm} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Fare</span>
                    <span className="font-mono">{formatINR(calcResult.baseFare)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Driver Allowance</span>
                    <span className="font-mono">
                      {calcResult.allInclusive ? 'Included' : formatINR(calcResult.driverAllowance)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Toll &amp; Parking</span>
                    <span className="font-mono">
                      {calcResult.allInclusive ? 'Included' : formatINR(calcResult.estimatedToll)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#C85A17]">
                    <span>20% Advance Token</span>
                    <span className="font-mono">{formatINR(calcResult.advanceAmount)}</span>
                  </div>
                </div>
                <p className="text-[11px] leading-snug text-[#6E7370]">{calcResult.note}</p>
              </div>

              {/* Spiritual tours mini quick reference */}
              <div className="space-y-1.5 border-t border-[#E4E2DC] pt-3">
                <p className="text-[11px] font-semibold text-[#171A19]">
                  Quick Spiritual Full-Day Sedan Fares
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] tabular-nums">
                  {SPIRITUAL_PACKAGES.map((pkg) => (
                    <div key={pkg.id} className="flex justify-between rounded bg-white border border-[#E4E2DC] px-2 py-1">
                      <span className="truncate text-[#525855]">{pkg.city}</span>
                      <span className="font-mono font-medium text-[#171A19] ml-1">
                        {formatINR(pkg.fullDayFares.sedan)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Namaste TrueNorth Journeys! Calculator estimate inquiry: ${calcFrom} to ${calcTo} (${calcType}, ${calcCab}). Shown sample total: ${formatINR(calcResult.totalEstimated)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-[#C85A17] px-3 text-xs font-semibold text-white hover:bg-[#A9490F]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Confirm Quote on WhatsApp ({BRAND_CONTACT.phonePlain})
              </a>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Route and Fare Assistant"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#171A19] px-5 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#2a2f2d] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
        >
          <MessageCircle className="h-4 w-4 text-[#F0CFA8]" />
          <span className="whitespace-nowrap">Fare Assistant</span>
        </button>
      )}
    </div>
  );
}
