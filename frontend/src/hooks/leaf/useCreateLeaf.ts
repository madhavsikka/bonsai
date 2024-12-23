import { useMutation, useQueryClient } from "@tanstack/react-query"
import { LeavesService } from "@/client/sdk.gen"
import { type LeafCreate } from "@/client/types.gen"
import useCustomToast from "../useCustomToast"
import { handleError } from "@/utils"
import { ApiError } from "@/client"

/**
 * Hook for creating new leaves using the LeavesService.
 * 
 * @returns Object containing the createLeaf mutation function and related states
 */
export const useCreateLeaf = () => {
  const queryClient = useQueryClient()
  const showToast = useCustomToast()

  const mutation = useMutation({
    mutationFn: (data: LeafCreate) =>
      LeavesService.createLeaf({ requestBody: data }),

    onSuccess: () => {
      showToast("Success!", "Leaf created successfully.", "success")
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
    createLeaf: mutation.mutate,
    isSubmitting: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
    data: mutation.data,
  }
}
