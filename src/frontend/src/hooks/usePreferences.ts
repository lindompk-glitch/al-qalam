import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { createActor } from "../backend";
import type { Preferences } from "../types";

const LS_KEY = "alqalam_prefs";

function getLocalPrefs(): Preferences {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        darkMode?: boolean;
        fontSize?: number;
      };
      return {
        darkMode: parsed.darkMode ?? true,
        fontSize: BigInt(parsed.fontSize ?? 2),
      };
    }
  } catch {
    // ignore
  }
  return { darkMode: true, fontSize: BigInt(2) };
}

function saveLocalPrefs(prefs: Preferences) {
  try {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({
        darkMode: prefs.darkMode,
        fontSize: Number(prefs.fontSize),
      }),
    );
  } catch {
    // ignore
  }
}

export function usePreferences() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const { data: preferences, isLoading } = useQuery<Preferences>({
    queryKey: ["preferences"],
    queryFn: async () => {
      if (!actor) return getLocalPrefs();
      try {
        const prefs = await actor.getPreferences();
        saveLocalPrefs(prefs);
        return prefs;
      } catch {
        return getLocalPrefs();
      }
    },
    placeholderData: getLocalPrefs(),
    enabled: !isFetching,
  });

  const mutation = useMutation({
    mutationFn: async (prefs: Preferences) => {
      saveLocalPrefs(prefs);
      if (actor) {
        await actor.setPreferences(prefs);
      }
    },
    onMutate: async (prefs) => {
      await queryClient.cancelQueries({ queryKey: ["preferences"] });
      queryClient.setQueryData<Preferences>(["preferences"], prefs);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["preferences"] });
    },
  });

  // Apply dark mode class to <html>
  useEffect(() => {
    const isDark = preferences?.darkMode ?? true;
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [preferences?.darkMode]);

  return {
    preferences: preferences ?? getLocalPrefs(),
    isLoading,
    setPreferences: mutation.mutate,
    isSaving: mutation.isPending,
  };
}
