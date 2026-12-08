import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { aboutJsonLd } from "@/lib/jsonLd";
import { ABOUT_TITLE, ABOUT_URL, ABOUT_HEADING, ABOUT_SECTIONS, CANONICAL_SENTENCE } from "@/lib/about";

export default function AboutPage() {
  const navigate = useNavigate();
  useDocumentMeta({ title: ABOUT_TITLE, description: CANONICAL_SENTENCE, canonical: ABOUT_URL, jsonLd: aboutJsonLd() });

  return (
    <div style={{ width: "100%", maxWidth: 680, margin: "0 auto", padding: "0 0 80px" }}>
      <Header variant="beach" title="Sobre" titleAs="p" onBack={() => navigate("/")} />
      <div className="flex flex-col gap-[var(--spacing-md)] p-[var(--spacing-md)] text-token-body text-[var(--text-primary)]">
        <h1 className="text-token-headline">{ABOUT_HEADING}</h1>
        <p>{CANONICAL_SENTENCE}</p>
        {ABOUT_SECTIONS.map(({ title, paragraphs, link }) => (
          <section key={title} className="flex flex-col gap-[var(--spacing-sm)] mt-[var(--spacing-md)]">
            <h2 className="text-token-headline">{title}</h2>
            {paragraphs.map((p) => <p key={p}>{p}</p>)}
            {link && (
              <Link to={link.to} className="inline-flex items-center min-h-[var(--touch-target)] underline">
                {link.label}
              </Link>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
