import { Star } from "lucide-react";

export function GoogleRating() {
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-soft ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-ink-200">
        <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
          <path
            fill="#FFC107"
            d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.2 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
          />
          <path
            fill="#FF3D00"
            d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.2 29.6 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.4 0 10.3-2.1 13.9-5.4l-6.4-5.4C29.5 35 26.9 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.6 39.6 16.3 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.4 5.4C41.7 35.5 44 30.2 44 24c0-1.3-.1-2.4-.4-3.5z"
          />
        </svg>
      </span>
      <div className="leading-tight">
        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-ink-900 dark:text-ink-50">
            4.9
          </span>
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>
        <p className="text-[10px] font-medium uppercase tracking-wider text-ink-500">
          Google · 12,480 reviews
        </p>
      </div>
    </div>
  );
}
