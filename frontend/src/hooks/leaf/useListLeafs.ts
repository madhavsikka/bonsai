import { useQuery, useQueryClient } from "@tanstack/react-query"
import { LeavesService } from "@/client/sdk.gen"

/**
 * The number of items to fetch per page.
 */
const PER_PAGE = 5

/**
 * Constructs a query configuration object for fetching paginated leaves.
 * 
 * @param page - The current page number.
 * @returns An object containing the query configuration.
 */
function getLeavesQueryOptions({ page }: { page: number }) {
  return {
    queryFn: () =>
      LeavesService.readLeaves({ skip: (page - 1) * PER_PAGE, limit: PER_PAGE }),
    queryKey: ["leaves", { page }],
  }
}

/**
 * A React Query hook that fetches and returns paginated leaves.
 * 
 * @param page - The current page number.
 * @returns Object containing the query result and pagination helpers.
 */
export function useListLeafs(page: number) {
  const queryClient = useQueryClient()

  const {
    data: leaves,
    isPending,
    isPlaceholderData,
  } = useQuery({
    ...getLeavesQueryOptions({ page }),
    placeholderData: (prevData) => prevData,
  })

  // Calculate total pages based on the count from the API
  const totalPages = leaves ? Math.ceil(leaves.count / PER_PAGE) : 0

  // Determine if there are more pages using the total count
  const hasNextPage = page < totalPages
  const hasPreviousPage = page > 1

  // Prefetch next page
  if (hasNextPage) {
    queryClient.prefetchQuery(getLeavesQueryOptions({ page: page + 1 }))
  }

  return {
    leaves,
    isPending,
    isPlaceholderData,
    hasNextPage,
    hasPreviousPage,
    totalPages,
  }
}
