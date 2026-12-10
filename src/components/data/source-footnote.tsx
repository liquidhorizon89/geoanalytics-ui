import { cn } from "../../lib/cn";

export interface SourceFootnoteProps {
  /** Назва джерела: «OSM», «HDX / OCHA», «Власні дані». */
  source: string;
  href?: string;
  /** Дата стану даних, як її читають: «01.11.2026». */
  date?: string;
  /** Покриття: «82% громад». */
  coverage?: string;
  className?: string;
}

/** Рядок «Джерело · дата · покриття». Ставиться під кожним числом, легендою й таблицею. */
export function SourceFootnote({ source, href, date, coverage, className }: SourceFootnoteProps) {
  return (
    <p className={cn("type-caption text-fg-secondary", className)}>
      Джерело:{" "}
      {href ? (
        <a href={href} className="text-link hover:underline" target="_blank" rel="noreferrer">
          {source}
        </a>
      ) : (
        source
      )}
      {date && <> · станом на {date}</>}
      {coverage && <> · покриття {coverage}</>}
    </p>
  );
}
