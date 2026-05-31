const TIMEOUT_PATTERN = /timed out/i

export function formatPortfolioLoadError(error: unknown): string {
  if (error instanceof Error && TIMEOUT_PATTERN.test(error.message)) {
    return 'This is taking longer than expected. Check your internet connection and try again.'
  }

  return "We couldn't load the site right now. Please try again in a moment."
}
