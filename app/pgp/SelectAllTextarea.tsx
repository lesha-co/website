"use client";

export function SelectAllTextarea({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <textarea
      readOnly
      value={value}
      rows={value.split("\n").length}
      spellCheck={false}
      className={className}
      onFocus={(e) => e.currentTarget.select()}
      onClick={(e) => e.currentTarget.select()}
    />
  );
}
