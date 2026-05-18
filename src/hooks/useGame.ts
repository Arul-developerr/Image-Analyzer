import { useState, useCallback, useEffect, useRef } from 'react';
import { DIFFICULTY_CONFIG, type GameState, type Difficulty, type ImageItem } from '../types';
import { buildCards, calculateScore } from '../utils/gameUtils';

const INITIAL_STATE: GameState = {
  cards: [],
  flippedIds: [],
  matchedPairs: 0,
  totalPairs: 0,
  moves: 0,
  timeElapsed: 0,
  status: 'idle',
  difficulty: 'medium',
  score: 0,
};

export function useGame(images: ImageItem[]) {
  const [game, setGame] = useState<GameState>(INITIAL_STATE);
  const lockRef   = useRef(false);   // prevent rapid double-flips
  const timerRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  // ─── Timer ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (game.status === 'playing') {
      timerRef.current = setInterval(() => {
        setGame(prev => {
          const next = prev.timeElapsed + 1;
          const cfg  = DIFFICULTY_CONFIG[prev.difficulty];
          if (cfg.timeLimit > 0 && next >= cfg.timeLimit) {
            clearInterval(timerRef.current!);
            return { ...prev, timeElapsed: next, status: 'lost' };
          }
          return { ...prev, timeElapsed: next };
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [game.status]);

  // ─── Start ───────────────────────────────────────────────────────────────
  const startGame = useCallback((difficulty: Difficulty) => {
    const cfg   = DIFFICULTY_CONFIG[difficulty];
    const cards = buildCards(images, cfg.pairs);
    lockRef.current = false;

    setGame({
      ...INITIAL_STATE,
      cards,
      totalPairs: cfg.pairs,
      difficulty,
      status: 'playing',
    });

    // Brief preview: show all cards, then hide after previewTime
    setTimeout(() => {
      setGame(prev => ({
        ...prev,
        cards: prev.cards.map(c => ({ ...c, isFlipped: false })),
      }));
    }, cfg.previewTime);

    // Show all cards during preview
    setGame(prev => ({
      ...prev,
      cards: prev.cards.map(c => ({ ...c, isFlipped: true })),
    }));
  }, [images]);

  // ─── Flip Card ───────────────────────────────────────────────────────────
  const flipCard = useCallback((cardId: string) => {
    if (lockRef.current) return;

    setGame(prev => {
      if (prev.status !== 'playing') return prev;
      const card = prev.cards.find(c => c.id === cardId);
      if (!card || card.isFlipped || card.isMatched) return prev;
      if (prev.flippedIds.length >= 2) return prev;

      const newFlipped = [...prev.flippedIds, cardId];
      const newCards   = prev.cards.map(c =>
        c.id === cardId ? { ...c, isFlipped: true } : c
      );

      // Two cards flipped → check match
      if (newFlipped.length === 2) {
        lockRef.current = true;
        const [a, b] = newFlipped.map(id => newCards.find(c => c.id === id)!);
        const isMatch = a.imageId === b.imageId;
        const newMoves = prev.moves + 1;

        if (isMatch) {
          const matched = newCards.map(c =>
            newFlipped.includes(c.id) ? { ...c, isMatched: true } : c
          );
          const newMatchedPairs = prev.matchedPairs + 1;
          const won = newMatchedPairs === prev.totalPairs;

          // Release lock after short delay
          setTimeout(() => { lockRef.current = false; }, 400);

          const score = won
            ? calculateScore(newMoves, prev.timeElapsed, prev.difficulty, prev.totalPairs)
            : 0;

          return {
            ...prev,
            cards: matched,
            flippedIds: [],
            matchedPairs: newMatchedPairs,
            moves: newMoves,
            status: won ? 'won' : 'playing',
            score: won ? score : prev.score,
          };
        } else {
          // No match – shake and flip back
          const shaking = newCards.map(c =>
            newFlipped.includes(c.id) ? { ...c, isShaking: true } : c
          );
          setTimeout(() => {
            lockRef.current = false;
            setGame(p => ({
              ...p,
              cards: p.cards.map(c =>
                newFlipped.includes(c.id) ? { ...c, isFlipped: false, isShaking: false } : c
              ),
              flippedIds: [],
            }));
          }, 900);

          return {
            ...prev,
            cards: shaking,
            flippedIds: newFlipped,
            moves: newMoves,
          };
        }
      }

      return { ...prev, cards: newCards, flippedIds: newFlipped };
    });
  }, []);

  const pauseGame  = useCallback(() => setGame(p => ({ ...p, status: p.status === 'playing' ? 'paused' : 'playing' })), []);
  const resetGame  = useCallback(() => setGame(INITIAL_STATE), []);

  return { game, startGame, flipCard, pauseGame, resetGame };
}
