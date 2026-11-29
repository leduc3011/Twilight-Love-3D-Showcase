import { calculateDaysTogether, formatVietnameseDate } from '../data/defaults';
import { resolveAssetUrl } from '../utils/assetUrl';

interface LoveLetterModalProps {
  open: boolean;
  partnerA: string;
  partnerB: string;
  startDate: string;
  letterHeader?: string;
  letterTitle: string;
  letterBody: string;
  letterSignature?: string;
  letterHeaderFontSize?: number;
  letterMetaFontSize?: number;
  letterTitleFontSize?: number;
  letterFontSize?: number;
  onClose: () => void;
}

export function LoveLetterModal({
  open,
  partnerA,
  partnerB,
  startDate,
  letterHeader = 'My love',
  letterTitle,
  letterBody,
  letterHeaderFontSize = 46,
  letterMetaFontSize = 13,
  letterTitleFontSize = 16,
  letterFontSize = 15,
  onClose,
}: LoveLetterModalProps) {
  if (!open) return null;

  const { totalDays } = calculateDaysTogether(startDate);
  const paragraphs = letterBody
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/65 backdrop-blur-sm p-4 sm:p-6 transition-all duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="love-letter-heading"
      onClick={onClose}
    >
      {/* Stationery Love Letter Card (Taller Landscape) */}
      <div
        className="relative w-full rounded-2xl shadow-[0_28px_75px_rgba(15,4,25,0.75),0_10px_25px_rgba(15,4,25,0.45)] border border-[#FFD0E2]/50 overflow-hidden"
        style={{
          aspectRatio: '1600 / 1320',
          maxWidth: 'min(92vw, 960px, calc(88vh * 1600 / 1320))',
          backgroundImage: `url(${resolveAssetUrl('/assets/love_letter_paper_landscape.webp')})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#FCF6F1',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="paper-scroll absolute inset-x-[8.5%] inset-y-[9.8%] overflow-y-auto flex flex-col px-[5%] sm:px-[5.5%] py-[1.5%]">
          {/* Header Typography in exact Richford Bold font matching user's reference */}
          <header className="text-center select-none pt-0.5">
            <h2
              id="love-letter-heading"
              className="font-richford font-normal text-[#221424] leading-tight select-none"
              style={{ fontSize: `${letterHeaderFontSize}px` }}
            >
              {letterHeader || 'My love'}
            </h2>

            {/* Couple metadata & title subtitle */}
            <div
              className="font-revival mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[#634E5F]"
              style={{ fontSize: `${letterMetaFontSize}px` }}
            >
              <span>
                {[partnerA, partnerB].map((name) => name.trim()).filter(Boolean).join(' & ') ||
                  'Đôi mình'}
              </span>
              <span>·</span>
              <span>{totalDays.toLocaleString('vi-VN')} ngày</span>
              {startDate && (
                <>
                  <span>·</span>
                  <span>Từ {formatVietnameseDate(startDate)}</span>
                </>
              )}
            </div>

            {letterTitle && letterTitle.toLowerCase() !== 'love' && (
              <p
                className="font-revival mt-1.5 text-[#3A2737]"
                style={{ fontSize: `${letterTitleFontSize}px` }}
              >
                {letterTitle.replace(/^["“'”]+|["“'”]+$/g, '')}
              </p>
            )}
          </header>

          {/* Letter Body Paragraphs strictly inside cream area, no overflow onto pink border */}
          <div
            className="font-revival my-2.5 sm:my-3 space-y-2.5 text-[#2F2131] text-left pb-1"
            style={{
              fontSize: `${letterFontSize}px`,
              lineHeight: 1.65,
            }}
          >
            {paragraphs.length > 0 ? (
              paragraphs.map((text, idx) => <p key={idx}>{text}</p>)
            ) : (
              <p className="font-revival text-[#735C6D] text-center">
                Bạn có thể viết lời nhắn yêu thương của riêng hai mình trong mục Tùy chỉnh.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Hint to return to 3D Space */}
      <p className="mt-3 text-center text-xs tracking-wider text-pink-100/70 select-none drop-shadow">
        Nhấp bên ngoài để quay lại không gian 3D (hoặc nhấn phím Esc)
      </p>
    </div>
  );
}
