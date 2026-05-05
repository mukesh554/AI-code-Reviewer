import { useState, useCallback } from 'react'
import type { ReviewState, ReviewSummary, Language } from '../types'

const SYSTEM_PROMPT = `You are an expert senior software engineer conducting a thorough code review.
Analyze the provided code and return ONLY a valid JSON object (no markdown, no backticks) with this exact structure:
{
  "score": <number 0-100>,
  "verdict": "<one sentence overall verdict>",
  "issues": [
    {
      "id": "<unique string>",
      "severity": "<critical|warning|suggestion>",
      "line": <optional line number>,
      "title": "<short title>",
      "description": "<detailed explanation>",
      "suggestion": "<how to fix it>"
    }
  ],
  "positives": ["<thing done well>", ...],
  "overallSuggestion": "<most important improvement>"
}

Be specific, actionable, and constructive. Focus on: bugs, performance, security, readability, best practices.`

export function useCodeReview() {
  const [state, setState] = useState<ReviewState>({
    status: 'idle',
    result: null,
    error: null,
  })

  const reviewCode = useCallback(async (code: string, language: Language, apiKey: string) => {
    if (!code.trim()) return
    if (!apiKey.trim()) {
      setState({ status: 'error', result: null, error: 'Please enter your Anthropic API key.' })
      return
    }

    setState({ status: 'loading', result: null, error: null })

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: 'user',
              content: `Review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``,
            },
          ],
        }),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err?.error?.message || `API error: ${response.status}`)
      }

      const data = await response.json()
      const text = data.content?.[0]?.text || ''

      // Strip any accidental markdown fences
      const clean = text.replace(/```json|```/g, '').trim()
      const result: ReviewSummary = JSON.parse(clean)

      setState({ status: 'success', result, error: null })
    } catch (err) {
      setState({
        status: 'error',
        result: null,
        error: err instanceof Error ? err.message : 'Something went wrong',
      })
    }
  }, [])

  const reset = useCallback(() => {
    setState({ status: 'idle', result: null, error: null })
  }, [])

  return { state, reviewCode, reset }
}
