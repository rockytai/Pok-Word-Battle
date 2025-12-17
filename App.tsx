
import React, { useState, useEffect } from 'react';
import UserSelect from './features/UserSelect';
import VersusSetup from './features/VersusSetup';
import VersusGame from './features/VersusGame';
import LearningPhase from './features/LearningPhase';
import SinglePlayerBattle from './features/SinglePlayerBattle';
import SinglePlayerMatch from './features/SinglePlayerMatch';
import MistakeReview from './features/MistakeReview';
import Card from './components/Card';
import Button from './components/Button';
import PlayerAvatar from './components/PlayerAvatar';
import ProgressBar from './components/ProgressBar';
import { Sword, Users, Home, ArrowLeft, ArrowRight, RefreshCcw, Lock, Puzzle, Trophy, Shield, Pokedex, Badge, VsSeeker } from './components/Icons';
import { Player, AppState, VersusConfig, BattleResult, BattleMode } from './types';
import { AVATARS, WORLDS, TOTAL_LEVELS } from './constants';
import { saveScore, getLeaderboard, formatTime, saveVersusWin, getVersusLeaderboard } from './utils/leaderboard';
import { AudioEngine } from './utils/audio';

function App() {
  const [appState, setAppState] = useState<AppState>('SPLASH'); 
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  
  const [selectedWorld, setSelectedWorld] = useState(1);
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [battleMode, setBattleMode] = useState<BattleMode>('QUIZ');
  
  // Leaderboard State
  const [lbTab, setLbTab] = useState<'SINGLE'|'VERSUS'>('SINGLE');
  const [lbSubTab, setLbSubTab] = useState<'QUIZ'|'MATCH'>('QUIZ');
  
  const [versusConfig, setVersusConfig] = useState<VersusConfig | null>(null);
  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);

  useEffect(() => {
      const savedPlayers = JSON.parse(localStorage.getItem('poke_players') || '[]');
      
      // Migration: Ensure matchTimes, xp, and trainerLevel exist
      const migratedPlayers = savedPlayers.map((p: any) => {
          return {
              ...p,
              scores: p.scores || {},
              matchTimes: p.matchTimes || {},
              mistakes: p.mistakes || [],
              // Default values for new XP system
              xp: p.xp || 0,
              trainerLevel: p.trainerLevel || 1,
              stars: undefined 
          };
      });

      if (migratedPlayers.length > 0) setPlayers(migratedPlayers);
  }, []);

  const savePlayers = (newPlayers: Player[]) => {
      setPlayers(newPlayers);
      localStorage.setItem('poke_players', JSON.stringify(newPlayers));
  };

  const createPlayer = (name: string, avatar: string) => {
      const newPlayer: Player = {
          id: Date.now(),
          name,
          avatar,
          maxUnlockedLevel: 1,
          scores: {},
          matchTimes: {},
          mistakes: [],
          xp: 0,
          trainerLevel: 1
      };
      const updatedPlayers = [...players, newPlayer];
      savePlayers(updatedPlayers);
      setCurrentPlayer(newPlayer);
      setAppState('MENU');
      AudioEngine.playSelect();
  };

  // Helper to calculate XP needed for next level
  // Formula: Level * 1000
  const getNextLevelXp = (lvl: number) => lvl * 1000;

  const updatePlayerProgress = (pid: number, level: number, score: number, timeMs: number, mode: BattleMode, xpGained: number) => {
      const updated = players.map(p => {
          if (p.id === pid) {
              const newScores = { ...(p.scores || {}) };
              const newMatchTimes = { ...(p.matchTimes || {}) };
              
              // 1. Update Map Progress & Scores
              if (mode === 'QUIZ') {
                  if (!newScores[level] || score > newScores[level]) {
                      newScores[level] = score;
                  }
              } else if (mode === 'MATCH') {
                  if (!newMatchTimes[level] || (timeMs > 0 && timeMs < newMatchTimes[level])) {
                      newMatchTimes[level] = timeMs;
                  }
              }

              const nextLevel = level + 1;
              const maxLvl = Math.max(p.maxUnlockedLevel, nextLevel);
              
              // 2. Handle XP & Level Up
              let currentXp = p.xp + xpGained;
              let currentLvl = p.trainerLevel;
              let xpToNext = getNextLevelXp(currentLvl);
              let leveledUp = false;

              // Check for level up (allow multiple levels if huge XP)
              while (currentXp >= xpToNext) {
                  currentXp -= xpToNext;
                  currentLvl++;
                  xpToNext = getNextLevelXp(currentLvl);
                  leveledUp = true;
              }

              // Update Result State if leveled up
              if (leveledUp) {
                  setBattleResult(prev => prev ? { ...prev, leveledUp: true } : null);
                  AudioEngine.playWin(); // Extra sound for level up
              }

              return { 
                  ...p, 
                  scores: newScores,
                  matchTimes: newMatchTimes,
                  maxUnlockedLevel: Math.min(maxLvl, TOTAL_LEVELS),
                  xp: currentXp,
                  trainerLevel: currentLvl
              };
          }
          return p;
      });
      savePlayers(updated);
      if (currentPlayer && currentPlayer.id === pid) {
          setCurrentPlayer(updated.find(p => p.id === pid) || null);
      }
  };

  const addMistake = (wordId: number) => {
      if (!currentPlayer) return;
      
      const currentMistakes = currentPlayer.mistakes || [];
      if (!currentMistakes.includes(wordId)) {
          const updatedPlayer = {
              ...currentPlayer,
              mistakes: [...currentMistakes, wordId]
          };
          
          const updatedPlayers = players.map(p => p.id === currentPlayer.id ? updatedPlayer : p);
          savePlayers(updatedPlayers);
          setCurrentPlayer(updatedPlayer);
      }
  };

  const removeMistake = (wordId: number) => {
       if (!currentPlayer) return;

       const updatedPlayer = {
           ...currentPlayer,
           mistakes: currentPlayer.mistakes.filter(id => id !== wordId)
       };
       const updatedPlayers = players.map(p => p.id === currentPlayer.id ? updatedPlayer : p);
       savePlayers(updatedPlayers);
       setCurrentPlayer(updatedPlayer);
  };

  const handleResetGame = () => {
      localStorage.removeItem('poke_players');
      localStorage.removeItem('clash_lb_quiz');
      localStorage.removeItem('clash_lb_match');
      localStorage.removeItem('clash_leaderboard_versus');
      setPlayers([]);
      setCurrentPlayer(null);
      if (appState !== 'USER_SELECT') setAppState('USER_SELECT');
      AudioEngine.playFail();
  };

  const getTotalScore = (p: Player) => {
      if (!p.scores) return 0;
      return Object.values(p.scores).reduce((acc, curr) => acc + curr, 0);
  };

  const startBattle = (level: number, mode: BattleMode) => {
      setCurrentLevel(level);
      setBattleMode(mode);
      setAppState('LEARNING'); 
      AudioEngine.playSelect();
  };
  
  const navigate = (state: AppState) => {
      AudioEngine.playSelect();
      setAppState(state);
  }

  if (appState === 'SPLASH') {
      return (
          <div className="h-[100dvh] w-full bg-red-600 flex flex-col items-center justify-center animate-fadeIn select-none overflow-hidden cursor-pointer relative bg-pattern-grid" onClick={() => navigate('USER_SELECT')}>
              <div className="absolute inset-0 bg-pattern-dots pointer-events-none"></div>
              {/* Pokeball Graphic */}
              <div className="w-40 h-40 bg-white rounded-full border-[12px] border-black flex items-center justify-center mb-8 relative overflow-hidden animate-bounce-slow">
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-red-600 border-b-[12px] border-black"></div>
                  <div className="w-12 h-12 bg-white rounded-full border-[6px] border-black z-10"></div>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-widest text-shadow-sm mb-2 text-center px-4 leading-none font-mono">PokéWord Battle</h1>
              <div className="text-yellow-300 font-bold uppercase tracking-wide text-xl md:text-2xl mb-12 bg-black/40 px-6 py-2 rounded-full backdrop-blur-sm">English Edition</div>
              <div className="animate-pulse text-black font-black text-xl md:text-2xl tracking-widest bg-white px-8 py-4 rounded-lg border-4 border-black shadow-lg">Tap to Start</div>
          </div>
      );
  }

  if (appState === 'USER_SELECT') {
      return <UserSelect 
          players={players} 
          avatars={AVATARS} 
          onSelect={(p) => { setCurrentPlayer(p); navigate('MENU'); }} 
          onCreate={createPlayer} 
          onReset={handleResetGame}
      />;
  }

  if (appState === 'MENU' && currentPlayer) {
      const totalScore = getTotalScore(currentPlayer);
      const mistakeCount = currentPlayer.mistakes?.length || 0;
      const nextLevelXp = getNextLevelXp(currentPlayer.trainerLevel);

      return (
          <div className="h-[100dvh] bg-red-500 flex items-center justify-center p-4 bg-pattern-grid">
              <Card className="max-w-md w-full p-8 text-center bg-white border-[6px] border-double border-gray-800">
                  <div className="mb-2 flex justify-center">
                      <PlayerAvatar avatar={currentPlayer.avatar} size="lg" className="border-4 border-yellow-400 shadow-xl" />
                  </div>
                  <h1 className="text-3xl font-black text-gray-800 mb-0 font-mono">Hi, {currentPlayer.name}!</h1>
                  
                  {/* Trainer Level & XP Bar */}
                  <div className="mb-6 px-4">
                      <div className="flex justify-between items-end mb-1">
                          <span className="font-bold font-mono text-sm text-gray-500">TRAINER LEVEL</span>
                          <span className="font-black font-mono text-xl text-blue-600">LVL {currentPlayer.trainerLevel}</span>
                      </div>
                      <ProgressBar current={currentPlayer.xp} max={nextLevelXp} color="bg-blue-500" />
                      <div className="text-right text-xs font-bold font-mono text-gray-400 mt-1">
                          XP: {currentPlayer.xp} / {nextLevelXp}
                      </div>
                  </div>
                  
                  <div className="space-y-3">
                      <Button onClick={() => navigate('WORLD_SELECT')} className="w-full text-xl py-3 shadow-xl border-2">
                          <Sword size={24} /> Adventure
                      </Button>
                      
                      <div className="relative">
                          <Button 
                            onClick={() => navigate('MISTAKE_REVIEW')} 
                            variant="success" 
                            className="w-full text-xl py-3 shadow-xl border-2"
                            disabled={mistakeCount === 0}
                          >
                             <Pokedex size={24} /> Pokedex Review
                          </Button>
                          {mistakeCount > 0 && (
                             <div className="absolute -top-2 -right-2 bg-red-600 text-white font-black rounded-full w-8 h-8 flex items-center justify-center border-2 border-white animate-bounce">
                                 {mistakeCount}
                             </div>
                          )}
                      </div>

                      <Button onClick={() => navigate('VERSUS_SETUP')} variant="danger" className="w-full text-xl py-3 shadow-xl border-2">
                          <VsSeeker size={24} /> Link Battle
                      </Button>
                      
                      <Button onClick={() => { setCurrentLevel(1); setLbTab('SINGLE'); setLbSubTab('QUIZ'); navigate('LEADERBOARD_VIEW'); }} variant="info" className="w-full text-xl py-3 shadow-xl border-2">
                          <Badge size={24} /> Hall of Fame
                      </Button>

                      <Button onClick={() => { setCurrentPlayer(null); navigate('USER_SELECT'); }} variant="secondary" className="w-full border-2">
                          Switch Save
                      </Button>
                  </div>
              </Card>
          </div>
      );
  }

  if (appState === 'MISTAKE_REVIEW' && currentPlayer) {
      return (
          <MistakeReview 
            player={currentPlayer}
            onRemoveMistake={removeMistake}
            onExit={() => navigate('MENU')}
          />
      );
  }

  if (appState === 'VERSUS_SETUP' && currentPlayer) {
      return <VersusSetup 
          currentPlayer={currentPlayer} 
          avatars={AVATARS}
          onBack={() => navigate('MENU')}
          onStart={(config) => {
              setVersusConfig(config);
              navigate('VERSUS_GAME');
          }}
      />;
  }

  if (appState === 'VERSUS_GAME' && versusConfig) {
      return <VersusGame 
          config={versusConfig} 
          onExit={() => navigate('MENU')}
          onGameOver={(winner) => saveVersusWin(winner)}
      />;
  }

  if (appState === 'WORLD_SELECT' && currentPlayer) {
      return (
          <div className="h-[100dvh] bg-blue-800 flex flex-col relative">
              <div className="absolute inset-0 bg-pattern-dots pointer-events-none"></div>
              <div className="bg-blue-900 p-4 text-white flex items-center justify-between shadow-lg z-10 border-b-4 border-black relative">
                  <Button variant="secondary" onClick={() => navigate('MENU')} className="px-3"><Home size={20}/></Button>
                  <h2 className="text-xl font-bold uppercase truncate font-mono">Select Region</h2>
                  <div className="bg-black/30 px-3 py-1 rounded flex items-center gap-2 border border-white/20">
                      <Badge className="text-yellow-400" size={16}/>
                      <span className="font-mono font-bold">{currentPlayer.maxUnlockedLevel-1}/{TOTAL_LEVELS}</span>
                  </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-0">
                  {WORLDS.map(w => {
                      const startLvl = (w.id - 1) * 10 + 1;
                      const isUnlocked = currentPlayer.maxUnlockedLevel >= startLvl;
                      return (
                          <button 
                              key={w.id} 
                              onClick={() => { if(isUnlocked) { setSelectedWorld(w.id); navigate('LEVEL_SELECT'); } }}
                              disabled={!isUnlocked}
                              className={`w-full relative rounded-lg overflow-hidden shadow-lg border-4 text-left transition-transform active:scale-95 ${isUnlocked ? 'border-gray-800' : 'bg-gray-600 border-gray-800 grayscale opacity-80'}`}
                          >
                              <div className={`p-6 ${w.theme} text-white flex items-center gap-4`}>
                                  <PlayerAvatar avatar={w.img} size="md" className="shrink-0 border-white shadow-md" />
                                  <div className="min-w-0">
                                      <div className="text-2xl font-black uppercase leading-tight text-shadow-sm font-mono">{w.name}</div>
                                      <div className={`text-sm font-bold ${w.textColor}`}>{w.desc}</div>
                                      <div className="mt-2 text-xs bg-black/40 inline-block px-2 py-1 rounded">
                                          Levels {startLvl}-{startLvl+9}
                                      </div>
                                  </div>
                                  {!isUnlocked && <Lock className="ml-auto text-gray-400 shrink-0" size={32} />}
                              </div>
                          </button>
                      );
                  })}
              </div>
          </div>
      );
  }

  if (appState === 'LEVEL_SELECT' && currentPlayer) {
      const world = WORLDS.find(w => w.id === selectedWorld);
      if (!world) return <div>World not found</div>;
      
      const startLvl = (selectedWorld - 1) * 10 + 1;
      const levels = Array.from({length: 10}, (_, i) => startLvl + i);

      return (
          <div className={`h-[100dvh] ${world.theme} flex flex-col relative`}>
              <div className="absolute inset-0 bg-pattern-dots pointer-events-none"></div>
              <div className="bg-black/30 p-4 text-white flex items-center justify-between backdrop-blur-md border-b-4 border-black relative z-10">
                  <Button variant="secondary" onClick={() => navigate('WORLD_SELECT')} className="px-3"><ArrowLeft/></Button>
                  <h2 className="text-xl font-bold uppercase truncate px-2 font-mono">{world.name}</h2>
                  <PlayerAvatar avatar={world.img} size="sm" className="border-white" />
              </div>
              <div className="flex-1 overflow-y-auto p-4 relative z-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {levels.map(lvl => {
                          const isUnlocked = lvl <= currentPlayer.maxUnlockedLevel;
                          
                          // Retrieve Global Bests using Leaderboard Utils
                          const quizLb = getLeaderboard(lvl, 'QUIZ');
                          const bestQuiz = quizLb.length > 0 ? quizLb[0] : null;
                          
                          const matchLb = getLeaderboard(lvl, 'MATCH');
                          const bestMatch = matchLb.length > 0 ? matchLb[0] : null;
                          
                          return (
                              <div 
                                  key={lvl}
                                  className={`
                                    flex flex-col min-h-[220px] rounded-lg border-4 shadow-lg overflow-hidden relative
                                    ${isUnlocked ? 'bg-white border-black' : 'bg-gray-700 border-gray-900'}
                                    poke-border
                                  `}
                              >
                                  {/* Level Header */}
                                  <div className={`${isUnlocked ? 'bg-gray-800' : 'bg-gray-900'} text-white font-bold text-center py-1 font-mono border-b-4 border-black z-10`}>
                                      LEVEL {lvl}
                                  </div>

                                  {/* Game Modes - Two large distinct buttons */}
                                  <div className="flex-1 flex flex-col">
                                      {/* Quiz Mode Button */}
                                      <button 
                                        onClick={() => isUnlocked && startBattle(lvl, 'QUIZ')}
                                        disabled={!isUnlocked}
                                        className="flex-1 bg-yellow-100 hover:bg-yellow-200 active:bg-yellow-300 border-b-4 border-black p-2 flex flex-row items-center justify-between transition-colors group relative px-4"
                                      >
                                          <div className="flex flex-col items-start">
                                              <div className="text-xs font-bold text-yellow-800 uppercase tracking-widest flex items-center gap-1">
                                                  <Sword size={14}/> Quiz Record
                                              </div>
                                              <div className="text-3xl md:text-4xl font-black font-mono text-yellow-600 group-hover:scale-110 transition-transform origin-left drop-shadow-sm">
                                                  {bestQuiz ? bestQuiz.score.toLocaleString() : '-'}
                                              </div>
                                          </div>
                                          {bestQuiz ? (
                                              <div className="flex flex-col items-end max-w-[50%]">
                                                   <PlayerAvatar avatar={bestQuiz.avatar} size="sm" className="w-8 h-8 md:w-10 md:h-10 border-2" />
                                                   <div className="text-[10px] md:text-xs font-bold text-gray-500 bg-white/50 px-2 rounded-full mt-1 truncate max-w-full">
                                                       {bestQuiz.playerName}
                                                   </div>
                                              </div>
                                          ) : (
                                              <div className="opacity-30"><Badge size={32} className="text-yellow-700"/></div>
                                          )}
                                      </button>

                                      {/* Match Mode Button */}
                                      <button 
                                        onClick={() => isUnlocked && startBattle(lvl, 'MATCH')}
                                        disabled={!isUnlocked}
                                        className="flex-1 bg-blue-100 hover:bg-blue-200 active:bg-blue-300 p-2 flex flex-row items-center justify-between transition-colors group relative px-4"
                                      >
                                          <div className="flex flex-col items-start">
                                              <div className="text-xs font-bold text-blue-800 uppercase tracking-widest flex items-center gap-1">
                                                  <Puzzle size={14}/> Match Record
                                              </div>
                                              <div className="text-3xl md:text-4xl font-black font-mono text-blue-600 group-hover:scale-110 transition-transform origin-left drop-shadow-sm">
                                                  {bestMatch ? formatTime(bestMatch.timeMs) : '-'}
                                              </div>
                                          </div>
                                          {bestMatch ? (
                                              <div className="flex flex-col items-end max-w-[50%]">
                                                   <PlayerAvatar avatar={bestMatch.avatar} size="sm" className="w-8 h-8 md:w-10 md:h-10 border-2" />
                                                   <div className="text-[10px] md:text-xs font-bold text-gray-500 bg-white/50 px-2 rounded-full mt-1 truncate max-w-full">
                                                       {bestMatch.playerName}
                                                   </div>
                                              </div>
                                          ) : (
                                               <div className="opacity-30"><Badge size={32} className="text-blue-700"/></div>
                                          )}
                                      </button>
                                  </div>

                                  {/* Locked Overlay */}
                                  {!isUnlocked && (
                                      <div className="absolute inset-0 bg-gray-900/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
                                          <Lock size={48} className="text-gray-400 mb-2"/>
                                          <span className="text-gray-400 font-bold font-mono text-xl tracking-widest">LOCKED</span>
                                      </div>
                                  )}
                              </div>
                          );
                      })}
                  </div>
              </div>
          </div>
      );
  }

  // Handle the new LEARNING state
  if (appState === 'LEARNING' && currentLevel) {
    return <LearningPhase 
        level={currentLevel}
        mode={battleMode}
        onStart={() => {
            AudioEngine.playSelect();
            setAppState('BATTLE');
        }}
        onBack={() => setAppState('LEVEL_SELECT')}
    />;
  }

  // Removed MODE_SELECT block as it is no longer used

  if (appState === 'LEADERBOARD_VIEW' && currentLevel && currentPlayer) {
      const lbSingle = getLeaderboard(currentLevel, lbSubTab);
      const lbVersus = getVersusLeaderboard();
      
      return (
          <div className="h-[100dvh] bg-black/90 flex items-center justify-center p-4 fixed inset-0 z-50">
               <Card className="max-w-md w-full p-4 text-center bg-white flex flex-col max-h-[95vh] border-4 border-gray-800">
                    <div className="flex items-center justify-between border-b-4 border-gray-800 pb-2 mb-2">
                        <button 
                            onClick={() => { AudioEngine.playSelect(); setCurrentLevel(Math.max(1, currentLevel - 1)) }}
                            disabled={currentLevel <= 1 || lbTab === 'VERSUS'}
                            className={`p-2 ${lbTab === 'VERSUS' ? 'opacity-0' : 'disabled:opacity-30'}`}
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div className="flex flex-col items-center">
                            <h2 className="text-xl font-black uppercase flex items-center gap-2 font-mono">
                                <Badge className="text-yellow-500" />
                                Hall of Fame
                            </h2>
                            <p className="font-bold text-gray-500 text-sm">{lbTab === 'SINGLE' ? `Level ${currentLevel}` : 'Link Battle'}</p>
                        </div>
                        <button 
                            onClick={() => { AudioEngine.playSelect(); setCurrentLevel(Math.min(TOTAL_LEVELS, currentLevel + 1)) }}
                            disabled={currentLevel >= TOTAL_LEVELS || lbTab === 'VERSUS'}
                            className={`p-2 ${lbTab === 'VERSUS' ? 'opacity-0' : 'disabled:opacity-30'}`}
                        >
                            <ArrowRight size={24} />
                        </button>
                    </div>

                    <div className="flex gap-2 mb-2">
                        <button 
                            onClick={() => setLbTab('SINGLE')} 
                            className={`flex-1 py-2 font-bold border-b-4 text-sm uppercase transition-all ${lbTab === 'SINGLE' ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                        >
                            Single Player
                        </button>
                        <button 
                            onClick={() => setLbTab('VERSUS')} 
                            className={`flex-1 py-2 font-bold border-b-4 text-sm uppercase transition-all ${lbTab === 'VERSUS' ? 'border-red-500 text-red-600 bg-red-50' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                        >
                            Versus
                        </button>
                    </div>

                    {lbTab === 'SINGLE' && (
                        <div className="flex gap-2 mb-4 p-1 bg-gray-100 rounded-lg">
                             <button 
                                onClick={() => setLbSubTab('QUIZ')}
                                className={`flex-1 py-1 rounded-md text-sm font-bold transition-all ${lbSubTab === 'QUIZ' ? 'bg-white shadow text-black' : 'text-gray-400'}`}
                             >
                                 <div className="flex items-center justify-center gap-2"><Sword size={14}/> Quiz</div>
                             </button>
                             <button 
                                onClick={() => setLbSubTab('MATCH')}
                                className={`flex-1 py-1 rounded-md text-sm font-bold transition-all ${lbSubTab === 'MATCH' ? 'bg-white shadow text-black' : 'text-gray-400'}`}
                             >
                                 <div className="flex items-center justify-center gap-2"><Puzzle size={14}/> Match</div>
                             </button>
                        </div>
                    )}

                    <div className="flex-1 overflow-y-auto bg-gray-50 border-2 border-gray-300 rounded-sm p-2 mb-4">
                        {lbTab === 'SINGLE' ? (
                            lbSingle.length > 0 ? (
                                <table className="w-full text-left text-sm md:text-base">
                                    <thead>
                                        <tr className="border-b-2 border-gray-300 text-gray-500">
                                            <th className="p-2">#</th>
                                            <th className="p-2">Trainer</th>
                                            <th className="p-2 text-right">
                                                {lbSubTab === 'QUIZ' ? 'Score' : 'Time'}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {lbSingle.map((entry, i) => (
                                            <tr key={i} className={`border-b border-gray-200 ${entry.playerName === currentPlayer.name ? 'bg-yellow-100 font-bold' : ''}`}>
                                                <td className="p-2 font-bold">{i+1}</td>
                                                <td className="p-2">
                                                    <span className="truncate w-full block">{entry.playerName}</span>
                                                </td>
                                                <td className="p-2 text-right font-mono font-bold">
                                                    {lbSubTab === 'QUIZ' 
                                                        ? (entry.score ? entry.score.toLocaleString() : '-') 
                                                        : (entry.timeMs ? formatTime(entry.timeMs) : '-')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="py-8 text-gray-400 font-bold italic flex flex-col items-center">
                                    <div>No records yet.</div>
                                    <div className="text-xs font-normal">Be the very best!</div>
                                </div>
                            )
                        ) : (
                            lbVersus.length > 0 ? (
                                <table className="w-full text-left text-sm md:text-base">
                                    <thead>
                                        <tr className="border-b-2 border-gray-300">
                                            <th className="p-2">#</th>
                                            <th className="p-2">Trainer</th>
                                            <th className="p-2 text-right">Wins</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {lbVersus.map((entry, i) => (
                                            <tr key={i} className={`border-b border-gray-200 ${entry.playerName === currentPlayer.name ? 'bg-yellow-100 font-bold' : ''}`}>
                                                <td className="p-2 font-bold">{i+1}</td>
                                                <td className="p-2">
                                                    <span className="truncate w-full block">{entry.playerName}</span>
                                                </td>
                                                <td className="p-2 text-right font-mono font-bold text-red-600">{entry.wins}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="py-8 text-gray-400 font-bold italic">
                                    No Versus records found.
                                </div>
                            )
                        )}
                    </div>

                    <Button onClick={() => navigate(appState === 'MENU' ? 'MENU' : 'LEVEL_SELECT')} variant="secondary" className="w-full">
                        Close
                    </Button>
               </Card>
          </div>
      );
  }

  if (appState === 'BATTLE' && currentLevel && currentPlayer) {
      const highScore = currentPlayer.scores?.[currentLevel] || 0;
      
      if (battleMode === 'QUIZ') {
          return <SinglePlayerBattle 
              level={currentLevel} 
              currentPlayer={currentPlayer}
              highScore={highScore}
              onWin={(mistakes, score) => {
                  const xp = score; // Quiz Mode: XP = Score
                  setBattleResult({ status: 'WIN', score, xpGained: xp, leveledUp: false });
                  setAppState('RESULT'); // Navigate first
                  // Delay updates slightly to ensure state transition is clean, or just call directly
                  updatePlayerProgress(currentPlayer.id, currentLevel, score, 0, 'QUIZ', xp);
                  saveScore(currentLevel, currentPlayer, 0, score, 'QUIZ');
              }}
              onLose={() => {
                  setBattleResult({ status: 'LOSE' });
                  setAppState('RESULT');
              }}
              onExit={() => navigate('LEVEL_SELECT')}
              onAddMistake={addMistake}
          />;
      } else {
          const matchLb = getLeaderboard(currentLevel, 'MATCH');
          const userMatchEntry = matchLb.find((e: any) => e.playerName === currentPlayer.name);
          const bestTimeMs = userMatchEntry ? userMatchEntry.timeMs : 0;

          return <SinglePlayerMatch 
              level={currentLevel}
              currentPlayer={currentPlayer}
              bestTimeMs={bestTimeMs}
              onWin={(mistakes, timeMs) => {
                  // Match Mode: Base 500 XP + Bonus for speed (faster than 60s)
                  // Bonus = (60000 - timeMs) / 10. Max around 6000 extra.
                  const baseXp = 500;
                  const speedBonus = Math.max(0, Math.floor((60000 - timeMs) / 10));
                  const xp = baseXp + speedBonus;
                  
                  setBattleResult({ status: 'WIN', timeMs, xpGained: xp, leveledUp: false });
                  setAppState('RESULT');
                  updatePlayerProgress(currentPlayer.id, currentLevel, 0, timeMs, 'MATCH', xp); 
                  saveScore(currentLevel, currentPlayer, timeMs, 0, 'MATCH');
              }}
              onLose={() => {
                  setBattleResult({ status: 'LOSE' });
                  setAppState('RESULT');
              }}
              onExit={() => navigate('LEVEL_SELECT')}
              onAddMistake={addMistake}
          />
      }
  }

  if (appState === 'RESULT' && battleResult) {
      const isWin = battleResult.status === 'WIN';
      const leaderboard = (isWin && currentLevel) ? getLeaderboard(currentLevel, battleMode) : [];

      return (
          <div className="h-[100dvh] bg-black/90 flex items-center justify-center p-4">
              <Card className={`max-w-md w-full p-6 text-center ${isWin ? 'bg-yellow-50' : 'bg-gray-200'} flex flex-col max-h-[90vh] border-4 border-gray-800 relative overflow-hidden`}>
                  
                  {/* Level Up Overlay */}
                  {battleResult.leveledUp && (
                      <div className="absolute inset-0 bg-black/80 z-50 flex flex-col items-center justify-center animate-fadeIn pointer-events-none">
                          <div className="text-6xl animate-bounce mb-4">🌟</div>
                          <div className="text-5xl font-black text-yellow-400 font-mono tracking-widest roblox-text-shadow text-shadow-sm mb-2">LEVEL UP!</div>
                          <div className="text-white font-mono font-bold text-2xl">TRAINER LVL {currentPlayer?.trainerLevel}</div>
                      </div>
                  )}

                  <div className="text-6xl mb-2 animate-bounce">{isWin ? '🏆' : '💀'}</div>
                  <h2 className="text-4xl font-black mb-1 uppercase text-shadow-sm font-mono">{isWin ? 'VICTORY!' : 'DEFEATED'}</h2>
                  
                  {isWin && (
                      <>
                        {battleResult.xpGained !== undefined && (
                             <div className="mb-2 bg-blue-100 border-2 border-blue-300 rounded-sm p-2 animate-pulse">
                                <div className="text-xs font-bold text-blue-800">EXPERIENCE GAINED</div>
                                <div className="text-3xl font-black font-mono text-blue-600 tracking-widest">
                                    +{battleResult.xpGained} XP
                                </div>
                             </div>
                        )}

                        {battleResult.score !== undefined && (
                             <div className="mb-4">
                                <div className="text-sm font-bold text-gray-500">FINAL SCORE</div>
                                <div className="text-6xl font-black font-mono text-yellow-600 tracking-widest drop-shadow-sm">
                                    {battleResult.score.toLocaleString()}
                                </div>
                             </div>
                        )}

                        {battleResult.timeMs && battleResult.timeMs > 0 && (
                            <div className="mb-4">
                                <div className="text-sm font-bold text-gray-500">CLEAR TIME</div>
                                <div className="text-6xl font-black font-mono text-blue-600 tracking-widest drop-shadow-sm">
                                    {formatTime(battleResult.timeMs)}
                                </div>
                            </div>
                        )}
                      </>
                  )}

                  {isWin && leaderboard.length > 0 && (
                      <div className="flex-1 overflow-y-auto bg-white border-2 border-black rounded-sm p-2 mb-4">
                          <h3 className="text-lg font-black uppercase border-b-2 border-black mb-2 flex items-center justify-center gap-2 font-mono">
                              <Badge size={16}/> 
                              {battleMode === 'QUIZ' ? 'Hall of Fame' : 'Fastest Records'}
                          </h3>
                          <table className="w-full text-left text-sm">
                              <thead>
                                  <tr className="bg-gray-100">
                                      <th className="p-1">#</th>
                                      <th className="p-1">Name</th>
                                      <th className="p-1 text-right">
                                          {battleMode === 'QUIZ' ? 'Score' : 'Time'}
                                      </th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {leaderboard.map((entry, i) => (
                                      <tr key={i} className={`border-b ${entry.playerName === currentPlayer?.name && (battleMode === 'QUIZ' ? entry.score === battleResult.score : entry.timeMs === battleResult.timeMs) ? 'bg-yellow-100 font-bold' : ''}`}>
                                          <td className="p-1 font-bold">{i+1}</td>
                                          <td className="p-1">
                                              <span className="truncate w-full block">{entry.playerName}</span>
                                          </td>
                                          <td className="p-1 text-right font-mono">
                                              {battleMode === 'QUIZ' 
                                                  ? (entry.score ? entry.score.toLocaleString() : '-') 
                                                  : (entry.timeMs ? formatTime(entry.timeMs) : '-')}
                                          </td>
                                      </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  )}

                  <div className="space-y-2 mt-auto">
                      {isWin && (
                          <Button onClick={() => navigate('LEVEL_SELECT')} variant="success" className="w-full text-lg py-2">
                              Continue <ArrowRight/>
                          </Button>
                      )}
                      {!isWin && (
                          <Button onClick={() => navigate('BATTLE')} variant="primary" className="w-full text-lg py-2">
                              Try Again <RefreshCcw/>
                          </Button>
                      )}
                      <Button onClick={() => navigate('LEVEL_SELECT')} variant="secondary" className="w-full py-2">
                          Return to Map
                      </Button>
                  </div>
              </Card>
          </div>
      );
  }

  return <div>Unexpected Error.</div>;
}

export default App;
