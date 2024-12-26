import { useQuery, useQueryClient } from "@tanstack/react-query"
import { CommentsService } from "@/client/sdk.gen"

/**
 * The number of items to fetch per page.
 */
const PER_PAGE = 5

/**
 * Constructs a query configuration object for fetching paginated comments.
 * 
 * @param page - The current page number.
 * @returns An object containing the query configuration.
 */
function getCommentsQueryOptions({ page }: { page: number }) {
    return {
        queryFn: () =>
            CommentsService.readComments({ skip: (page - 1) * PER_PAGE, limit: PER_PAGE }),
        queryKey: ["comments", { page }],
    }
}

/**
 * A React Query hook that fetches and returns paginated comments.
 * 
 * @param page - The current page number.
 * @returns Object containing the query result and pagination helpers.
 */
export function useListComments(page: number) {
    const queryClient = useQueryClient()

    const {
        data: comments,
        isPending,
        isPlaceholderData,
    } = useQuery({
        ...getCommentsQueryOptions({ page }),
        placeholderData: (prevData) => prevData,
    })

    // Calculate total pages based on the count from the API
    const totalPages = comments ? Math.ceil(comments.count / PER_PAGE) : 0

    // Determine if there are more pages using the total count
    const hasNextPage = page < totalPages
    const hasPreviousPage = page > 1

    // Prefetch next page
    if (hasNextPage) {
        queryClient.prefetchQuery(getCommentsQueryOptions({ page: page + 1 }))
    }

    return {
        comments,
        isPending,
        isPlaceholderData,
        hasNextPage,
        hasPreviousPage,
        totalPages,
    }
} 