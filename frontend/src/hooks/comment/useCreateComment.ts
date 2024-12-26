import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CommentsService } from "@/client/sdk.gen"
import { type CommentCreate } from "@/client/types.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for creating new comments using the CommentsService.
 * 
 * @returns Object containing the createComment mutation function and related states
 */
export const useCreateComment = () => {
    const queryClient = useQueryClient()
    const showToast = useCustomToast()

    const mutation = useMutation({
        mutationFn: (data: CommentCreate) =>
            CommentsService.createComment({ requestBody: data }),

        onSuccess: () => {
            showToast("Success!", "Comment created successfully.", "success")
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
        createComment: mutation.mutate,
        isSubmitting: mutation.isPending,
        error: mutation.error,
        reset: mutation.reset,
        data: mutation.data,
    }
} 