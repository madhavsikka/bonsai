import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CommentsService } from "@/client/sdk.gen"
import { type CommentUpdate } from "@/client/types.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for updating existing comments using the CommentsService.
 * 
 * @returns Object containing the updateComment mutation function and related states
 */
export const useUpdateComment = () => {
    const queryClient = useQueryClient()
    const showToast = useCustomToast()

    const mutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: CommentUpdate }) =>
            CommentsService.updateComment({ id, requestBody: data }),

        onSuccess: () => {
            showToast("Success!", "Comment updated successfully.", "success")
        },

        onError: (err: ApiError) => {
            handleError(err, showToast)
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["comments"] })
            queryClient.invalidateQueries({ queryKey: ["comment"] })
        },
    })

    return {
        updateComment: mutation.mutate,
        isSubmitting: mutation.isPending,
        error: mutation.error,
        reset: mutation.reset,
        data: mutation.data,
    }
} 