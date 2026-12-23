import { useState } from "react";
import { User } from "lucide-react";

function initials(name) {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return null;
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Foto circular; sem foto (ou se ela falhar ao carregar), mostra as iniciais.
// Sem foto e sem nome, um ícone neutro de pessoa (nunca "?").
export default function ProfileAvatar({ src, name, size = 96 }) {
  // Guarda qual URL falhou: trocar a foto volta a tentar sem precisar de effect.
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = src && failedSrc !== src;

  return (
    <div
      aria-hidden="true"
      data-clarity-mask="True"
      className="ph-no-capture" // foto e iniciais fora das gravações (ver Private.jsx)
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--surface-terciary)",
        color: "var(--text-primary)",
        fontSize: size * 0.36,
        fontWeight: "var(--font-weight-bold)",
      }}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(src)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        initials(name) ?? <User size={size * 0.45} strokeWidth={1.75} style={{ color: "var(--text-secondary)" }} />
      )}
    </div>
  );
}
