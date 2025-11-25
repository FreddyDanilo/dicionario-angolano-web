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

type Review = {
  author: string;
  rating: number;
  comment: string;
};

type Props = {
  reviews: Review[];
};

export function ReviewsCarousel({ reviews }: Props) {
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

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={`transition-all duration-300 ${
              i < rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="relative w-full">
      <div className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40 backdrop-blur-sm transition-all duration-500">
        <div className="absolute inset-0 opacity-[0.02]" />

        <div className="absolute -top-4 -right-4 text-blue-100/60 transition-all duration-700 group-hover:scale-110 group-hover:text-blue-200/80">
          <Quote size={80} />
        </div>

        <div className="relative z-10 p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="transform transition-all duration-500 group-hover:scale-105">
              {renderStars(reviews[currentIndex].rating)}
            </div>

            <button
              onClick={toggleAutoPlay}
              className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all duration-300 hover:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none md:text-sm"
              aria-label={
                isAutoPlaying
                  ? "Pausar rotação automática"
                  : "Iniciar rotação automática"
              }
            >
              {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span className="hidden sm:inline">
                {isAutoPlaying ? "Pausar" : "Reproduzir"}
              </span>
            </button>
          </div>

          <div
            className={`transition-all duration-300 ease-out ${
              isAnimating
                ? "translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <blockquote className="mb-6 text-base leading-relaxed text-gray-700 md:text-lg">
              <span className="text-blue-600/80">&ldquo;</span>
              {reviews[currentIndex].comment}
              <span className="text-blue-600/80">&rdquo;</span>
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-semibold text-gray-800 md:text-lg">
                  {reviews[currentIndex].author}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  disabled={isAnimating}
                  className="group/btn rounded-full bg-white p-2.5 text-gray-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-50 md:p-3"
                  aria-label="Avaliação anterior"
                >
                  <ChevronLeft
                    size={20}
                    className="transition-transform duration-300 group-hover/btn:-translate-x-0.5"
                  />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={isAnimating}
                  className="group/btn rounded-full bg-white p-2.5 text-gray-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-50 md:p-3"
                  aria-label="Próxima avaliação"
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
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 ease-out"
            style={{
              width: `${((currentIndex + 1) / reviews.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isAnimating}
            className={`relative h-3 w-3 rounded-full transition-all duration-300 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:cursor-not-allowed ${
              index === currentIndex
                ? "bg-blue-600"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Ir para avaliação ${index + 1}`}
          >
            {index === currentIndex && (
              <div className="absolute inset-0 animate-ping rounded-full bg-blue-600 opacity-75" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-3 text-center">
        <span className="text-sm font-medium text-gray-600 tabular-nums">
          <span className="text-blue-600">{currentIndex + 1}</span>
          <span className="mx-1 text-gray-400">/</span>
          <span>{reviews.length}</span>
          <span className="ml-2 text-gray-500">avaliações</span>
        </span>
      </div>
    </div>
  );
}
