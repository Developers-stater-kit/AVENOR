interface ConceptTagProps {
  text?: string;
  className?: string;
}

/**
 * Intentionally renders nothing so photography stays clean and unobstructed.
 */
export function ConceptTag({ text, className }: ConceptTagProps) {
  void text;
  void className;
  return null;
}
