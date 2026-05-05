import React, { useState } from 'react'
import type { Language } from './types'
import { useCodeReview } from './hooks/useCodeReview'
import { ReviewPanel } from './components/ReviewPanel'
import { SAMPLE_SNIPPETS } from './utils/samples'

const LANGUAGES: Language[] = ['typescript', 'javascript', 'python', 'java', 'css', 'html']

export default function App() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState<Language>('typescript')
  const [apiKey, setApiKey] = useState('')
  const [showKey, setShowKey] = useState(false)
  const { state, reviewCode, reset } = useCodeReview()

  const handleReview = () => {
    reviewCode(code, language, apiKey)
  }

  const loadSample = (snippetId: string) => {
    const snippet = SAMPLE_SNIPPETS.find(s => s.id === snippetId)
    if (snippet) {
      setCode(snippet.code)
      setLanguage(snippet.language)
      reset()
    }
  }

  const lineCount = code.split('\n').length

  return (
    <div className="app">
      {/* Ambient background */}
      <div className="bg-grid" />
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚙</span>
            <span className="logo-text">CodeLens</span>
            <span className="logo-tag">AI</span>
          </div>
          <p className="header-sub">Paste your code. Get expert AI feedback instantly.</p>
        </div>
      </header>

      <main className="main">
        {state.status !== 'success' ? (
          <div className="editor-layout">
            {/* API Key */}
            <div className="api-key-section">
              <label className="field-label">
                🔑 Anthropic API Key
                <span className="field-hint">Never stored. Stays in your browser.</span>
              </label>
              <div className="key-input-wrap">
                <input
                  type={showKey ? 'text' : 'password'}
                  className="input-field"
                  placeholder="sk-ant-..."
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                />
                <button
                  className="btn-toggle-key"
                  onClick={() => setShowKey(s => !s)}
                  title={showKey ? 'Hide' : 'Show'}
                >
                  {showKey ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Controls row */}
            <div className="controls-row">
              <div className="control-group">
                <label className="field-label">Language</label>
                <select
                  className="select-field"
                  value={language}
                  onChange={e => setLanguage(e.target.value as Language)}
                >
                  {LANGUAGES.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label className="field-label">Load Sample</label>
                <select
                  className="select-field"
                  defaultValue=""
                  onChange={e => e.target.value && loadSample(e.target.value)}
                >
                  <option value="" disabled>Choose a sample...</option>
                  {SAMPLE_SNIPPETS.map(s => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Code editor */}
            <div className="editor-wrap">
              <div className="editor-topbar">
                <span className="editor-dots">
                  <i /><i /><i />
                </span>
                <span className="editor-filename">{`main.${language === 'typescript' ? 'ts' : language === 'javascript' ? 'js' : language}`}</span>
                <span className="editor-lines">{lineCount} lines</span>
              </div>
              <div className="editor-body">
                <div className="line-numbers" aria-hidden>
                  {code.split('\n').map((_, i) => (
                    <span key={i}>{i + 1}</span>
                  ))}
                </div>
                <textarea
                  className="code-textarea"
                  spellCheck={false}
                  value={code}
                  onChange={e => { setCode(e.target.value); reset() }}
                  placeholder={`// Paste your ${language} code here...\n// or load a sample above to try it out`}
                />
              </div>
            </div>

            {/* Error */}
            {state.status === 'error' && (
              <div className="error-banner">⚠️ {state.error}</div>
            )}

            {/* Submit */}
            <button
              className="btn-review"
              onClick={handleReview}
              disabled={state.status === 'loading' || !code.trim()}
            >
              {state.status === 'loading' ? (
                <>
                  <span className="spinner" />
                  Analyzing your code...
                </>
              ) : (
                <>⚡ Review Code</>
              )}
            </button>
          </div>
        ) : (
          <ReviewPanel result={state.result!} onReset={reset} />
        )}
      </main>

      <footer className="footer">
        Built with React 18 · TypeScript · Claude API &nbsp;·&nbsp; 
        <a href="https://github.com/mukesh-giri" target="_blank" rel="noreferrer">GitHub</a>
      </footer>
    </div>
  )
}
