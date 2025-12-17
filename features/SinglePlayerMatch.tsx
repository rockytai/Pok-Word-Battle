
import React, { useState, useEffect, useRef } from 'react';
import Button from '../components/Button';
import PlayerAvatar from '../components/PlayerAvatar';
import ProgressBar from '../components/ProgressBar';
import { ArrowLeft, Trophy, Heart } from '../components/Icons';
import { Player } from '../types';
import { WORLDS, getWordsForLevel } from '../constants';
import { AudioEngine } from '../utils/audio';
import { formatTime } from '../utils/leaderboard';

interface SinglePlayerMatchProps {
  level: number;
  currentPlayer: Player;
  bestTimeMs: number;
  onWin: (mistakes: number, timeMs: number) => void;
  onLose: () => void;
  onExit: () => void;
  onAddMistake: (wordId: number) => void;
}

interface Card {
  id: string; // Unique ID for key
  wordId: number; // To match pair
  content: string; // Text to display
  type: 'word' | 'meaning';
  isMatched: boolean;
}

const NameTag = ({ name }: { name: string }) => (
    <div className="mb-1 pointer-events-none bg-white/90 border-2 border-black px-1 rounded-sm shadow-md inline-block max-w-full">
        <span className="text-black font-black text-xs tracking-wide leading-none uppercase font-mono truncate block">
            {name}
        </span>
    </div>
);

