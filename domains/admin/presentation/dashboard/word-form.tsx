"use client";

import { addWord } from "@/domains/dictionary/actions/word.actions";
import { editWord } from "@/domains/dictionary/actions/word.actions";
import { Word } from "@/domains/dictionary/domain/word";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/shared/ui/toast/toast-context";
import { z } from "zod";
import { AudioRecorder } from "./audio-recorder";
import { uploadAudio } from "@/infrastructure/actions/upload.actions";
import { BasicDetails } from "./word-form/basic-details";
import { MeaningsList } from "./word-form/meanings-list";
import { TranslationsList } from "./word-form/translations-list";
import { ExamplesList } from "./word-form/examples-list";
import { MetadataFields } from "./word-form/metadata-fields";
import { SynonymsList } from "./word-form/synonyms-list";
import { AntonymsList } from "./word-form/antonyms-list";
import { AuthorsList } from "./word-form/authors-list";
import { PartOfSpeechList } from "./word-form/part-of-speech-list";

type WordFormData = {
  word: string;
  syllables: string;
  author: { value: string }[];
  partOfSpeech: { value: string }[];
  meanings: { value: string }[];
  englishMeanings: { value: string }[];
  audio: string;
  description: string;
  isSensitive: boolean;
  examples: {
    angolan: string;
    portuguese: string;
    english: string;
  }[];
  synonyms: { value: string }[];
  antonyms: { value: string }[];
};

const WordFormSchema = z.object({
  word: z.string().min(2, "A palavra deve ter pelo menos 2 caracteres"),
  syllables: z.string().min(2, "As sílabas devem ter pelo menos 2 caracteres"),
  author: z.array(z.object({ value: z.string().min(3, "Mínimo 3 caracteres") })).min(1, "Obrigatório"),
  partOfSpeech: z.array(z.object({ value: z.string().min(3, "Mínimo 3 caracteres") })).min(1, "Obrigatório"),
  meanings: z.array(z.object({ value: z.string().min(3, "O significado deve ter pelo menos 3 caracteres") })).min(1, "Pelo menos um significado é obrigatório"),
  englishMeanings: z.array(z.object({ value: z.string().min(2, "A tradução deve ter pelo menos 2 caracteres") })).min(1, "Pelo menos uma tradução é obrigatória"),
  description: z.string(),
  isSensitive: z.boolean(),
  audio: z.string(),
  examples: z.array(z.object({
    angolan: z.string().min(5, "O exemplo deve ter pelo menos 5 caracteres"),
    portuguese: z.string().min(5, "O exemplo deve ter pelo menos 5 caracteres"),
    english: z.string().min(5, "A tradução deve ter pelo menos 5 caracteres"),
  })).min(1, "Pelo menos um exemplo é obrigatório"),
  synonyms: z.array(z.object({ value: z.string() })),
  antonyms: z.array(z.object({ value: z.string() })),
});

export function WordForm({ initialData }: { initialData?: Word }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [audioFile, setAudioFile] = useState<Blob | null>(null);
  const isEditing = !!initialData;
  const toast = useToast();

  const methods = useForm<WordFormData>({
    resolver: zodResolver(WordFormSchema),
    defaultValues: {
      word: initialData?.word || "",
      syllables: initialData?.syllables || "",
      author: initialData?.author?.map((a) => ({ value: a })) || [{ value: "" }],
      partOfSpeech: initialData?.partOfSpeech?.map((p) => ({ value: p })) || [{ value: "" }],
      meanings: initialData?.meanings?.map((m) => ({ value: m })) || [{ value: "" }],
      englishMeanings: initialData?.englishMeanings?.map((m) => ({
        value: m,
      })) || [{ value: "" }],
      audio: initialData?.audio || "",
      description: initialData?.description || "",
      isSensitive: initialData?.isSensitive || false,
      examples: initialData?.examples || [
        { angolan: "", portuguese: "", english: "" },
      ],
      synonyms: initialData?.synonyms?.map((m) => ({ value: m })) || [],
      antonyms: initialData?.antonyms?.map((m) => ({ value: m })) || [],
    },
  });

  const onSubmit = async (data: WordFormData) => {
    setIsSubmitting(true);
    try {
      let audioFilename = data.audio;

      if (audioFile) {
        const formData = new FormData();
        const filename = `${data.word.toLowerCase().replace(/[^a-z0-9]/g, "-")}.wav`;
        const file = new File([audioFile], filename, { type: "audio/wav" });
        formData.append("file", file);

        const uploadResult = await uploadAudio(formData);
        if (!uploadResult.success || !uploadResult.filename) {
          throw new Error("Falha ao fazer upload do áudio");
        }
        audioFilename = uploadResult.filename;
      }

      if (!isEditing && !audioFile) {
        throw new Error("É necessário gravar o áudio da pronúncia.");
      }

      if (isEditing && initialData) {
        const result = await editWord({
          originalWord: initialData.word,
          word: data.word,
          syllables: data.syllables,
          author: data.author.map((a) => a.value).filter(Boolean),
          partOfSpeech: data.partOfSpeech.map((p) => p.value).filter(Boolean),
          meanings: data.meanings.map((m) => m.value).filter(Boolean),
          englishMeanings: data.englishMeanings
            .map((m) => m.value)
            .filter(Boolean),
          audio: audioFilename,
          description: data.description,
          isSensitive: data.isSensitive,
          examples: data.examples,
          synonyms: data.synonyms.map((m) => m.value).filter(Boolean),
          antonyms: data.antonyms.map((m) => m.value).filter(Boolean),
        });

        if (!result.success) throw new Error(result.message);
      } else {
        const result = await addWord({
          word: data.word,
          syllables: data.syllables,
          author: data.author.map((a) => a.value).filter(Boolean),
          partOfSpeech: data.partOfSpeech.map((p) => p.value).filter(Boolean),
          meanings: data.meanings.map((m) => m.value).filter(Boolean),
          englishMeanings: data.englishMeanings
            .map((m) => m.value)
            .filter(Boolean),
          audio: audioFilename,
          description: data.description,
          isSensitive: data.isSensitive,
          examples: data.examples,
          synonyms: data.synonyms.map((m) => m.value).filter(Boolean),
          antonyms: data.antonyms.map((m) => m.value).filter(Boolean),
        });

        if (!result.success) throw new Error(result.message);
      }

      toast.success(isEditing ? "Palavra atualizada com sucesso!" : "Palavra adicionada com sucesso!");
      router.push("/dashboard/words");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "Erro ao salvar palavra");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid gap-6 rounded-xl border border-gray-100 bg-white p-6">
          <BasicDetails />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Áudio da Pronúncia
            </label>
            <AudioRecorder
              initialAudioUrl={initialData?.audio}
              onAudioReady={(blob) => {
                setAudioFile(blob);
              }}
              onReset={() => {
                setAudioFile(null);
              }}
            />
          </div>

          <MetadataFields />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AuthorsList />
            <PartOfSpeechList />
          </div>
          <MeaningsList />
          <TranslationsList />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SynonymsList />
            <AntonymsList />
          </div>
          <ExamplesList />
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Salvando...
              </>
            ) : (
              <>
                <Save size={20} />
                Salvar Palavra
              </>
            )}
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
