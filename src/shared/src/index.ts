export type ClampWarning = { field: string; requested: number; applied: number }

export function clampNumber(
  value: number,
  bounds: { min: number; max: number; default: number },
  warnings: ClampWarning[],
  field?: string,
) {
  let applied = value
  if (value < bounds.min) {
    applied = bounds.min
    warnings.push({ field: field ?? 'unknown', requested: value, applied })
  } else if (value > bounds.max) {
    applied = bounds.max
    warnings.push({ field: field ?? 'unknown', requested: value, applied })
  }
  return applied
}

export function estimateTokenCount(text: string) {
  if (!text) return 0
  // simple heuristic: ~3 characters per token
  return Math.max(1, Math.ceil(text.length / 3))
}

export type DecisionPromptSession = {
  effectiveRules: Record<string, number>
  effectiveConfig: { snapshotIntervalMs?: number }
  strategicSummary?: string
  decisionHistory: Array<{
    status: string
    requestId: string
    validatedDecision: { params: Record<string, any> }
  }>
}

export type DecisionPromptSnapshot = {
  counts: Record<string, number>
  gameSummary?: Record<string, any>
}

export function buildDecisionPrompt(
  session: DecisionPromptSession,
  snapshot: DecisionPromptSnapshot,
  requestId: string,
  options?: { decisionTail?: number },
) {
  const tail = options?.decisionTail ?? 0
  const history = session.decisionHistory.filter((d) => d.status === 'accepted')
  const tailHistory = history.slice(-tail)

  let out = `requestId must equal: ${requestId}\n`
  tailHistory.forEach((h) => {
    const team = h.validatedDecision.params.team
    const count = h.validatedDecision.params.count
    out += `accepted ${h.requestId} (${team}:${count})\n`
  })
  return out
}
