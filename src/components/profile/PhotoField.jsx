import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import ProfileAvatar from "@/components/profile/ProfileAvatar";
import { uploadAvatar, AVATAR_ERROR_MESSAGES } from "@/lib/profile";

// Avatar + "Trocar foto". O upload acontece ao escolher o arquivo; quem chama recebe a URL.
export default function PhotoField({ userId, src, name, onUploaded }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    e.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadAvatar(userId, file);
      onUploaded(url);
    } catch (err) {
      setError(AVATAR_ERROR_MESSAGES[err.kind] ?? AVATAR_ERROR_MESSAGES.upload);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--spacing-sm)" }}>
      <ProfileAvatar src={src} name={name} size={96} />
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
      <Button
        type="button"
        variant="ghost"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="h-[var(--touch-target)] text-[var(--text-primary)] underline underline-offset-4"
      >
        {uploading ? "Enviando…" : "Trocar foto"}
      </Button>
      {error && (
        <p role="alert" className="text-token-body" style={{ color: "var(--text-secondary)", margin: 0, textAlign: "center" }}>
          {error}
        </p>
      )}
    </div>
  );
}
