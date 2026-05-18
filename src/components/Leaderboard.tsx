import React from 'react';
import type { LeaderboardEntry, Difficulty } from '../types';
import { formatTime } from '../utils/gameUtils';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  onClear: () => void;
}

const MEDAL = ['🥇', '🥈', '🥉'];

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries, onClear }) => {
  const [filterDiff, setFilterDiff] = React.useState<Difficulty | 'all'>('all');

  const filtered = filterDiff === 'all'
    ? entries
    : entries.filter(e => e.difficulty === filterDiff);

  return (
    <div className="fade-in" style={{ maxWidth: 700, margin: '0 auto', padding: '0 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 800 }}>🏆 Leaderboard</h2>
          <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: 4 }}>{entries.length} total scores recorded</p>
        </div>
        {entries.length > 0 && (
          <button
            id="btn-clear-leaderboard"
            onClick={onClear}
            style={{
              background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 8, color: '#ef4444', padding: '6px 14px', cursor: 'pointer',
              fontWeight: 600, fontSize: '0.8rem',
            }}
          >
            🗑 Clear All
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['all', 'easy', 'medium', 'hard'] as const).map(d => (
          <button
            key={d}
            id={`filter-${d}`}
            onClick={() => setFilterDiff(d)}
            style={{
              padding: '6px 16px', borderRadius: 8, fontWeight: 600,
              fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s',
              background: filterDiff === d ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.05)',
              border: filterDiff === d ? '1px solid rgba(124,58,237,0.6)' : '1px solid rgba(42,42,61,0.8)',
              color: filterDiff === d ? '#c4b5fd' : '#64748b',
            }}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '60px 20px',
          background: 'rgba(18,18,26,0.6)', borderRadius: 16,
          border: '1px solid rgba(42,42,61,0.8)',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>🎮</div>
          <p style={{ color: '#64748b' }}>No scores yet. Play a game to appear here!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((entry, idx) => (
            <div
              key={entry.id}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                background: idx < 3 ? 'rgba(124,58,237,0.08)' : 'rgba(18,18,26,0.6)',
                border: idx < 3 ? '1px solid rgba(124,58,237,0.25)' : '1px solid rgba(42,42,61,0.8)',
                borderRadius: 12, padding: '14px 18px',
                transition: 'transform 0.2s',
              }}
            >
              {/* Rank */}
              <div style={{ width: 32, textAlign: 'center', fontSize: idx < 3 ? '1.3rem' : '1rem',
                color: idx < 3 ? undefined : '#64748b', fontWeight: 700 }}>
                {idx < 3 ? MEDAL[idx] : `#${idx + 1}`}
              </div>

              {/* Player */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{entry.playerName}</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
                  {new Date(entry.date).toLocaleDateString()} · {entry.totalPairs} pairs
                </div>
              </div>

              {/* Score */}
              <div style={{ textAlign: 'right' }}>
                <div className="gradient-text" style={{ fontSize: '1.1rem', fontWeight: 800 }}>{entry.score.toLocaleString()}</div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{entry.moves} moves · {formatTime(entry.timeSeconds)}</div>
              </div>

              {/* Difficulty */}
              <div className={`badge-${entry.difficulty}`} style={{ padding: '3px 10px', borderRadius: 6, fontSize: '0.7rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                {entry.difficulty.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
