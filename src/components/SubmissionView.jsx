import { generateProExample } from '../data/prompts'

export default function SubmissionView({ prompt, studentText, onTryAnother, onBackToMenu }) {
  const proExample = generateProExample(prompt)

  return (
    <div className="fade-in submission-container">
      <button className="back-btn" onClick={onBackToMenu}>← Back to Menu</button>

      {/* Student's Writing */}
      <div className="your-writing-section">
        <span className="section-badge" style={{ background: 'linear-gradient(135deg, #74b9ff, #0984e3)' }}>
          ✍️ Your Writing
        </span>
        <p className="prompt-display" style={{ marginBottom: 16 }}>📝 {prompt.text}</p>
        <div className="your-writing-text">{studentText || '(Photo uploaded — nice work!)'}</div>
      </div>

      {/* Example For Discussion */}
      <div className="example-section">
        <span className="section-badge badge-pro">⭐ Example For Discussion</span>
        <p className="example-text">{proExample}</p>
      </div>

      {/* Navigation */}
      <div className="nav-buttons">
        <button className="nav-btn primary" onClick={onTryAnother}>✏️ Try Another Prompt</button>
        <button className="nav-btn secondary" onClick={onBackToMenu}>🏠 Back to Menu</button>
      </div>
    </div>
  )
}
