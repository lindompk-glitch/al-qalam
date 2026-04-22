import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Ayah, Bookmark, Surah } from "../types";

// ── Surah list ─────────────────────────────────────────────────────────────
export function useSurahs() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Surah[]>({
    queryKey: ["surahs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSurahs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 60, // 1h — Quran text doesn't change
  });
}

// ── Ayahs for a surah ──────────────────────────────────────────────────────
export function useAyahs(surahNumber: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Ayah[]>({
    queryKey: ["ayahs", surahNumber?.toString()],
    queryFn: async () => {
      if (!actor || surahNumber === undefined) return [];
      return actor.getAyahs(surahNumber);
    },
    enabled: !!actor && !isFetching && surahNumber !== undefined,
    staleTime: 1000 * 60 * 60,
  });
}

// ── Bookmark ───────────────────────────────────────────────────────────────
export function useBookmark() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const query = useQuery<Bookmark | null>({
    queryKey: ["bookmark"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBookmark();
    },
    enabled: !!actor && !isFetching,
  });

  const mutation = useMutation({
    mutationFn: async (bookmark: Bookmark) => {
      if (!actor) throw new Error("No actor");
      await actor.setBookmark(bookmark);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmark"] });
    },
  });

  return {
    bookmark: query.data ?? null,
    isLoading: query.isLoading,
    setBookmark: mutation.mutate,
    isSaving: mutation.isPending,
  };
}
