import React from 'react';
import type { MemoryCard } from '../types';

interface ImageCardProps {
  card: MemoryCard;
  onClick: (id: string) => void;
  disabled?: boolean;
}

export const ImageCard: React.FC<ImageCardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  return (
    <div
      id={`card-${card.id}`}
      className={`card-flip cursor-pointer select-none ${card.isMatched ? 'pointer-events-none' : ''}`}
      style={{ height: '140px' }}
      onClick={handleClick}
      role="button"
      aria-label={card.isFlipped || card.isMatched ? card.name : 'Hidden card'}
      aria-pressed={card.isFlipped}
      tabIndex={disabled || card.isMatched ? -1 : 0}
      onKeyDown={e => e.key === 'Enter' && handleClick()}
    >
      <div className={`card-inner ${card.isFlipped || card.isMatched ? 'flipped' : ''} ${card.isShaking ? 'shake' : ''}`}>
        {/* Card Back (hidden state) */}
        <div className="card-face" style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid rgba(124,58,237,0.3)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '4px' }}>🎴</div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(124,58,237,0.7)', letterSpacing: '2px', fontWeight: 600 }}>MEMORY</div>
          </div>
          {/* Corner accents */}
          <div style={{ position: 'absolute', top: 6, left: 6, width: 12, height: 12, borderTop: '2px solid rgba(124,58,237,0.5)', borderLeft: '2px solid rgba(124,58,237,0.5)' }} />
          <div style={{ position: 'absolute', bottom: 6, right: 6, width: 12, height: 12, borderBottom: '2px solid rgba(124,58,237,0.5)', borderRight: '2px solid rgba(124,58,237,0.5)' }} />
        </div>

        {/* Card Front (image) */}
        <div
          className={`card-face card-back ${card.isMatched ? 'match-pulse' : ''}`}
          style={{
            border: card.isMatched ? '2px solid #7c3aed' : '2px solid rgba(124,58,237,0.3)',
          }}
        >
          <img
            src={card.src}
            alt={card.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            draggable={false}
            loading="lazy"
          />
          {/* Name overlay */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
            padding: '20px 8px 6px',
            fontSize: '0.65rem', color: '#fff', textAlign: 'center',
            fontWeight: 600, letterSpacing: '0.5px',
          }}>
            {card.name}
          </div>
          {/* Matched badge */}
          {card.isMatched && (
            <div style={{
              position: 'absolute', top: 6, right: 6,
              background: 'rgba(124,58,237,0.9)', borderRadius: '50%',
              width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem',
            }}>✓</div>
          )}
        </div>
      </div>
    </div>
  );
};
