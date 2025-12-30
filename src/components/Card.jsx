import React, { useState } from 'react'

// Single card component that can contain nested cards
const NestedCard = ({ id, depth, onAddChild, onRemove }) => {
  const [children, setChildren] = useState([])
  const [nextId, setNextId] = useState(1)
  const [content, setContent] = useState(`Card at depth ${depth}`)

  const addChild = () => {
    const newChild = {
      id: `${id}-${nextId}`,
      depth: depth + 1
    }
    setChildren([...children, newChild])
    setNextId(nextId + 1)
  }

  const removeChild = (childId) => {
    setChildren(children.filter(child => child.id !== childId))
  }

  return (
    <div 
      className="nested-card-wrapper" 
      style={{ marginLeft: depth > 0 ? '30px' : '0' }}
    >
      <div className="nested-card">
        <div className="card-header">
          <h3>Card {id}</h3>
          <div className="card-buttons">
            <button onClick={addChild} className="add-btn">+ Add Nested Card</button>
            {depth > 0 && (
              <button onClick={() => onRemove(id)} className="remove-btn">✕</button>
            )}
          </div>
        </div>
        <div className="card-content">
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Add content here..."
          />
        </div>
      </div>
      
      {children.length > 0 && (
        <div className="nested-children">
          {children.map((child) => (
            <NestedCard 
              key={child.id}
              id={child.id}
              depth={child.depth}
              onAddChild={addChild}
              onRemove={removeChild}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const Card = () => {
  const [rootCards, setRootCards] = useState([{ id: '1', depth: 0 }])
  const [nextRootId, setNextRootId] = useState(2)

  const addRootCard = () => {
    setRootCards([...rootCards, { id: `${nextRootId}`, depth: 0 }])
    setNextRootId(nextRootId + 1)
  }

  const removeRootCard = (cardId) => {
    setRootCards(rootCards.filter(card => card.id !== cardId))
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Nested Cards System</h1>
        <button onClick={addRootCard} className="add-root-btn">+ Add Root Card</button>
      </div>
      <div className="cards-container">
        {rootCards.map((card) => (
          <NestedCard 
            key={card.id}
            id={card.id}
            depth={card.depth}
            onRemove={removeRootCard}
          />
        ))}
      </div>
    </div>
  )
}

export default Card