export type Language = 'typescript' | 'javascript' | 'python' | 'java' | 'css' | 'html'

export type Severity = 'critical' | 'warning' | 'suggestion' | 'praise'

export interface ReviewIssue {
  id: string
  severity: Severity
  line?: number
  title: string
  description: string
  suggestion?: string
}

export interface ReviewSummary {
  score: number // 0-100
  verdict: string
  issues: ReviewIssue[]
  positives: string[]
  overallSuggestion: string
}

export interface ReviewState {
  status: 'idle' | 'loading' | 'success' | 'error'
  result: ReviewSummary | null
  error: string | null
}

export interface CodeSnippet {
  id: string
  label: string
  language: Language
  code: string
}
