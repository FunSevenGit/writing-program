import { useState } from 'react'

export default function WritingInterface({ prompt, onBack, onSubmit }) {
  const [text, setText] = useState('')
  const [warning, setWarning] = useState('')

  const countSentences = (t) => {
    return t.split(/[.!?]+/).filter(s => s.trim().length > 0).length
  }

  const handleSubmit = () => {
    const count = countSentences(text)
    if (count < 5) {
      setWarning(`Oops! You wrote ${count} sentence${count !== 1 ? 's' : ''}. Try to write at least 5 sentences before submitting! You got this! 💪`)
      return
    }
    setWarning('')
    onSubmit(text)
  }

  const sentences = countSentences(text)

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="writing-card">
        <div className="prompt-display">
          📝 Your Prompt: {prompt.text}
        </div>
        <textarea
          className="writing-area"
          value={text}
          onChange={(e) => { setText(e.target.value); setWarning('') }}
          placeholder="Start writing your five sentences here! Remember to use periods (.) at the end of each sentence..."
        />
        <div className={`sentence-count ${sentences >= 5 ? 'good' : sentences > 0 ? 'warning' : ''}`}>
          {sentences === 0 ? '✍️ Start writing!' : `📊 Sentences: ${sentences}/5 ${sentences >= 5 ? '✅' : '— keep going!'}`}
        </div>
        <div className="action-row">
          <button className="submit-btn" style={{ marginLeft: 'auto' }} onClick={handleSubmit}>
            🚀 Submit My Writing!
          </button>
        </div>
        {warning && <div className="validation-toast">{warning}</div>}
      </div>
    </div>
  )
}
