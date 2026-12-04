interface Props {
  value: string;
  size: number;
}

export function pluralize({ value, size }: Props) {
  const plural = size > 1 ? "s" : "";
  return value + plural;
}
