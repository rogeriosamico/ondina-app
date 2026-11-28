import { supabase } from "./supabase";

// Alerta "me avisa quando der Bom": aberto para todo mundo com conta.
// O envio acontece no ondina-api (GET /alerts/run, Vercel Cron às 19h de Brasília).

// Disparado quando alertas mudam fora do botão (ex.: alerta ligado logo depois do login).
export const ALERTS_CHANGED = "ondina:alerts-changed";

const PENDING_KEY = "pending_alerts";

export function addPendingAlert(beachName) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch { list = []; }
  localStorage.setItem(PENDING_KEY, JSON.stringify([...new Set([...list, beachName])]));
}

// Liga os alertas pedidos antes do login.
export async function applyPendingAlerts(user) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch { list = []; }
  if (!list.length) return [];
  localStorage.removeItem(PENDING_KEY);
  const { error } = await supabase
    .from("alerts")
    .upsert(list.map((beach_name) => ({ user_id: user.id, beach_name })), {
      onConflict: "user_id,beach_name",
      ignoreDuplicates: true,
    });
  if (error) throw error;
  return list;
}

export async function hasAlert(userId, beachName) {
  const { data, error } = await supabase
    .from("alerts")
    .select("id")
    .eq("user_id", userId)
    .eq("beach_name", beachName)
    .maybeSingle();
  if (error) throw error;
  return Boolean(data);
}

export async function addAlert(userId, beachName) {
  const { error } = await supabase.from("alerts").insert({ user_id: userId, beach_name: beachName });
  if (error) throw error;
}

export async function removeAlert(userId, beachName) {
  const { error } = await supabase
    .from("alerts")
    .delete()
    .eq("user_id", userId)
    .eq("beach_name", beachName);
  if (error) throw error;
}

export async function listAlerts(userId) {
  const { data, error } = await supabase
    .from("alerts")
    .select("beach_name, created_at, last_sent_for")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}
