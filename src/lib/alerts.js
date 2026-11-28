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

// Liga os alertas pedidos antes do login (religa se já existiam desligados).
export async function applyPendingAlerts(user) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch { list = []; }
  if (!list.length) return [];
  localStorage.removeItem(PENDING_KEY);
  const { error } = await supabase
    .from("alerts")
    .upsert(list.map((beach_name) => ({ user_id: user.id, beach_name, enabled: true })), {
      onConflict: "user_id,beach_name",
    });
  if (error) throw error;
  return list;
}

// Estado do alerta de uma praia: null (não existe), { enabled: true } ou { enabled: false }.
// Desligado continua na lista da página /alertas; só "Excluir" tira da lista.
export async function getAlert(userId, beachName) {
  const { data, error } = await supabase
    .from("alerts")
    .select("enabled")
    .eq("user_id", userId)
    .eq("beach_name", beachName)
    .maybeSingle();
  if (error) throw error;
  return data;
}

// Liga: cria o alerta ou religa um desligado.
export async function enableAlert(userId, beachName) {
  const { error } = await supabase
    .from("alerts")
    .upsert({ user_id: userId, beach_name: beachName, enabled: true }, { onConflict: "user_id,beach_name" });
  if (error) throw error;
}

// Desliga sem tirar da lista.
export async function disableAlert(userId, beachName) {
  const { error } = await supabase
    .from("alerts")
    .update({ enabled: false })
    .eq("user_id", userId)
    .eq("beach_name", beachName);
  if (error) throw error;
}

// Exclui da lista.
export async function deleteAlert(userId, beachName) {
  const { error } = await supabase
    .from("alerts")
    .delete()
    .eq("user_id", userId)
    .eq("beach_name", beachName);
  if (error) throw error;
}

// Volta um alerta excluído (o "Desfazer" do toast), com o mesmo estado de antes.
export async function restoreAlert(userId, beachName, enabled) {
  const { error } = await supabase
    .from("alerts")
    .upsert({ user_id: userId, beach_name: beachName, enabled }, { onConflict: "user_id,beach_name" });
  if (error) throw error;
}

export async function listAlerts(userId) {
  const { data, error } = await supabase
    .from("alerts")
    .select("beach_name, enabled, created_at, last_sent_for")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}
