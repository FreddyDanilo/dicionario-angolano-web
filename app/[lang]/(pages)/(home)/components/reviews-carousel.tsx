"use client";

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/context/language-context";
import { formatStoreDate } from "@/shared/helpers/store-date";
import type { StoreReview } from "../reviews";

type Props = {
  reviews: StoreReview[];
};

/**
 * Where a review was published.
 *
 * A quote is only as trustworthy as its source: naming the store (and showing
 * its mark) turns an anonymous testimonial into a verifiable one. Reviews are
 * copied verbatim from the store, so the low ratings are shown too.
 */
function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

function AppStoreIcon({ className }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.624 7.222c-.876 0-2.232-.996-3.66-.96-1.884.024-3.612 1.092-4.584 2.784-1.956 3.396-.504 8.412 1.404 11.172.936 1.344 2.04 2.856 3.504 2.808 1.404-.06 1.932-.912 3.636-.912 1.692 0 2.172.912 3.66.876 1.512-.024 2.472-1.368 3.396-2.724 1.068-1.56 1.512-3.072 1.536-3.156-.036-.012-2.94-1.128-2.976-4.488-.024-2.808 2.292-4.152 2.4-4.212-1.32-1.932-3.348-2.148-4.056-2.196-1.848-.144-3.396 1.008-4.26 1.008zm3.12-2.832c.78-.936 1.296-2.244 1.152-3.552-1.116.048-2.46.744-3.264 1.68-.72.828-1.344 2.16-1.176 3.444 1.236.096 2.508-.636 3.288-1.572z" />
    </svg>
  );
}

function SourceBadge({ source }: { source: StoreReview["source"] }) {
  const isPlay = source === "google-play";

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-gray-600">
      {isPlay ? (
        <GooglePlayIcon className="text-[#01875f]" />
      ) : (
        <AppStoreIcon className="text-[#0d96f6]" />
      )}
      <span>{isPlay ? "Google Play" : "App Store"}</span>
    </span>
  );
}

export function ReviewsCarousel({ reviews }: Props) {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isAutoPlaying || reviews.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying, reviews.length]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setTimeout(() => setIsAnimating(false), 300);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const review = reviews[currentIndex];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={`transition-all duration-300 ${
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
        <span className="sr-only">
          {t("home.about.review_rating").replace("{rating}", String(rating))}
        </span>
      </div>
    );
  };

  return (
    <div className="relative w-full">
      <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white via-gray-50/30 to-gray-50/40 backdrop-blur-sm transition-all duration-500">
        <div className="absolute inset-0 opacity-[0.02]" />

        <div className="absolute -top-4 -right-4 text-gray-100/60 transition-all duration-700 group-hover:scale-110 group-hover:text-gray-200/80">
          <Quote size={80} />
        </div>

        <div className="relative z-10 p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="transform transition-all duration-500 group-hover:scale-105">
              {renderStars(review.rating)}
            </div>

            <SourceBadge source={review.source} />
          </div>

          <div
            className={`transition-all duration-300 ease-out ${
              isAnimating
                ? "translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <blockquote className="mb-6 text-base leading-relaxed text-gray-700 md:text-lg">
              <span className="text-red-600/80">&ldquo;</span>
              {review.comment}
              <span className="text-red-600/80">&rdquo;</span>
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1">
                <p className="font-semibold text-gray-800 md:text-lg">
                  {review.author}
                </p>
                <time dateTime={review.date} className="text-sm text-gray-500">
                  {formatStoreDate(review.date, language)}
                </time>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleAutoPlay}
                  className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all duration-300 hover:bg-white focus:ring-2 focus:ring-yellow-500/20 focus:outline-none md:text-sm"
                  aria-label={
                    isAutoPlaying
                      ? t("home.about.reviews_pause_aria")
                      : t("home.about.reviews_play_aria")
                  }
                >
                  {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span className="hidden sm:inline">
                    {isAutoPlaying
                      ? t("home.about.reviews_pause")
                      : t("home.about.reviews_play")}
                  </span>
                </button>

                <button
                  onClick={prevSlide}
                  disabled={isAnimating}
                  className="group/btn rounded-full bg-white p-2.5 text-gray-600 transition-all duration-300 hover:bg-yellow-50 hover:text-yellow-600 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none disabled:opacity-50 md:p-3"
                  aria-label={t("home.about.previous_review")}
                >
                  <ChevronLeft
                    size={20}
                    className="transition-transform duration-300 group-hover/btn:-translate-x-0.5"
                  />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={isAnimating}
                  className="group/btn rounded-full bg-white p-2.5 text-gray-600 transition-all duration-300 hover:bg-yellow-50 hover:text-yellow-600 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none disabled:opacity-50 md:p-3"
                  aria-label={t("home.about.next_review")}
                >
                  <ChevronRight
                    size={20}
                    className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-200/50">
          <div
            className="h-full bg-linear-to-r from-yellow-500 to-red-500 transition-all duration-300 ease-out"
            style={{
              width: `${((currentIndex + 1) / reviews.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* 20 reviews is 20 dots: they have to wrap on narrow screens. */}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isAnimating}
            className={`relative h-3 w-3 rounded-full transition-all duration-300 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none disabled:cursor-not-allowed ${
              index === currentIndex
                ? "bg-yellow-600"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={t("home.about.go_to_review").replace(
              "{index}",
              String(index + 1),
            )}
          >
            {index === currentIndex && (
              <div className="absolute inset-0 animate-ping rounded-full bg-yellow-600 opacity-75" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-3 text-center">
        <span className="text-sm font-medium text-gray-600 tabular-nums">
          <span className="text-yellow-600">{currentIndex + 1}</span>
          <span className="mx-1 text-gray-400">/</span>
          <span>{reviews.length}</span>
          <span className="ml-2 text-gray-500">
            {t("home.about.reviews_count")}
          </span>
        </span>
      </div>
    </div>
  );
}
