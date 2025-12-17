
import React, { useEffect, useState } from 'react';
import Button from '../components/Button';
import { ArrowLeft, ArrowRight, Volume2, Sword, Puzzle, Pokedex } from '../components/Icons';
import { Word, BattleMode } from '../types';
import { getWordsForLevel } from '../constants';
import { AudioEngine } from '../utils/audio';

interface LearningPhaseProps {
    level: number;
    mode: BattleMode;
    onStart: () => void;
    onBack: () => void;
}

const LearningPhase: React.FC<LearningPhaseProps> = ({ level, mode, onStart, onBack }) => {
    const [words, setWords] = useState<Word[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setWords(getWordsForLevel(level));
        setCurrentIndex(0);
    }, [level]);

    const currentWord = words[currentIndex];

    // Auto-speak when word changes
    useEffect(() => {
        if (currentWord) {
             const timer = setTimeout(() => {
                 AudioEngine.speak(currentWord.word);
             }, 500);
             return () => clearTimeout(timer);
        }
    }, [currentWord]);

    const handleNext = () => {
        if (currentIndex < words.length - 1) {
            setCurrentIndex(prev => prev + 1);
            AudioEngine.playSelect();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            AudioEngine.playSelect();
        }
    };

    if (!currentWord) return <div>Loading...</div>;

    return (
        <div className="h-[100dvh] bg-red-600 flex flex-col items-center bg-pattern-grid">
             {/* Header */}
             <div className="w-full bg-red-700 p-2 border-b-4 border-black flex justify-between items-center shadow-md shrink-0 z-20">
                 <Button variant="secondary" onClick={onBack} className="px-2 py-1 h-10 mb-0"><ArrowLeft size={24}/></Button>
                 <div className="flex items-center gap-2 text-white font-mono">
                     <Pokedex size={32} />
                     <h2 className="text-2xl md:text-4xl font-black uppercase tracking-widest text-shadow-sm">
                         Intel: LVL {level}
                     </h2>
                 </div>
                 <div className="w-10"></div>
             </div>

             {/* Content Area - Styled like a Pokedex Screen */}
             <div className="flex-1 w-full max-w-2xl p-4 overflow-hidden flex flex-col">
                 <div className="bg-white border-4 border-black rounded-sm flex-1 flex flex-col overflow-hidden shadow-inner p-1">
                     {/* Inner Screen Bezel */}
                     <div className="bg-cyan-100 flex-1 border-2 border-gray-300 flex flex-col relative inner-shadow overflow-hidden">
                         
                         {/* Header Info */}
                         <div className="absolute top-0 left-0 right-0 p-2 flex justify-between items-center z-10">
                            <span className="bg-black/20 text-black/60 px-2 rounded font-mono font-bold text-xs md:text-sm">
                                {mode === 'QUIZ' ? "TARGET ACQUISITION" : "PAIR MATCHING"}
                            </span>
                            <span className="bg-black text-green-400 px-3 py-1 rounded-sm font-mono font-bold text-xl border-2 border-green-600 shadow-sm">
                                {currentIndex + 1} / {words.length}
                            </span>
                         </div>

                         {/* Main Word Card */}
                         <div className="flex-1 flex flex-col items-center justify-center p-4 w-full">
                             <div className="bg-white/80 backdrop-blur-sm border-4 border-black p-8 rounded-sm shadow-xl w-full flex flex-col items-center gap-6 relative animate-fadeIn">
                                 
                                 <button 
                                     onClick={() => AudioEngine.speak(currentWord.word)}
                                     className="absolute top-2 right-2 bg-blue-100 hover:bg-blue-300 p-3 rounded-full border-2 border-black transition-transform active:scale-95"
                                 >
                                     <Volume2 size={40} className="text-blue-600"/>
                                 </button>

                                 <div className="mt-8 mb-4 w-full text-center">
                                     <h1 className="text-6xl md:text-8xl font-black font-mono text-gray-900 leading-none break-words drop-shadow-sm">
                                         {currentWord.word}
                                     </h1>
                                 </div>
                                 
                                 <div className="w-full h-1 bg-black/10 rounded-full"></div>

                                 <div className="mb-4">
                                     <p className="text-4xl md:text-6xl font-bold font-mono text-gray-600 uppercase bg-yellow-200 px-4 py-1 inline-block border-2 border-black transform -rotate-1 shadow-md">
                                         {currentWord.meaning}
                                     </p>
                                 </div>
                             </div>
                         </div>

                         {/* Navigation Controls Overlay */}
                         <div className="w-full p-4 flex justify-between items-center z-10 pb-6">
                             <Button 
                                onClick={handlePrev} 
                                disabled={currentIndex === 0}
                                variant="secondary"
                                className="w-20 h-20 rounded-full flex items-center justify-center border-4"
                             >
                                 <ArrowLeft size={32}/>
                             </Button>

                             <div className="h-4"></div> {/* Spacer */}

                             <Button 
                                onClick={handleNext} 
                                disabled={currentIndex === words.length - 1}
                                variant="secondary"
                                className="w-20 h-20 rounded-full flex items-center justify-center border-4"
                             >
                                 <ArrowRight size={32}/>
                             </Button>
                         </div>
                     </div>
                 </div>
             </div>

             {/* Footer Actions */}
             <div className="w-full bg-red-700 p-4 border-t-4 border-black shrink-0 z-20 flex justify-center pb-8">
                 <Button onClick={onStart} variant="success" className="w-full max-w-md py-4 text-4xl shadow-xl animate-bounce-slow border-black">
                     {mode === 'QUIZ' ? <><Sword size={40} className="mr-3"/> BATTLE START</> : <><Puzzle size={40} className="mr-3"/> MATCH START</>}
                 </Button>
             </div>
        </div>
    );
};

export default LearningPhase;
