import { b as useActor, d as useQuery, e as useQueryClient, f as useMutation, g as createActor } from "./index-CX4NpX9J.js";
function useSurahs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["surahs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSurahs();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 60
    // 1h — Quran text doesn't change
  });
}
function useAyahs(surahNumber) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["ayahs", surahNumber == null ? void 0 : surahNumber.toString()],
    queryFn: async () => {
      if (!actor || surahNumber === void 0) return [];
      return actor.getAyahs(surahNumber);
    },
    enabled: !!actor && !isFetching && surahNumber !== void 0,
    staleTime: 1e3 * 60 * 60
  });
}
function useBookmark() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["bookmark"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBookmark();
    },
    enabled: !!actor && !isFetching
  });
  const mutation = useMutation({
    mutationFn: async (bookmark) => {
      if (!actor) throw new Error("No actor");
      await actor.setBookmark(bookmark);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmark"] });
    }
  });
  return {
    bookmark: query.data ?? null,
    isLoading: query.isLoading,
    setBookmark: mutation.mutate,
    isSaving: mutation.isPending
  };
}
export {
  useBookmark as a,
  useAyahs as b,
  useSurahs as u
};
