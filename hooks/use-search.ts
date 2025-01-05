import { ROUTES } from "@/constants/urls";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

interface Props {
  onSearchSubmit?: () => void;
}

export function useSearch({ onSearchSubmit }: Props) {
  const route = useRouter();

  const handleSearchFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const query = String(formData.get("query"));

    if (query.length >= 2) {
      form.reset();
      onSearchSubmit?.();
      route.push(ROUTES.word + `?query=${query}`);
    }
  };

  return { handleSearchFormSubmit };
}
