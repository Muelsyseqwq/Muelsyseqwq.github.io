export interface ReadingStats {
  words: number;
  wordsFormatted: string;
  minutes: number;
}

/**
 * Estimates word/character count and reading duration for mixed Chinese,
 * English, LaTeX math, and source-code technical articles.
 */
export function getReadingStats(markdown: string | undefined): ReadingStats {
  if (!markdown) {
    return { words: 0, wordsFormatted: "0", minutes: 1 };
  }

  // Extract fenced code blocks separately so code lines don't inflate prose count.
  const codeBlocks: string[] = [];
  const prose = markdown
    .replace(/^---[\s\S]*?---\s*/, "")
    .replace(/```[\s\S]*?```/g, match => {
      codeBlocks.push(match);
      return " ";
    })
    .replace(/\$\$[\s\S]*?\$\$/g, " formula ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ");

  const cjkChars =
    prose.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g)?.length ?? 0;
  const latinWords =
    prose
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, " ")
      .match(/[A-Za-z0-9_]+(?:[-'][A-Za-z0-9_]+)*/g)?.length ?? 0;

  const codeTokens =
    codeBlocks
      .join(" ")
      .replace(/```[^\n]*\n?/g, " ")
      .match(/[A-Za-z0-9_]+/g)?.length ?? 0;

  const totalWords = cjkChars + latinWords + Math.round(codeTokens * 0.35);
  const rawMinutes = cjkChars / 320 + latinWords / 220 + codeTokens / 450;
  const minutes = Math.max(1, Math.ceil(rawMinutes));

  const wordsFormatted =
    totalWords >= 1000
      ? `${(totalWords / 1000).toFixed(1).replace(/\.0$/, "")}k`
      : String(totalWords);

  return {
    words: totalWords,
    wordsFormatted,
    minutes,
  };
}
