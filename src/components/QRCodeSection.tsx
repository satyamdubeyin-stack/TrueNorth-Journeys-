import { AlertTriangle, Check, Copy, Download, Printer, QrCode, RotateCcw } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND_CONTACT, buildWhatsAppUrl } from '../config/travelData';

type QrMode = 'website' | 'whatsapp';

function isPrivatePreviewUrl(url: string): boolean {
  return /localhost|127\.0\.0\.1|ais-dev-|ais-pre-/i.test(url);
}

function getInitialWebsiteUrl(): string {
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    if (origin.startsWith('https://') && !isPrivatePreviewUrl(origin)) {
      return origin;
    }
  }
  return BRAND_CONTACT.defaultShareUrl;
}

export function QRCodeSection() {
  const [qrMode, setQrMode] = useState<QrMode>('website');
  const [customUrl, setCustomUrl] = useState<string>(getInitialWebsiteUrl);
  const [posterHeading, setPosterHeading] = useState('Scan for Cab Fares & Spiritual Tours');
  const [waPreFill, setWaPreFill] = useState(
    'Namaste TrueNorth Journeys! Mujhe cab booking / spiritual tour fare ki jankari chahiye.'
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [downloadingPoster, setDownloadingPoster] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const encodedTarget = useMemo(() => {
    if (qrMode === 'whatsapp') {
      return buildWhatsAppUrl(waPreFill.trim() || 'Namaste TrueNorth Journeys! Cab inquiry.');
    }
    const cleaned = customUrl.trim();
    if (!cleaned) return BRAND_CONTACT.defaultShareUrl;
    if (/^https?:\/\//i.test(cleaned)) return cleaned;
    return `https://${cleaned}`;
  }, [qrMode, customUrl, waPreFill]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(encodedTarget, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#171A19',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [encodedTarget]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(encodedTarget);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadRawQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `truenorth-${qrMode}-qr.png`;
    link.click();
  };

  // Generates a crisp printable PNG poster card for cab windshields, visiting cards & pamphlets
  const handleDownloadPosterPNG = async () => {
    if (!qrDataUrl) return;
    setDownloadingPoster(true);
    try {
      const canvas = canvasRef.current ?? document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 1280;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background canvas
      ctx.fillStyle = '#FBFBF9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer subtle border
      ctx.strokeStyle = '#E4E2DC';
      ctx.lineWidth = 4;
      ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

      // Top saffron accent band
      ctx.fillStyle = '#C85A17';
      ctx.fillRect(36, 36, canvas.width - 72, 18);

      // Brand header
      ctx.fillStyle = '#171A19';
      ctx.textAlign = 'center';
      ctx.font = 'bold 56px Georgia, serif';
      ctx.fillText(BRAND_CONTACT.brandName, canvas.width / 2, 148);

      ctx.fillStyle = '#525855';
      ctx.font = '500 24px system-ui, sans-serif';
      ctx.fillText(BRAND_CONTACT.tagline, canvas.width / 2, 198);

      // Divider
      ctx.strokeStyle = '#E4E2DC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(120, 238);
      ctx.lineTo(canvas.width - 120, 238);
      ctx.stroke();

      // Custom heading
      ctx.fillStyle = '#C85A17';
      ctx.font = '600 30px system-ui, sans-serif';
      ctx.fillText(posterHeading.slice(0, 48), canvas.width / 2, 300);

      // QR frame
      const qrBoxSize = 540;
      const qrBoxX = (canvas.width - qrBoxSize) / 2;
      const qrBoxY = 340;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      ctx.strokeStyle = '#E4E2DC';
      ctx.lineWidth = 3;
      ctx.strokeRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('QR load failed'));
        img.src = qrDataUrl;
      });
      ctx.drawImage(img, qrBoxX + 26, qrBoxY + 26, qrBoxSize - 52, qrBoxSize - 52);

      // Scan caption
      ctx.fillStyle = '#171A19';
      ctx.font = '600 26px system-ui, sans-serif';
      ctx.fillText(
        qrMode === 'website'
          ? 'Scan with any phone camera to view fares & book'
          : 'Scan to message directly on WhatsApp',
        canvas.width / 2,
        948
      );

      // Popular cities line
      ctx.fillStyle = '#525855';
      ctx.font = '400 21px system-ui, sans-serif';
      ctx.fillText(
        'Varanasi · Ayodhya · Mathura–Vrindavan · Haridwar · Tirupati · Amritsar',
        canvas.width / 2,
        998
      );

      // Contact box
      ctx.fillStyle = '#F3F2EE';
      ctx.fillRect(100, 1046, canvas.width - 200, 152);
      ctx.fillStyle = '#171A19';
      ctx.font = '700 32px system-ui, sans-serif';
      ctx.fillText(`WhatsApp / Call: ${BRAND_CONTACT.phoneDisplay}`, canvas.width / 2, 1110);

      ctx.fillStyle = '#525855';
      ctx.font = '500 24px system-ui, sans-serif';
      ctx.fillText(`Email: ${BRAND_CONTACT.email}`, canvas.width / 2, 1162);

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `truenorth-journeys-${qrMode}-poster.png`;
      link.click();
    } finally {
      setDownloadingPoster(false);
    }
  };

  return (
    <section id="qr-studio" className="border-b border-[#E4E2DC] bg-[#FBFBF9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Controls & Hindi/English explanation */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#C85A17]">05. Shareable QR Code Studio</p>
              <h2
                className="font-display font-semibold tracking-tight text-[#171A19]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Printable QR code for your website &amp; WhatsApp inquiries.
              </h2>
              <p className="text-sm leading-relaxed text-[#525855]">
                Apne visiting card, cab windshield, pamphlet, ya WhatsApp status ke liye ready-to-scan QR poster download karein. Customer phone camera se scan karke seedha aapki website ya WhatsApp ({BRAND_CONTACT.phonePlain}) par cab fare pooch sakte hain.
              </p>
            </div>

            {/* Mode selector */}
            <div className="inline-flex rounded-lg bg-[#F3F2EE] p-1">
              <button
                type="button"
                onClick={() => setQrMode('website')}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  qrMode === 'website'
                    ? 'bg-white text-[#171A19] shadow-xs'
                    : 'text-[#525855] hover:text-[#171A19]'
                }`}
              >
                Website QR
              </button>
              <button
                type="button"
                onClick={() => setQrMode('whatsapp')}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  qrMode === 'whatsapp'
                    ? 'bg-white text-[#171A19] shadow-xs'
                    : 'text-[#525855] hover:text-[#171A19]'
                }`}
              >
                WhatsApp Inquiry QR
              </button>
            </div>

            <div className="space-y-4 rounded-xl border border-[#E4E2DC] bg-white p-5">
              {qrMode === 'website' ? (
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label htmlFor="qr-website-url" className="text-xs font-medium text-[#525855]">
                      Website URL encoded in QR
                    </label>
                    <button
                      type="button"
                      onClick={() => setCustomUrl(BRAND_CONTACT.defaultShareUrl)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#C85A17] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Use live link
                    </button>
                  </div>
                  <input
                    id="qr-website-url"
                    type="url"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="https://your-domain.com"
                    className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-xs text-[#171A19] font-mono focus:border-[#C85A17] focus:outline-none"
                  />
                  {isPrivatePreviewUrl(encodedTarget) ? (
                    <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-snug text-amber-900">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                      <span>
                        This is a <strong>private AI Studio preview link</strong>, so customers’ phones may ask for login or fail to open it. Click <strong>Publish</strong> to get your public live URL and paste it here — or switch to <strong>WhatsApp Inquiry QR</strong>, which works immediately with zero domain cost.
                      </span>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-[#6E7370]">
                      Public URL ready. Replace with your custom domain anytime after publishing, then re-download the PNG poster.
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label htmlFor="qr-wa-message" className="mb-1 block text-xs font-medium text-[#525855]">
                    Pre-filled WhatsApp message (sent to {BRAND_CONTACT.phoneDisplay})
                  </label>
                  <textarea
                    id="qr-wa-message"
                    rows={3}
                    value={waPreFill}
                    onChange={(e) => setWaPreFill(e.target.value)}
                    className="w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] p-3 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="qr-poster-heading" className="mb-1 block text-xs font-medium text-[#525855]">
                  Poster Card Tagline
                </label>
                <input
                  id="qr-poster-heading"
                  type="text"
                  maxLength={48}
                  value={posterHeading}
                  onChange={(e) => setPosterHeading(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-xs text-[#171A19] focus:border-[#C85A17] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadPosterPNG}
                  disabled={!qrDataUrl || downloadingPoster}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-[#C85A17] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#A9490F] disabled:opacity-70 cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  {downloadingPoster ? 'Rendering PNG...' : 'Download Branded Poster PNG'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadRawQR}
                  disabled={!qrDataUrl}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#E4E2DC] bg-white px-3 text-xs font-medium text-[#171A19] hover:bg-[#F3F2EE] cursor-pointer whitespace-nowrap"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  Raw QR
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-xs font-medium text-[#525855] hover:text-[#171A19] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#243832]" />
                      Copied link
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy QR Link
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E4E2DC] bg-[#FBFBF9] px-3 text-xs font-medium text-[#525855] hover:text-[#171A19] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Poster
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live Printable Poster Preview */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div className="print-only-card w-full max-w-md overflow-hidden rounded-xl border border-[#E4E2DC] bg-white shadow-sm">
              <div className="h-2.5 w-full bg-[#C85A17]" />
              <div className="flex flex-col items-center p-6 text-center sm:p-8">
                <p className="font-display text-2xl font-semibold text-[#171A19]">
                  {BRAND_CONTACT.brandName}
                </p>
                <p className="mt-0.5 text-xs text-[#6E7370]">{BRAND_CONTACT.tagline}</p>

                <div className="my-4 h-px w-24 bg-[#E4E2DC]" />

                <p className="text-sm font-semibold text-[#C85A17]">
                  {posterHeading || 'Scan for Cab Fares & Spiritual Tours'}
                </p>

                <div className="mt-4 rounded-xl border border-[#E4E2DC] bg-white p-3">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`Scannable QR code for ${qrMode === 'website' ? 'TrueNorth Journeys website' : 'TrueNorth Journeys WhatsApp inquiry'}`}
                      className="h-52 w-52 object-contain sm:h-56 sm:w-56"
                    />
                  ) : (
                    <div className="flex h-52 w-52 items-center justify-center bg-[#F3F2EE] text-xs text-[#6E7370]">
                      Generating QR...
                    </div>
                  )}
                </div>

                <p className="mt-4 text-xs font-medium text-[#171A19]">
                  {qrMode === 'website'
                    ? 'Scan to browse routes, darshan packages & book online'
                    : 'Scan to start instant cab inquiry on WhatsApp'}
                </p>
                <p className="mt-1 max-w-xs truncate text-[11px] font-mono text-[#6E7370]">
                  {encodedTarget}
                </p>

                <div className="mt-5 w-full rounded-lg bg-[#F3F2EE] px-4 py-3 text-xs">
                  <p className="font-semibold text-[#171A19] tabular-nums">
                    WhatsApp / Call: {BRAND_CONTACT.phoneDisplay}
                  </p>
                  <p className="mt-0.5 text-[#525855]">{BRAND_CONTACT.email}</p>
                </div>
              </div>
            </div>
            <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
