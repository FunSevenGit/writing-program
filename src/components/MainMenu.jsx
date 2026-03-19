export default function MainMenu({ onPickPrompt, onSurprise }) {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <div className="title-area">
        <h1>✏️ Write It Out!</h1>
        <p className="subtitle">Pick a fun topic and write 5 awesome sentences!</p>
      </div>
      <div className="menu-buttons">
        <button className="menu-btn pick" onClick={onPickPrompt}>
          <span className="emoji">📝</span> Pick a Prompt
        </button>
        <button className="menu-btn surprise" onClick={onSurprise}>
          <span className="emoji">🎲</span> Surprise Me (Random)!
        </button>
      </div>
    </div>
  )
}
