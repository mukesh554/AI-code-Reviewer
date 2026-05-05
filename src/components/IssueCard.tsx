import React, { useState } from 'react'
import type { ReviewIssue } from '../types'

const SEVERITY_CONFIG = {
  critical: { emoji: '🔴', label: 'Critical', className: 'severity-critical' },
  warning: { emoji: '🟡', label: 'Warning', className: 'severity-warning' },
  suggestion: { emoji: '🔵', label: 'Suggestion', className: 'severity-suggestion' },
  praise: { emoji: '🟢', label: 'Praise', className: 'severity-praise' },
}

interface IssueCardProps {
  issue: ReviewIssue
  index: number
}

export const IssueCard: React.FC<IssueCardProps> = ({ issue, index }) => {
  const [expanded, setExpanded] = useState(false)
  const config = SEVERITY_CONFIG[issue.severity]

  return (
    <div
      className={`issue-card ${config.className}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => setExpanded(e => !e)}
    >
      <div className="issue-header">
        <span className="issue-severity-badge">
          {config.emoji} {config.label}
          {issue.line && <span className="issue-line">Line {issue.line}</span>}
        </span>
        <span className="issue-title">{issue.title}</span>
        <span className="issue-chevron">{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div className="issue-body">
          <p className="issue-description">{issue.description}</p>
          {issue.suggestion && (
            <div className="issue-suggestion">
              <span className="suggestion-label">💡 Fix:</span>
              <span>{issue.suggestion}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
