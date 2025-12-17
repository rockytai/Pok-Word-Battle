
import React, { useState, useEffect, useRef } from 'react';
import Button from '../components/Button';
import PlayerAvatar from '../components/PlayerAvatar';
import ProgressBar from '../components/ProgressBar';
import { ArrowLeft, Trophy, Heart, Volume2 } from '../components/Icons';
import { Player, Word } from '../types';
import { WORLDS, getWordsForLevel, generateOptions } from '../constants';
import { AudioEngine } from '../utils/audio';

interface SinglePlayerBattleProps {
  level: number;
  currentPlayer: Player;
  highScore: number;
  onWin: (mistakes: number, score: number) => void;
  onLose: () => void;
  onExit: () => void;
  onAddMistake: (wordId: number) => void;
}

// Colorful themes for options
const OPTION_THEMES = [
    { bg: "bg-red-500", hover: "hover:bg-red-400", border: "border-red-900", text: "text-white" },
    { bg: "bg-blue-500", hover: "hover:bg-blue-400", border: "border-blue-900", text: "text-white" },
    { bg: "bg-green-500", hover: "hover:bg-green-400", border: "border-green-900", text: "text-white" },
    { bg: "bg-yellow-400", hover: "hover:bg-yellow-300", border: "border-yellow-700", text: "text-yellow-900" },
];

const NameTag = ({ name, align = 'left' }: { name: string, align?: 'left' | 'right' }) => (
    <div className={`mb-1 pointer-events-none bg-white/90 border-2 border-black px-2 rounded-sm shadow-md inline-block`}>
        <span className="text-black font-black text-xs md:text-sm tracking-wide leading-none uppercase font-mono">
            {name}
        </span>
    </div>
);

