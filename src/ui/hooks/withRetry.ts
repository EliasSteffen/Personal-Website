export function isRetryableLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return true
  }

  const message = error.message.toLowerCase()
  if (message.includes('invalid') || message.includes('validation')) {
    return false
  }

  return true
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: {
    maxAttempts?: number
    delayMs?: number
    shouldRetry?: (error: unknown) => boolean
  } = {},
): Promise<T> {
  const maxAttempts = options.maxAttempts ?? 3
  const delayMs = options.delayMs ?? 1000
  const shouldRetry = options.shouldRetry ?? isRetryableLoadError

  let lastError: unknown

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error: unknown) {
      lastError = error
      if (attempt === maxAttempts || !shouldRetry(error)) {
        throw error
      }
      await new Promise((resolve) => window.setTimeout(resolve, delayMs))
    }
  }

  throw lastError
}
