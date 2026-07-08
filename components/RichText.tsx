import Link from "next/link";

export default function RichText({ text }: { text: string }) {
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    if (href.startsWith("http")) {
      parts.push(
        <a
          key={key++}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
        >
          {label}
        </a>
      );
    } else {
      parts.push(
        <Link
          key={key++}
          href={href}
          className="text-charcoal underline decoration-sage decoration-2 underline-offset-2 hover:text-slate"
        >
          {label}
        </Link>
      );
    }
    lastIndex = linkPattern.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
