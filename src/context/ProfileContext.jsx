import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { getProfile, saveProfile } from "@/lib/profile";

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  // status: "idle" (sem usuário) | "loading" | "ready" | "error"
  // loadedFor evita decidir com o perfil de outra sessão enquanto o novo carrega.
  const [state, setState] = useState({ profile: null, status: "idle", loadedFor: null });

  useEffect(() => {
    if (!userId) {
      setState({ profile: null, status: "idle", loadedFor: null });
      return;
    }
    let cancelled = false;
    setState({ profile: null, status: "loading", loadedFor: null });
    getProfile(userId)
      .then((profile) => { if (!cancelled) setState({ profile, status: "ready", loadedFor: userId }); })
      .catch(() => { if (!cancelled) setState({ profile: null, status: "error", loadedFor: userId }); });
    return () => { cancelled = true; };
  }, [userId]);

  const updateProfile = useCallback(async (patch) => {
    if (!userId) throw new Error("not authenticated");
    const saved = await saveProfile(userId, patch);
    setState({ profile: saved, status: "ready", loadedFor: userId });
    return saved;
  }, [userId]);

  const isCurrent = Boolean(userId) && state.loadedFor === userId;

  return (
    <ProfileContext.Provider
      value={{
        profile: isCurrent ? state.profile : null,
        status: userId && !isCurrent ? "loading" : state.status,
        updateProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
