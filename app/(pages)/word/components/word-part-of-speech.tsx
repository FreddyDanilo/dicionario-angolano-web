interface Props {
  pos: string;
}
export function WordPartOfSpeech({ pos }: Props) {
  return (
    <div className="grid gap-2">
      <h2 className="text-lg font-bold text-gray-700">Classe gramatical</h2>
      <p className="font-bold capitalize">{pos}</p>
    </div>
  );
}
