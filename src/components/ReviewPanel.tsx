import React from 'react'
import type { ReviewSummary } from '../types'
import { ScoreRing } from './ScoreRing'
import { IssueCard } from './IssueCard'

interface ReviewPanelProps {
  result: ReviewSummary
  onReset: () => void
}

export const ReviewPanel: React.FC<ReviewPanelProps> = ({ result, onReset }) => {
  const critical = result.issues.filter(i => i.severity === 'critical')
  const warnings = result.issues.filter(i => i.severity === 'warning')
  const suggestions = result.issues.filter(i => i.severity === 'suggestion')

  return (
    <div className="review-panel">
      {/* Score header */}
      <div className="review-header">
        <div className="review-score-section">
          <ScoreRing score={result.score} />
          <div className="review-verdict-block">
            <h2 className="review-verdict">{result.verdict}</h2>
            <div className="issue-counts">
              {critical.length > 0 && <span className="count-chip chip-critical">🔴 {critical.length} Critical</span>}
              {warnings.length > 0 && <span className="count-chip chip-warning">🟡 {warnings.length} Warning</span>}
              {suggestions.length > 0 && <span className="count-chip chip-suggestion">🔵 {suggestions.length} Suggestion</span>}
            </div>
          </div>
        </div>
        <button className="btn-reset" onClick={onReset}>← Review another</button>
      </div>

      {/* Overall suggestion */}
      <div className="overall-suggestion">
        <span className="suggestion-icon">⚡</span>
        <div>
          <strong>Top Priority</strong>
          <p>{result.overallSuggestion}</p>
        </div>
      </div>

      {/* Positives */}
      {result.positives.length > 0 && (
        <div className="section">
          <h3 className="section-title">✅ What's Good</h3>
          <ul className="positives-list">
            {result.positives.map((p, i) => (
              <li key={i} className="positive-item">{p}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Issues */}
      {result.issues.length > 0 && (
        <div className="section">
          <h3 className="section-title">🔍 Issues Found</h3>
          <div className="issues-list">
            {result.issues.map((issue, i) => (
              <IssueCard key={issue.id} issue={issue} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
