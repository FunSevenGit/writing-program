import { useState } from 'react'
import prompts from '../data/prompts'

export default function PromptList({ category, onBack, onPickPrompt }) {
  const filtered = prompts.filter(p => p.cat === category)
  const subs = [...new Set(filtered.map(p => p.sub))]
  const [activeSub, setActiveSub] = useState(null)

  const displayed = activeSub ? filtered.filter(p => p.sub === activeSub) : filtered

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <button className="back-btn" onClick={onBack}>← Back to Categories</button>
      <div className="title-area">
        <h1>{category}</h1>
        <p className="subtitle">Choose a prompt that sounds fun!</p>
      </div>
      <div className="sub-chips">
        <button
          className={`sub-chip ${!activeSub ? 'active' : ''}`}
          onClick={() => setActiveSub(null)}
        >All</button>
        {subs.map(s => (
          <button
            key={s}
            className={`sub-chip ${activeSub === s ? 'active' : ''}`}
            onClick={() => setActiveSub(s)}
          >{s}</button>
        ))}
      </div>
      <div className="prompt-list">
        {displayed.map(p => (
          <div key={p.id} className="prompt-card" onClick={() => onPickPrompt(p)}>
            {p.text}
          </div>
        ))}
      </div>
    </div>
  )
}
