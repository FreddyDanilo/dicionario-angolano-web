"use client";

import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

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

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`${
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium text-gray-600">
          {rating}/5
        </span>
      </div>
    );
  };

  return (
    <div className="relative">
      <div className="relative rounded-md border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
        <div className="absolute top-4 right-4 text-blue-200">
          <Quote size={32} />
        </div>

        <div className="z-10 grid gap-2">
          <div className="mb-4">
            {renderStars(reviews[currentIndex].rating)}
          </div>

          <blockquote className="text-sm text-gray-700 italic">
            &quot;{reviews[currentIndex].comment}&quot;
          </blockquote>

          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-800">
              {reviews[currentIndex].author}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="rounded-full bg-white p-2 text-gray-600 transition-shadow hover:text-blue-600"
                aria-label="Review anterior"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={nextSlide}
                className="rounded-full bg-white p-2 text-gray-600 transition-shadow hover:text-blue-600"
                aria-label="Próximo review"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 w-3 rounded-full transition-colors ${
              index === currentIndex
                ? "bg-blue-600"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Ir para review ${index + 1}`}
          />
        ))}
      </div>

      <div className="mt-2 text-center">
        <span className="text-sm text-gray-500">
          {currentIndex + 1} de {reviews.length} avaliações
        </span>
      </div>
    </div>
  );
}
