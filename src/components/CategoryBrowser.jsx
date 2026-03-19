import { categories } from '../data/prompts'

export default function CategoryBrowser({ onBack, onPickCategory }) {
  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <button className="back-btn" onClick={onBack}>← Back to Menu</button>
      <div className="title-area">
        <h1>📂 Pick a Category</h1>
        <p className="subtitle">What do you want to write about today?</p>
      </div>
      <div className="category-grid">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="category-card"
            onClick={() => onPickCategory(cat.name)}
          >
            <div className="cat-emoji">{cat.emoji}</div>
            <h3>{cat.name}</h3>
            <p>{cat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
