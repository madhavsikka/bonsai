import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LeavesService } from "@/client/sdk.gen"
import { BlockList, type LeafUpdate } from "@/client/types.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for updating existing leaves using the LeavesService.
 * 
 * @returns Object containing the updateLeaf mutation function and related states
 */
export const useUpdateLeaf = () => {
  const queryClient = useQueryClient()
  const showToast = useCustomToast()

  const mutation = useMutation({
    mutationFn: ({ id, data, blocks }: { id: string; data: LeafUpdate; blocks: BlockList }) =>
      LeavesService.updateLeaf({ id, requestBody: { leaf_in: data, blocks } }),

    onSuccess: () => {
      showToast("Success!", "Leaf updated successfully.", "success")
    },

    onError: (err: ApiError) => {
      handleError(err, showToast)
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["leaves"] })
      queryClient.invalidateQueries({ queryKey: ["leaf"] })
    },
  })

  return {
    updateLeaf: mutation.mutate,
    isSubmitting: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
    data: mutation.data,
  }
}
