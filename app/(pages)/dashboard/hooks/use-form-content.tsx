import { ChangeEvent, KeyboardEvent, useRef, useState } from "react";
import { UseFormSetValue, Path, FieldValues } from "react-hook-form";

export function useFormContent<T extends FieldValues>(
  setValue: UseFormSetValue<T>,
  fieldName: Path<T>,
  initialValue: string,
) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [history, setHistory] = useState<string[]>([initialValue]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const updateHistory = (newValue: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newValue);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const previousIndex = historyIndex - 1;
      setHistoryIndex(previousIndex);
      setValue(fieldName, history[previousIndex] as T["content"]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setValue(fieldName, history[nextIndex] as T["content"]);
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>,
    value: string,
  ) => {
    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "b" || event.key === "i")
    ) {
      event.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selectedText = value.substring(start, end);

      if (selectedText) {
        const tag = event.key === "b" ? "b" : "i";
        const newText = `${value.substring(0, start)}<${tag}>${selectedText}</${tag}>${value.substring(end)}`;

        updateHistory(newText);
        setValue(fieldName, newText as T["content"]);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd =
            start + tag.length + 2;
        }, 0);
      }
    } else if ((event.ctrlKey || event.metaKey) && event.key === "z") {
      event.preventDefault();
      undo();
    } else if ((event.ctrlKey || event.metaKey) && event.key === "y") {
      event.preventDefault();
      redo();
    } else if (event.altKey && event.key === "a") {
      event.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selectedText = value.substring(start, end);

      if (selectedText) {
        const linkTemplate = `<b><a href="" target="_blank">${selectedText}</a></b>`;
        const newText = `${value.substring(0, start)}${linkTemplate}${value.substring(end)}`;

        updateHistory(newText);
        setValue(fieldName, newText as T["content"]);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 12;
        }, 0);
      }
    }
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = event.target.value;
    updateHistory(newValue);
    setValue(fieldName, newValue as T["content"]);
  };

  return {
    textareaRef,
    handleKeyDown,
    handleChange,
  };
}
