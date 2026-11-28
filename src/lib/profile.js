import { supabase } from "./supabase";

// "Ainda não sei" não combina com as outras: escolher uma desmarca a outra.
export const BOARD_EXCLUSIVE = ["unknown"];

export const BOARD_OPTIONS = [
  { value: "longboard", label: "Longboard" },
  { value: "funboard", label: "Funboard" },
  { value: "shortboard", label: "Pranchinha" },
  { value: "bodyboard", label: "Bodyboard" },
  { value: "unknown", label: "Ainda não sei" },
];

// Nível no surf: 7 categorias, cada uma com um marco da evolução (pesquisa em escolas de surf:
// Surf Maroc, Surf Simply, Lapoint). O tempo de surf é outra pergunta (EXPERIENCE_OPTIONS).
export const LEVEL_OPTIONS = [
  { value: "first_timer", label: "Estreante", description: "Nunca surfei ou tô nas primeiras aulas." },
  { value: "beginner", label: "Iniciante", description: "Pego onda na espuma." },
  { value: "progressing", label: "Em evolução", description: "Tô começando a pegar onda verde." },
  { value: "intermediate", label: "Intermediário", description: "Passo a arrebentação e faço curvas." },
  { value: "consistent", label: "Consistente", description: "Ligo as curvas e gero velocidade." },
  { value: "advanced", label: "Avançado", description: "Faço manobras e encaro mar grande." },
  { value: "expert", label: "Expert", description: "Surfo qualquer mar." },
];

export const EXPERIENCE_OPTIONS = [
  { value: "lt1", label: "Tô começando" },
  { value: "1to3", label: "1 a 3 anos" },
  { value: "3to10", label: "3 a 10 anos" },
  { value: "gt10", label: "Mais de 10 anos" },
];

const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
const AVATAR_SIZE = 512;

// Perfil sem linha no banco = perfil vazio ({}), não erro.
export async function getProfile(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data ?? {};
}

export async function saveProfile(userId, patch) {
  const { data, error } = await supabase
    .from("profiles")
    .upsert({ id: userId, ...patch, updated_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export function needsOnboarding(profile) {
  return !profile?.onboarded_at && !profile?.skipped_at;
}

// Nome e foto: o que o usuário salvou > o que veio do Google.
export function googleName(user) {
  return user?.user_metadata?.full_name || user?.user_metadata?.name || "";
}

export function displayName(profile, user) {
  return profile?.name || googleName(user) || user?.email?.split("@")[0] || "";
}

export function displayAvatar(profile, user) {
  return profile?.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null;
}

export class AvatarError extends Error {
  constructor(kind) {
    super(kind);
    this.kind = kind; // "invalid" | "upload"
  }
}

// Recorta em quadrado (centro), reduz para 512px e converte para JPEG.
async function toSquareJpeg(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new AvatarError("invalid");
  }
  const side = Math.min(bitmap.width, bitmap.height);
  const size = Math.min(side, AVATAR_SIZE);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  canvas.getContext("2d").drawImage(
    bitmap,
    (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side,
    0, 0, size, size,
  );
  bitmap.close?.();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new AvatarError("invalid");
  return blob;
}

export async function uploadAvatar(userId, file) {
  if (!file?.type?.startsWith("image/") || file.size > AVATAR_MAX_BYTES) {
    throw new AvatarError("invalid");
  }
  const blob = await toSquareJpeg(file);
  const path = `${userId}.jpg`;
  const { error } = await supabase.storage
    .from("avatars")
    .upload(path, blob, { upsert: true, contentType: "image/jpeg" });
  if (error) throw new AvatarError("upload");
  const { data } = supabase.storage.from("avatars").getPublicUrl(path);
  // O arquivo tem sempre o mesmo nome: o parâmetro evita a foto antiga em cache.
  return `${data.publicUrl}?v=${Date.now()}`;
}

export const AVATAR_ERROR_MESSAGES = {
  invalid: "Essa foto não rola. Usa JPG ou PNG de até 5 MB.",
  upload: "Não deu pra subir a foto. Tenta de novo.",
};
