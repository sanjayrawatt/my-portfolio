import { useEffect, useState } from "react";

interface TypewriterOptions {
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
}

export function useTypewriter(
  words: readonly string[],
  { typeMs = 120, deleteMs = 60, holdMs = 2000 }: TypewriterOptions = {},
) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length] ?? "";

    if (!deleting && text === word) {
      const hold = setTimeout(() => setDeleting(true), holdMs);
      return () => clearTimeout(hold);
    }

    if (deleting && text === "") {
      const next = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => i + 1);
      }, 400);
      return () => clearTimeout(next);
    }

    const step = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? deleteMs : typeMs,
    );
    return () => clearTimeout(step);
  }, [text, deleting, wordIndex, words, typeMs, deleteMs, holdMs]);

  return text;
}
