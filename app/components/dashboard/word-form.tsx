"use client";

import { addWord } from "@/actions/add-word";
import { editWord } from "@/actions/edit-word";
import { Word } from "@/interfaces/word";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { AudioRecorder } from "./audio-recorder";
import { uploadAudio } from "@/actions/upload-audio";
import { BasicDetails } from "./word-form/basic-details";
import { MeaningsList } from "./word-form/meanings-list";
import { TranslationsList } from "./word-form/translations-list";
import { ExamplesList } from "./word-form/examples-list";
import { MetadataFields } from "./word-form/metadata-fields";

type WordFormData = {
  word: string;
  syllables: string;
  author: string;
  partOfSpeech: string;
  means: { value: string }[];
  englishMeanings: { value: string }[];
  audio: string;
  description: string;
  isSensitive: boolean;
  examples: {
    withKey: string;
    withoutKey: string;
    translation: string;
  }[];
};

export function WordForm({ initialData }: { initialData?: Word }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [audioFile, setAudioFile] = useState<Blob | null>(null);
  const isEditing = !!initialData;

  const methods = useForm<WordFormData>({
    defaultValues: {
      word: initialData?.word || "",
      syllables: initialData?.syllables || "",
      author: initialData?.author || "",
      partOfSpeech: initialData?.["part-of-speech"] || "",
      means: initialData?.means?.map((m) => ({ value: m })) || [{ value: "" }],
      englishMeanings: initialData?.["english-meanings"]?.map((m) => ({
        value: m,
      })) || [{ value: "" }],
      audio: initialData?.audio || "",
      description: initialData?.description || "",
      isSensitive: initialData?.isSensitive || false,
      examples: initialData?.examples || [
        { withKey: "", withoutKey: "", translation: "" },
      ],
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
          author: data.author,
          "part-of-speech": data.partOfSpeech,
          means: data.means.map((m) => m.value).filter(Boolean),
          "english-meanings": data.englishMeanings
            .map((m) => m.value)
            .filter(Boolean),
          audio: audioFilename,
          description: data.description,
          isSensitive: data.isSensitive,
          examples: data.examples,
        });

        if (!result.success) throw new Error(result.message);
      } else {
        const result = await addWord({
          word: data.word,
          syllables: data.syllables,
          author: data.author,
          partOfSpeech: data.partOfSpeech,
          means: data.means.map((m) => m.value).filter(Boolean),
          englishMeanings: data.englishMeanings
            .map((m) => m.value)
            .filter(Boolean),
          audio: audioFilename,
          description: data.description,
          isSensitive: data.isSensitive,
          examples: data.examples,
        });

        if (!result.success) throw new Error(result.message);
      }

      router.push("/dashboard/words");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Erro ao salvar palavra");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid gap-6 rounded-xl border border-gray-200 bg-white p-6">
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
          <MeaningsList />
          <TranslationsList />
          <ExamplesList />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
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
