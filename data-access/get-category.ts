import { CATEGORIES } from "./get-categories";

interface Props {
  id: string | null;
}

export function getCategory({ id }: Props) {
  return { category: CATEGORIES.find((item) => item === id) };
}
