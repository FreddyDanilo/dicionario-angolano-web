interface Props {
  authors: string[];
}

export function WordAuthors({ authors }: Props) {
  return (
    <div className="grid gap-2">
      <h2 className="flex items-center gap-2 text-lg font-bold text-gray-700">
        Créditos
      </h2>

      <div className="grid gap-2 pl-4 font-bold">
        {authors.map((author, index) => (
          <p className="font-bold" key={index + author}>
            {author.trim()}
          </p>
        ))}
      </div>
    </div>
  );
}
