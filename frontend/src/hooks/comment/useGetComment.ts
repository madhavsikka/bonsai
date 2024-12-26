import { useQuery } from "@tanstack/react-query"
import { CommentsService } from "@/client/sdk.gen"

export function useGetComment(id: string) {
    return useQuery({
        queryKey: ["comment", id],
        queryFn: () => CommentsService.readComment({ id }),
        enabled: Boolean(id),
    })
} 