
import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import PlayerAvatar from '../components/PlayerAvatar';
import { UserPlus, RefreshCcw } from '../components/Icons';
import { Player } from '../types';

interface UserSelectProps {
  players: Player[];
  avatars: string[];
  onSelect: (player: Player) => void;
  onCreate: (name: string, avatar: string) => void;
  onReset: () => void;
}

const UserSelect: React.FC<UserSelectProps> = ({ players, onSelect, onCreate, avatars, onReset }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAvatar, setNewAvatar] = useState(avatars[0]);

  const handleCreate = () => {
      if (!newName.trim()) return;
      onCreate(newName, newAvatar);
  };

  return (
      <div className="h-[100dvh] bg-red-600 p-4 flex flex-col items-center justify-center bg-pattern-grid">
          <Card className="max-w-md w-full p-6 bg-white border-4 border-black">
              <h2 className="text-3xl font-black text-center mb-6 uppercase text-gray-800 font-mono tracking-widest border-b-4 border-black pb-2">
                  {isCreating ? "New Save File" : "Select Save"}
              </h2>
              
              {!isCreating ? (
                  <div className="space-y-4">
                      {players.length > 0 ? (
                          <div className="grid grid-cols-2 gap-4 max-h-60 overflow-y-auto p-2">
                              {players.map(p => (
                                  <button key={p.id} onClick={() => onSelect(p)} className="flex flex-col items-center p-3 bg-gray-100 rounded-sm border-2 border-black hover:bg-blue-100 transition-colors roblox-shadow active:translate-y-1 active:shadow-none">
                                      <PlayerAvatar avatar={p.avatar} size="md" />
                                      <span className="font-bold mt-2 truncate w-full text-center font-mono text-lg">{p.name}</span>
                                      <span className="text-xs text-blue-600 font-bold font-mono">TRAINER LVL {p.trainerLevel || 1}</span>
                                      <span className="text-[10px] text-gray-500 font-bold font-mono">Map: {p.maxUnlockedLevel}</span>
                                  </button>
                              ))}
                          </div>
                      ) : (
                          <div className="text-center py-8 text-gray-500 font-bold font-mono">
                              No save data found.
                          </div>
                      )}
                      
                      <Button onClick={() => setIsCreating(true)} variant="success" className="w-full">
                          <UserPlus size={20} /> New Game
                      </Button>

                      <div className="pt-4 border-t-4 border-black">
                          {showResetConfirm ? (
                              <div className="bg-red-100 p-2 border-2 border-red-500 rounded-sm animate-fadeIn">
                                  <div className="text-red-600 font-bold text-center text-xs mb-2 font-mono">
                                      ERASE ALL DATA?
                                  </div>
                                  <div className="flex gap-2">
                                      <button 
                                          onClick={() => setShowResetConfirm(false)} 
                                          className="flex-1 bg-gray-200 border-2 border-black rounded-sm font-bold text-xs py-2 hover:bg-gray-300 shadow-sm font-mono"
                                      >
                                          NO
                                      </button>
                                      <button 
                                          onClick={() => { onReset(); setShowResetConfirm(false); }} 
                                          className="flex-1 bg-red-600 text-white border-2 border-black rounded-sm font-bold text-xs py-2 hover:bg-red-500 shadow-sm font-mono"
                                      >
                                          YES
                                      </button>
                                  </div>
                              </div>
                          ) : (
                              <button 
                                  onClick={() => setShowResetConfirm(true)}
                                  className="w-full text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-red-600 flex items-center justify-center gap-2 font-mono"
                              >
                                  <RefreshCcw size={14}/> Reset Data
                              </button>
                          )}
                      </div>
                  </div>
              ) : (
                  <div className="space-y-4">
                      <div className="flex justify-center mb-4">
                          <PlayerAvatar avatar={newAvatar} size="lg" />
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                          {avatars.filter(a => a !== 'pokeball' && a !== 'rattata' && a !== 'caterpie' && a !== 'onix' && a !== 'starmie' && a !== 'giovanni').map(a => (
                              <button key={a} onClick={() => setNewAvatar(a)} className={`shrink-0 p-1 rounded-sm border-2 ${newAvatar === a ? 'bg-yellow-200 border-black' : 'bg-gray-100 border-transparent'}`}>
                                  <PlayerAvatar avatar={a} size="sm" className="w-12 h-12" />
                              </button>
                          ))}
                      </div>
                      <input 
                          type="text" 
                          placeholder="TRAINER NAME" 
                          className="w-full p-3 border-4 border-black rounded-sm font-bold text-center text-xl uppercase placeholder:text-gray-300 font-mono"
                          value={newName}
                          maxLength={10}
                          onChange={(e) => setNewName(e.target.value)}
                      />
                      <div className="flex gap-2">
                          <Button onClick={() => setIsCreating(false)} variant="secondary" className="flex-1">Back</Button>
                          <Button onClick={handleCreate} variant="success" className="flex-1" disabled={!newName.trim()}>Start</Button>
                      </div>
                  </div>
              )}
          </Card>
      </div>
  );
};

export default UserSelect;
