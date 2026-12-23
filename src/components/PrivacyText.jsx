import RecordingToggle from "@/components/RecordingToggle";
import { PRIVACY_UPDATED, PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_CONTACT } from "@/lib/privacy";

// O e-mail de contato no meio do texto vira link.
function Text({ children }) {
  const [before, after] = children.split(PRIVACY_CONTACT);
  if (after === undefined) return children;
  return <>{before}<a href={`mailto:${PRIVACY_CONTACT}`} className="underline">{PRIVACY_CONTACT}</a>{after}</>;
}

// Corpo da política, sem o título: o mesmo na página /privacidade e no modal (PrivacyNote).
export default function PrivacyText() {
  return (
    <div className="flex flex-col gap-[var(--spacing-md)] text-token-body text-[var(--text-primary)]">
      <p style={{ color: "var(--text-secondary)" }}>Última atualização: {PRIVACY_UPDATED}</p>
      <p>{PRIVACY_INTRO}</p>
      {PRIVACY_SECTIONS.map(({ title, paragraphs = [], items = [], after = [], toggle }) => (
        <section key={title} className="flex flex-col gap-[var(--spacing-sm)] mt-[var(--spacing-md)]">
          <h2 className="text-token-headline">{title}</h2>
          {paragraphs.map((p) => <p key={p}><Text>{p}</Text></p>)}
          {items.length > 0 && (
            <ul className="m-0 flex list-disc flex-col gap-[var(--spacing-sm)] pl-[var(--spacing-md)]">
              {items.map(({ term, text }) => <li key={term}><strong>{term}:</strong> {text}</li>)}
            </ul>
          )}
          {after.map((p) => <p key={p}><Text>{p}</Text></p>)}
          {toggle === "recording" && <RecordingToggle />}
        </section>
      ))}
    </div>
  );
}
