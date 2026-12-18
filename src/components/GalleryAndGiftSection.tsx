import { useState } from 'react';
import { Check, ChevronDown, Copy, Gift } from 'lucide-react';
import type { WeddingConfig } from '../types/wedding';
import { copyTextToClipboard } from '../utils/storage';
import { MelatiSprig } from './Ornaments';

interface GalleryAndGiftSectionProps {
  config: WeddingConfig;
}

export function GalleryAndGiftSection({ config }: GalleryAndGiftSectionProps) {
  const [giftOpen, setGiftOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2400);
    }
  };

  return (
    <section
      id="kado"
      aria-labelledby="heading-kado"
      className="bg-kawung-subtle section-lazy border-t border-[#A6895B]/25 px-6 py-16 text-center sm:px-10 sm:py-20"
    >
      <div className="mx-auto max-w-md">
        <MelatiSprig className="mx-auto mb-3 h-5 w-14 text-[#8F6F3D]" />
        <Gift className="mx-auto mb-2.5 h-5 w-5 text-[#8F6F3D]" aria-hidden="true" />
        <h2
          id="heading-kado"
          className="font-serif text-3xl font-semibold italic text-[#2B1F16] sm:text-4xl"
        >
          Tanda Kasih
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#544132]">
          {config.giftIntro}
        </p>

            <button
              type="button"
              aria-expanded={giftOpen}
              aria-controls="wedding-gift-panel"
              onClick={() => setGiftOpen((prev) => !prev)}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#5C3D26] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF6EE] transition-colors duration-200 hover:bg-[#432B19]"
            >
              <span>{giftOpen ? 'Sembunyikan Tanda Kasih' : 'Kirim Tanda Kasih'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${giftOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {giftOpen && (
              <div
                id="wedding-gift-panel"
                className="animate-fade-rise mt-8 divide-y divide-[#A6895B]/35 border-y border-[#A6895B]/35 text-left"
              >
                {config.giftAccounts.map((account) => {
                  const isCopied = copiedId === account.id;
                  const cleanDigits = account.accountNumber.replace(/\s+/g, '');
                  return (
                    <div
                      key={account.id}
                      className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tracking-wide text-[#6B5542]">
                          {account.provider}
                        </p>
                        <p className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1F16] tabular-nums">
                          {account.accountNumber}
                        </p>
                        <p className="text-xs text-[#544132]">{account.accountHolder}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(account.id, cleanDigits)}
                        aria-label={`Salin nomor ${account.provider}`}
                        className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-md border border-[#9B7B47]/65 px-4 py-2 text-xs font-medium text-[#432B19] transition-colors hover:bg-[#EFE7D8] sm:self-center"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                            <span className="text-[#2F5D3A]">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin Nomor</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}

                <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-[#6B5542]">Kirim Kado</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B1F16]">
                      {config.giftAddress.recipient}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#544132]">
                      {config.giftAddress.address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'gift-address',
                        `${config.giftAddress.recipient} — ${config.giftAddress.address}`,
                      )
                    }
                    aria-label="Salin alamat kirim kado"
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-md border border-[#9B7B47]/65 px-4 py-2 text-xs font-medium text-[#432B19] transition-colors hover:bg-[#EFE7D8] sm:self-center"
                  >
                    {copiedId === 'gift-address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F5D3A]" aria-hidden="true" />
                        <span className="text-[#2F5D3A]">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
              {config.giftAccounts.length === 0 && (
                <p className="py-4 text-center text-xs text-[#6B5542]">
                  Nomor rekening digital akan segera ditambahkan.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
  );
}
