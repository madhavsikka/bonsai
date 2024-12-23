import { useQuery } from "@tanstack/react-query"
import { LeavesService } from "@/client/sdk.gen"

export function useGetLeaf(id: string) {
  return useQuery({
    queryKey: ["leaf", id],
    queryFn: () => LeavesService.readLeaf({ id }),
    enabled: Boolean(id),
  })
}