const SinglePlayerBattle: React.FC<SinglePlayerBattleProps> = ({ level, currentPlayer, highScore, onWin, onLose, onExit, onAddMistake }) => {
    const world = WORLDS.find(w => w.id === Math.ceil(level / 10));
    if (!world) return <div>World not found</div>;

    const startLvl = (world.id - 1) * 10 + 1;
    const enemyMaxHP = world.hp + ((level - startLvl) * 5);
    
    // Timer for score bonus
    const questionStartTime = useRef<number>(0);
    
    const [battleState, setBattleState] = useState({
        hp: 100,
        enemyHp: enemyMaxHP,
        words: getWordsForLevel(level).sort(() => 0.5 - Math.random()),
        currentIndex: 0,
        mistakes: 0,
        message: "",
        anim: null as 'damage' | 'attack' | 'win' | null,
        shake: false,
        score: 0,
        combo: 0,
        addedScore: 0,
        addedBonus: 0 // Track time bonus display
    });
    
    const [options, setOptions] = useState<Word[]>([]);
    
    const currentWord = battleState.words[battleState.currentIndex];

    useEffect(() => {
        if (!currentWord) return;
        setOptions(generateOptions(currentWord));
        questionStartTime.current = Date.now();
        setTimeout(() => AudioEngine.speak(currentWord.word), 500);
    }, [battleState.currentIndex, currentWord]);

    const handleAnswer = (ans: Word) => {
        if (battleState.anim === 'win') return;

        if (ans.id === currentWord.id) {
            AudioEngine.playAttack();
            const dmg = Math.ceil(enemyMaxHP / 10 * 1.2);
            const newEnemyHp = Math.max(0, battleState.enemyHp - dmg);

            // Scoring Logic
            const basePoints = 1000;
            const comboBonus = battleState.combo * 200;
            
            // Time Bonus: Max 1000, decays over 10 seconds
            const timeTaken = Date.now() - questionStartTime.current;
            const timeBonus = Math.max(0, Math.ceil((10000 - timeTaken) / 10));

            const points = basePoints + comboBonus + timeBonus;

            setBattleState(prev => ({
                ...prev,
                enemyHp: newEnemyHp,
                message: "CRITICAL HIT!",
                anim: 'attack',
                score: prev.score + points,
                combo: prev.combo + 1,
                addedScore: points,
                addedBonus: timeBonus
            }));

            // Clear added score anim after delay
            setTimeout(() => {
                setBattleState(prev => ({ ...prev, addedScore: 0 }));
            }, 800);

            setTimeout(() => {
                 setBattleState(prev => ({ ...prev, anim: null }));
            }, 300);

            if (newEnemyHp <= 0) {
                setBattleState(prev => ({ ...prev, anim: 'win', message: "DEFEATED!" }));
                setTimeout(() => {
                    AudioEngine.playWin();
                    // Pass score to onWin
                    onWin(battleState.mistakes, battleState.score + points); 
                }, 1500);
            } else {
                setTimeout(() => {
                    setBattleState(prev => ({ ...prev, currentIndex: prev.currentIndex + 1, message: "" }));
                }, 800);
            }
        } else {
            AudioEngine.playDamage();
            // Record mistake
            onAddMistake(currentWord.id);

            const dmg = 34; 
            const newHp = Math.max(0, battleState.hp - dmg);
            
            setBattleState(prev => ({
                ...prev,
                hp: newHp,
                mistakes: prev.mistakes + 1,
                message: `MISSED!`,
                anim: 'damage',
                shake: true,
                combo: 0 // Reset Combo
            }));

            setTimeout(() => {
                setBattleState(prev => ({ ...prev, shake: false, anim: null }));
                if (newHp <= 0) {
                    AudioEngine.playFail();
                    onLose();
                } else {
                    setOptions(generateOptions(currentWord));
                    questionStartTime.current = Date.now(); // Reset timer for re-attempt
                    setBattleState(prev => ({ ...prev, message: "" }));
                }
            }, 1000);
        }
    };

    if (!currentWord) return <div>Loading...</div>;

    return (
          <div className={`h-[100dvh] flex flex-col overflow-hidden select-none bg-gray-800`}>
              {/* Header/HUD - Compact */}
              <div className="bg-white border-b-4 border-black px-2 py-1 flex justify-between items-center z-20 shrink-0 h-12 shadow-sm">
                   <div className="flex items-center gap-2">
                       <Button variant="secondary" onClick={onExit} className="px-2 py-0 text-xs h-8"><ArrowLeft size={16}/></Button>
                       <span className="font-bold font-mono text-sm">LVL {level}</span>
                   </div>
                   
                   <div className="flex flex-col items-center">
                        <span className="font-mono text-xl font-bold leading-none">{battleState.score.toLocaleString()}</span>
                   </div>

                   <div className="flex gap-1">
                      {[1,2,3].map(h => (
                          <Heart key={h} size={18} className={h <= (3 - battleState.mistakes) ? "text-red-500 fill-red-500" : "text-gray-300"} />
                      ))}
                   </div>
              </div>

              {/* Battle Arena - Reduced Height (Fixed height or Percentage) */}
              <div className={`h-[35vh] min-h-[180px] relative flex justify-between px-4 py-2 ${world.bgPattern} overflow-hidden shrink-0 border-b-4 border-black`}>
                  
                  {/* Message Toast */}
                  {battleState.message && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-2 border-4 border-black font-black animate-bounce z-40 whitespace-nowrap text-3xl font-mono shadow-xl robox-shadow">
                          {battleState.message}
                      </div>
                  )}

                   {/* Enemy Area (Top Right) - Re-positioned slightly */}
                  <div className={`flex flex-col items-end self-start mt-2 w-1/2 max-w-[160px] transition-transform duration-200 
                        ${battleState.anim === 'attack' ? 'animate-shake brightness-200 grayscale contrast-200' : ''} 
                        ${battleState.anim === 'damage' ? '-translate-x-10 translate-y-10 scale-110 z-30' : ''}
                        ${battleState.anim === 'win' ? 'scale-0 opacity-0' : ''}`}>
                      <div className="flex flex-col items-end mb-1 w-full">
                           <NameTag name={world.enemy} align="right" />
                           <ProgressBar current={battleState.enemyHp} max={enemyMaxHP} color="bg-red-500" />
                      </div>
                      <div className={`mr-2 ${battleState.anim === 'attack' ? 'animate-pulse' : ''}`}>
                           <PlayerAvatar avatar={world.img} size="md" className="border-none bg-transparent shadow-none" />
                      </div>
                  </div>

                  {/* Player Area (Bottom Left) - Re-positioned slightly */}
                  <div className={`flex flex-col items-start self-end mb-1 w-1/2 max-w-[160px] transition-transform duration-100 
                        ${battleState.anim === 'attack' ? 'translate-x-20 -translate-y-20 scale-125 z-30' : ''} 
                        ${battleState.anim === 'damage' ? 'animate-shake opacity-75 grayscale' : ''}`}>
                       <div className="ml-2 mb-1">
                           <PlayerAvatar avatar={currentPlayer.avatar} size="md" className="border-none bg-transparent shadow-none" />
                       </div>
                       <div className="flex flex-col items-start w-full">
                           <NameTag name={currentPlayer.name} align="left" />
                           <ProgressBar current={battleState.hp} max={100} color="bg-green-500" />
                       </div>
                  </div>
              </div>

              {/* Text Box / Controls - Expanded */}
              <div className="flex-1 bg-gray-200 p-2 flex flex-col gap-2 z-20 pb-4 overflow-hidden">
                  {/* Question Box - Large */}
                  <div className="bg-white border-4 border-black rounded-sm p-4 shadow-md flex justify-between items-center shrink-0 min-h-[80px]">
                      <h2 className="text-5xl md:text-7xl font-black font-mono text-gray-900 tracking-wider truncate flex-1 text-center">
                          {currentWord.word}
                      </h2>
                      <button onClick={() => AudioEngine.speak(currentWord.word)} className="bg-blue-100 p-3 rounded-full border-4 border-black hover:bg-blue-200 active:scale-95 transition-transform shrink-0 ml-2">
                          <Volume2 size={28} className="text-blue-600"/>
                      </button>
                  </div>
                  
                  {/* Options Grid - Colorful & Matches remaining height */}
                  <div className="grid grid-cols-2 gap-3 flex-1 h-full">
                      {options.map((opt, i) => {
                          const theme = OPTION_THEMES[i % 4];
                          return (
                              <button 
                                  key={i} 
                                  onClick={() => handleAnswer(opt)} 
                                  className={`${theme.bg} ${theme.text} ${theme.border} ${theme.hover} border-2 border-b-8 rounded-sm py-2 px-2 text-2xl md:text-4xl font-bold font-mono active:translate-y-2 active:border-b-2 transition-all uppercase leading-none break-words shadow-lg flex items-center justify-center text-center h-full`}
                              >
                                  {opt.meaning}
                              </button>
                          );
                      })}
                  </div>
              </div>
          </div>
    );
};

export default SinglePlayerBattle;
