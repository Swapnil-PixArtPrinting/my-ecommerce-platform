export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function paginateData<T>(
  data: T[],
  { page, limit, sortBy, sortOrder = 'asc' }: PaginationParams
): PaginatedResponse<T> {
  // Sort if needed
  if (sortBy) {
    data.sort((a, b) => {
      const valueA = (a as any)[sortBy];
      const valueB = (b as any)[sortBy];
      return sortOrder === 'asc' 
        ? valueA > valueB ? 1 : -1
        : valueA < valueB ? 1 : -1;
    });
  }

  // Calculate pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = data.slice(startIndex, endIndex);
  const total = data.length;
  const totalPages = Math.ceil(total / limit);

  return {
    data: paginatedData,
    total,
    page,
    limit,
    totalPages
  };
}