const SinglePlayerMatch: React.FC<SinglePlayerMatchProps> = ({ level, currentPlayer, bestTimeMs, onWin, onLose, onExit, onAddMistake }) => {
    const world = WORLDS.find(w => w.id === Math.ceil(level / 10));
    if (!world) return <div>World not found</div>;

    const [cards, setCards] = useState<Card[]>([]);
    const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
    const [errorCardIds, setErrorCardIds] = useState<string[]>([]);
    
    // Timer
    const startTimeRef = useRef(Date.now());
    const [currentTime, setCurrentTime] = useState(0);
    const timerRef = useRef<number | null>(null);

    // Battle Stats
    const totalPairs = 6;
    const enemyMaxHp = world.hp; 
    const [hp, setHp] = useState(100);
    const [enemyHp, setEnemyHp] = useState(enemyMaxHp);
    const [mistakes, setMistakes] = useState(0);
    
    // Animations
    const [message, setMessage] = useState("");
    const [anim, setAnim] = useState<'damage' | 'attack' | 'win' | null>(null);
    const [shake, setShake] = useState(false);

    // Init Game
    useEffect(() => {
        const pool = getWordsForLevel(level).sort(() => 0.5 - Math.random()).slice(0, totalPairs);
        const deck: Card[] = [];
        pool.forEach((w, i) => {
            deck.push({ id: `w-${i}`, wordId: w.id, content: w.word, type: 'word', isMatched: false });
            deck.push({ id: `m-${i}`, wordId: w.id, content: w.meaning, type: 'meaning', isMatched: false });
        });
        setCards(deck.sort(() => 0.5 - Math.random()));
        
        // Start Timer
        startTimeRef.current = Date.now();
        timerRef.current = window.setInterval(() => {
            setCurrentTime(Date.now() - startTimeRef.current);
        }, 50);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [level]);

    const stopTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
    };

    const handleCardClick = (clickedCard: Card) => {
        if (clickedCard.isMatched || anim === 'win' || errorCardIds.length > 0) return;

        // If clicking the same card, deselect
        if (selectedCardId === clickedCard.id) {
            setSelectedCardId(null);
            return;
        }

        AudioEngine.playTone(400, 'sine', 0.1);

        // If no card selected, select this one
        if (!selectedCardId) {
            setSelectedCardId(clickedCard.id);
            return;
        }

        // If one card already selected, check match
        const firstCard = cards.find(c => c.id === selectedCardId);
        if (!firstCard) return;

        if (firstCard.wordId === clickedCard.wordId) {
            // MATCH!
            handleMatch(firstCard, clickedCard);
        } else {
            // MISMATCH!
            handleMismatch(firstCard, clickedCard);
        }
    };

    const handleMatch = (c1: Card, c2: Card) => {
        AudioEngine.playAttack();
        setSelectedCardId(null);

        // Mark matched
        setCards(prev => prev.map(c => 
            (c.id === c1.id || c.id === c2.id) ? { ...c, isMatched: true } : c
        ));

        // Use functional state to check win condition immediately
        setEnemyHp(prev => {
             const dmg = enemyMaxHp / totalPairs;
             const newHp = Math.max(0, prev - dmg);
             // Check if all matched
             // We can check by counting matched cards in state update, but here we can infer from HP or track matches separately.
             // Better to track matches separately to be precise.
             return newHp;
        });

        // We can't rely on enemyHp being updated instantly for the win check, so lets count matched pairs
        const matchedCount = cards.filter(c => c.isMatched).length + 2; // +2 for current pair
        
        if (matchedCount >= cards.length) {
             stopTimer();
             setAnim('win');
             setMessage("VICTORY!");
             setTimeout(() => {
                 AudioEngine.playWin();
                 // Pass 0 score, only time matters
                 onWin(mistakes, currentTime);
             }, 1000);
        } else {
            setAnim('attack');
            setTimeout(() => setAnim(null), 300);
        }
    };

    const handleMismatch = (c1: Card, c2: Card) => {
        AudioEngine.playDamage();
        setErrorCardIds([c1.id, c2.id]);
        
        // Record both cards involved
        onAddMistake(c1.wordId);
        onAddMistake(c2.wordId);
        
        setMistakes(m => m + 1);

        setHp(prev => {
            const newHp = Math.max(0, prev - 15);
            if (newHp <= 0) {
                stopTimer();
                setTimeout(onLose, 500);
            }
            return newHp;
        });
        
        setMessage("MISS!");
        setAnim('damage');
        setShake(true);

        // Reset state after delay
        setTimeout(() => {
            setMessage("");
            setAnim(null);
            setShake(false);
            setSelectedCardId(null);
            setErrorCardIds([]);
        }, 800);
    };

    return (
        <div className={`h-[100dvh] flex flex-col overflow-hidden select-none ${shake ? 'animate-shake' : ''} bg-gray-800`}>
             {/* Top Bar */}
             <div className="bg-white border-b-4 border-black text-black p-2 flex justify-between items-center z-10 shrink-0">
                  <div className="flex items-center gap-2">
                      <Button variant="secondary" onClick={onExit} className="px-2 py-1 text-xs mb-0 h-8"><ArrowLeft size={16}/></Button>
                      <span className="font-bold font-mono">LVL {level}</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                      <div className="font-mono text-xl font-bold">{formatTime(currentTime)}</div>
                      {bestTimeMs > 0 && <div className="text-xs text-gray-500 font-mono">Best: {formatTime(bestTimeMs)}</div>}
                  </div>

                  <div className="flex gap-1">
                      {[1,2,3].map(h => (
                          <Heart key={h} size={20} className={h <= (3 - mistakes) ? "text-red-500 fill-red-500" : "text-gray-300"} />
                      ))}
                  </div>
              </div>

              {/* Battle Header (Visuals) */}
              <div className={`relative flex items-center justify-between px-2 py-2 ${world.bgPattern} shrink-0 border-b-4 border-black h-24`}>
                  
                  {message && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border-4 border-black text-black px-4 py-2 font-bold animate-bounce z-40 whitespace-nowrap font-mono">
                          {message}
                      </div>
                  )}

                  {/* PLAYER */}
                  <div className={`flex flex-col items-start w-1/3 transition-transform duration-100 ${anim === 'attack' ? 'translate-x-2' : ''} ${anim === 'damage' ? '-translate-x-1 opacity-50' : ''}`}>
                       <NameTag name={currentPlayer.name} />
                       <ProgressBar current={hp} max={100} color="bg-green-500" />
                       <div className="mt-1">
                          <PlayerAvatar avatar={currentPlayer.avatar} size="sm" className="border-none bg-transparent shadow-none" />
                       </div>
                  </div>

                  {/* VS */}
                  <div className="font-black text-white text-xl opacity-50 italic">VS</div>

                  {/* ENEMY */}
                  <div className={`flex flex-col items-end w-1/3 transition-transform duration-100 ${anim === 'attack' ? '-translate-x-1 brightness-150' : ''} ${anim === 'win' ? 'scale-0' : ''}`}>
                      <NameTag name={world.enemy} />
                      <ProgressBar current={enemyHp} max={world.hp} color="bg-red-500" reverse />
                      <div className="mt-1">
                          <PlayerAvatar avatar={world.img} size="sm" className="border-none bg-transparent shadow-none" />
                      </div>
                  </div>
              </div>

              {/* Game Grid */}
              <div className="flex-1 bg-gray-200 p-2 overflow-hidden flex flex-col">
                  <div className="grid grid-cols-3 gap-2 w-full h-full max-w-4xl mx-auto">
                      {cards.map(card => {
                          const isSelected = selectedCardId === card.id;
                          const isError = errorCardIds.includes(card.id);

                          return (
                            <button
                                key={card.id}
                                onClick={() => handleCardClick(card)}
                                disabled={card.isMatched}
                                className={`
                                    relative rounded-sm border-b-4 border-r-4 
                                    text-xl md:text-3xl lg:text-4xl 
                                    font-bold transition-all duration-100 transform flex items-center justify-center p-1 leading-tight break-words h-full w-full
                                    font-mono uppercase
                                    ${card.isMatched 
                                        ? 'opacity-0 pointer-events-none' 
                                        : isError
                                            ? 'bg-red-500 border-red-900 text-white animate-shake'
                                            : isSelected 
                                                ? 'bg-yellow-300 border-yellow-600 text-black -translate-y-1' 
                                                : 'bg-white border-gray-400 text-black hover:bg-gray-100 active:border-b-0 active:border-r-0 active:translate-y-1'
                                    }
                                `}
                            >
                                <span className="block w-full">{card.content}</span>
                            </button>
                          );
                      })}
                  </div>
              </div>
        </div>
    );
};

export default SinglePlayerMatch;