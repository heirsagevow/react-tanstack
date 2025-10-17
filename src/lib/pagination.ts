import type {
  PaginationRequest,
  PaginationResponse,
} from "@/schemas/schema.pagination";

export function getPaginationResponse(
  pagination: PaginationRequest,
  totalRow: number
): PaginationResponse {
  let totalPage = 1;
  if (pagination.pageSize > 0) {
    totalPage = Math.ceil(totalRow / pagination.pageSize);
  }

  if (totalPage === 0) {
    totalPage = 1;
  }

  const hasMore = totalPage - pagination.page >= 1;

  return {
    totalRow,
    totalPage,
    page: pagination.page,
    pageSize: pagination.pageSize,
    hasMore,
    sortBy: pagination.sortBy,
    sortDirection: pagination.sortDirection,
  };
}
