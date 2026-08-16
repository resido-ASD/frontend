interface ApiErrorLike {
  response?: {
    status?: number
    data?: {
      detail?: unknown
    }
  }
}

export const getApiErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  const apiError = error as ApiErrorLike
  const detail = apiError?.response?.data?.detail

  if (typeof detail === 'string' && detail.trim()) {
    return detail
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}

export const getApiErrorStatus = (error: unknown): number | undefined => {
  const apiError = error as ApiErrorLike
  return apiError?.response?.status
}