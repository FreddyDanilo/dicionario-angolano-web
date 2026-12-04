import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  NewsletterFormData,
  newsletterSchema,
} from "@/domains/newsletter/domain/newsletter-schema";

import { subscribeToNewsletter } from "@/domains/newsletter/actions/newsletter.actions";

export function useNewsletterForm() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const handleSubscribe = async (data: NewsletterFormData) => {
    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      await subscribeToNewsletter(data);

      setIsSubscribed(true);
      reset();
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isSubscribed,
    isLoading,
    isSuccess,
    isError,
    register,
    handleSubmit,
    errors,
    handleSubscribe,
  };
}
