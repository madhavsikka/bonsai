import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CommentsService } from "@/client/sdk.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for deleting comments using the CommentsService.
 * 
 * @returns Object containing the deleteComment mutation function and related states
 */
export const useDeleteComment = () => {
    const queryClient = useQueryClient()
    const showToast = useCustomToast()

    const mutation = useMutation({
        mutationFn: (id: string) =>
            CommentsService.deleteComment({ id }),

        onSuccess: () => {
            showToast("Success!", "Comment deleted successfully.", "success")
        },

        onError: (err: ApiError) => {
            handleError(err, showToast)
        },

        onSettled: () => {
            // Invalidate and refetch comments queries after mutation
            queryClient.invalidateQueries({ queryKey: ["comments"] })
        },
    })

    return {
        deleteComment: mutation.mutate,
        isSubmitting: mutation.isPending,
        error: mutation.error,
        reset: mutation.reset,
    }
} 
