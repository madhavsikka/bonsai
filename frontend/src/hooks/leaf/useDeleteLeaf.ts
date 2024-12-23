import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LeavesService } from "@/client/sdk.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for deleting leaves using the LeavesService.
 * 
 * @returns Object containing the deleteLeaf mutation function and related states
 */
export const useDeleteLeaf = () => {
  const queryClient = useQueryClient()
  const showToast = useCustomToast()

  const mutation = useMutation({
    mutationFn: (id: string) =>
      LeavesService.deleteLeaf({ id }),

    onSuccess: () => {
      showToast("Success!", "Leaf deleted successfully.", "success")
    },

    onError: (err: ApiError) => {
      handleError(err, showToast)
    },

    onSettled: () => {
      // Invalidate and refetch leaves queries after mutation
      queryClient.invalidateQueries({ queryKey: ["leaves"] })
    },
  })

  return {
    deleteLeaf: mutation.mutate,
    isSubmitting: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
  }
}
