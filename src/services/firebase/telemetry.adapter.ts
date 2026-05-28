import type { ITelemetry } from '@/interfaces/core'

export function createFirebaseTelemetryAdapter(enabled: boolean): ITelemetry {
  return {
    track: (eventName, payload) => {
      if (!enabled) {
        return
      }

      console.info('[telemetry]', eventName, payload)
    },
  }
}
