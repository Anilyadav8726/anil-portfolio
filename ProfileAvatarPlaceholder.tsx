import { useRef, useState, type ChangeEvent } from 'react';
import { Camera, RotateCcw } from 'lucide-react';

export function ProfileAvatarPlaceholder() {
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomPhotoUrl(nextUrl);
  };

  const handleReset = () => {
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    setCustomPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="relative rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 flex flex-col justify-between h-full">
      {/* Subtle top lighting accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative aspect-square w-full max-w-[320px] mx-auto overflow-hidden rounded-xl border border-slate-800 bg-[#070B16] flex items-center justify-center">
        {customPhotoUrl ? (
          <img
            src={customPhotoUrl}
            alt="Anil Kumar Yadav portrait"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.18),rgba(124,58,237,0.08)_50%,transparent_75%)]"
            />
            <svg
              viewBox="0 0 180 180"
              className="relative h-40 w-40 text-slate-300"
              aria-label="Profile photo placeholder for Anil Kumar Yadav"
              role="img"
            >
              <defs>
                <linearGradient id="avatarRing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="url(#avatarRing)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                opacity="0.6"
              />
              <circle cx="90" cy="68" r="26" fill="rgba(59,130,246,0.14)" stroke="#60A5FA" strokeWidth="1.5" />
              <path
                d="M44 146 C44 118 64 104 90 104 C116 104 136 118 136 146"
                fill="rgba(139,92,246,0.12)"
                stroke="#8B5CF6"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <p className="relative mt-2 text-xs font-mono text-slate-400">
              Profile Photo Placeholder
            </p>
          </div>
        )}
      </div>

      {/* Bottom control & quick identity strip */}
      <div className="relative mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-100">Anil Kumar Yadav</p>
          <p className="text-xs text-slate-400">Kanpur, Uttar Pradesh · B.Tech CSE (AI &amp; ML)</p>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            id="profile-photo-upload"
            aria-label="Preview a custom profile photo"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>{customPhotoUrl ? 'Change Photo' : 'Add Photo'}</span>
          </button>
          {customPhotoUrl && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Reset profile photo to placeholder"
              title="Reset to placeholder"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
