
import React from 'react';

interface PlayerAvatarProps {
  avatar: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const PlayerAvatar: React.FC<PlayerAvatarProps> = ({ avatar, size = "md", className = "" }) => {
    const sizeClasses = {
        sm: "w-12 h-12 border-2",
        md: "w-24 h-24 border-4",
        lg: "w-36 h-36 border-4"
    };

    // --- SVG Pokémon Generators ---
    
    const Pikachu = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-yellow-300">
         <path d="M20 10 L30 40 L10 30 Z" fill="black" /> {/* Ears */}
         <path d="M80 10 L70 40 L90 30 Z" fill="black" />
         <path d="M20 10 L30 40 L35 45" stroke="black" fill="none" />
         <circle cx="35" cy="55" r="5" fill="black" />
         <circle cx="65" cy="55" r="5" fill="black" />
         <circle cx="20" cy="65" r="8" fill="red" />
         <circle cx="80" cy="65" r="8" fill="red" />
         <path d="M45 70 Q50 75 55 70" stroke="black" strokeWidth="2" fill="none" />
         <polygon points="5,70 10,60 20,65 25,50" fill="yellow" stroke="black" /> {/* Tail base */}
      </svg>
    );

    const Charmander = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-orange-400">
         <path d="M50 20 Q80 20 80 50 Q80 80 50 80 Q20 80 20 50 Q20 20 50 20" fill="orange" />
         <circle cx="35" cy="45" r="4" fill="black" />
         <circle cx="65" cy="45" r="4" fill="black" />
         <path d="M40 60 Q50 55 60 60" stroke="black" strokeWidth="2" fill="none" />
         {/* Flame */}
         <path d="M85 70 Q95 50 85 30 Q75 50 85 70" fill="red" />
         <path d="M85 65 Q90 50 85 40" fill="yellow" />
      </svg>
    );

    const Squirtle = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-blue-300">
         <circle cx="50" cy="50" r="35" fill="#60a5fa" />
         <circle cx="35" cy="45" r="4" fill="black" />
         <circle cx="65" cy="45" r="4" fill="black" />
         <path d="M40 65 Q50 70 60 65" stroke="black" strokeWidth="2" fill="none" />
         {/* Shell */}
         <path d="M15 50 Q5 60 15 70" fill="#78350f" stroke="white" />
         <path d="M85 50 Q95 60 85 70" fill="#78350f" stroke="white" />
      </svg>
    );

    const Bulbasaur = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-teal-400">
         <path d="M20 20 Q50 0 80 20 L70 50 L30 50 Z" fill="#4ade80" stroke="black" /> {/* Bulb */}
         <circle cx="35" cy="60" r="4" fill="red" />
         <circle cx="65" cy="60" r="4" fill="red" />
         <path d="M45 70 L55 70" stroke="black" strokeWidth="2" />
         <path d="M30 40 L20 30" stroke="black" strokeWidth="2" /> {/* Ears */}
         <path d="M70 40 L80 30" stroke="black" strokeWidth="2" />
      </svg>
    );

    const Eevee = () => (
       <svg viewBox="0 0 100 100" className="w-full h-full bg-amber-200">
         <path d="M20 20 L30 50 L10 40 Z" fill="#92400e" />
         <path d="M80 20 L70 50 L90 40 Z" fill="#92400e" />
         <circle cx="50" cy="60" r="30" fill="#d97706" />
         <circle cx="35" cy="55" r="4" fill="black" />
         <circle cx="65" cy="55" r="4" fill="black" />
         <path d="M45 65 L55 65" stroke="black" strokeWidth="2" />
         <path d="M30 80 Q50 95 70 80" fill="#fef3c7" /> {/* Collar */}
       </svg>
    );

    const Jigglypuff = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-pink-200">
         <circle cx="50" cy="50" r="35" fill="#f9a8d4" />
         <path d="M25 30 L35 45 L15 45 Z" fill="#f9a8d4" stroke="black" />
         <path d="M75 30 L65 45 L85 45 Z" fill="#f9a8d4" stroke="black" />
         <circle cx="35" cy="50" r="8" fill="white" stroke="black" />
         <circle cx="35" cy="50" r="3" fill="blue" />
         <circle cx="65" cy="50" r="8" fill="white" stroke="black" />
         <circle cx="65" cy="50" r="3" fill="blue" />
         <path d="M45 65 Q50 60 55 65" stroke="black" />
         <path d="M45 30 Q50 40 55 30" stroke="black" fill="none"/> {/* Curl */}
      </svg>
    );

    const Snorlax = () => (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-blue-900">
          <circle cx="50" cy="50" r="40" fill="#1e3a8a" />
          <path d="M30 40 Q50 30 70 40 Q80 60 70 80 Q50 90 30 80 Q20 60 30 40" fill="#fef9c3" />
          <line x1="35" y1="50" x2="45" y2="50" stroke="black" strokeWidth="3" />
          <line x1="55" y1="50" x2="65" y2="50" stroke="black" strokeWidth="3" />
          <path d="M45 60 L55 60" stroke="black" strokeWidth="2" />
          <polygon points="48,60 52,60 50,58" fill="black" />
      </svg>
    );

    const Meowth = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-yellow-100">
             <path d="M40 20 L50 30 L60 20" fill="gold" stroke="black" /> {/* Coin */}
             <circle cx="50" cy="55" r="30" fill="#fef9c3" />
             <line x1="20" y1="50" x2="40" y2="55" stroke="black" />
             <line x1="20" y1="60" x2="40" y2="60" stroke="black" />
             <line x1="80" y1="50" x2="60" y2="55" stroke="black" />
             <line x1="80" y1="60" x2="60" y2="60" stroke="black" />
             <circle cx="40" cy="50" r="3" fill="black" />
             <circle cx="60" cy="50" r="3" fill="black" />
        </svg>
    );

    const Psyduck = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-yellow-400">
             <path d="M45 15 L50 5 L55 15" stroke="black" fill="none" /> {/* Hair */}
             <circle cx="50" cy="50" r="35" fill="#facc15" />
             <circle cx="40" cy="45" r="5" fill="white" stroke="black" />
             <circle cx="40" cy="45" r="1" fill="black" />
             <circle cx="60" cy="45" r="5" fill="white" stroke="black" />
             <circle cx="60" cy="45" r="1" fill="black" />
             <path d="M35 55 Q50 70 65 55" fill="#fde047" stroke="black" /> {/* Bill */}
        </svg>
    );

    const Gengar = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-purple-800">
             <path d="M20 50 Q50 20 80 50 Q90 80 50 90 Q10 80 20 50" fill="#581c87" />
             <path d="M30 50 L40 55 L30 60" fill="red" />
             <path d="M70 50 L60 55 L70 60" fill="red" />
             <path d="M30 70 Q50 80 70 70" fill="white" />
             <line x1="30" y1="70" x2="70" y2="70" stroke="black" />
        </svg>
    );
    
    const Mewtwo = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-purple-200">
            <path d="M30 20 L35 40" stroke="#a855f7" strokeWidth="3" />
            <path d="M70 20 L65 40" stroke="#a855f7" strokeWidth="3" />
            <circle cx="50" cy="50" r="30" fill="#e9d5ff" />
            <path d="M35 45 L50 60 L65 45" stroke="#6b21a8" fill="none" />
            <circle cx="40" cy="50" r="3" fill="#6b21a8" />
            <circle cx="60" cy="50" r="3" fill="#6b21a8" />
        </svg>
    );
    
    const Dragonite = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-orange-200">
            <circle cx="50" cy="50" r="40" fill="#f97316" />
            <circle cx="40" cy="40" r="5" fill="black" />
            <circle cx="60" cy="40" r="5" fill="black" />
            <path d="M30 20 L40 30" stroke="orange" strokeWidth="4" />
            <path d="M70 20 L60 30" stroke="orange" strokeWidth="4" />
            <path d="M45 60 Q50 65 55 60" stroke="black" fill="none" />
        </svg>
    );

    const Gyarados = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-blue-700">
             <path d="M20 20 L40 40 L30 50 L20 60" fill="#1e40af" stroke="cyan" />
             <rect x="40" y="20" width="40" height="60" fill="#1e3a8a" />
             <circle cx="50" cy="40" r="5" fill="red" />
             <path d="M45 60 L75 60" stroke="white" strokeWidth="5" />
        </svg>
    );

    const Lapras = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-blue-400">
            <path d="M20 60 Q50 40 80 60 L70 80 L30 80 Z" fill="#60a5fa" />
            <path d="M40 60 L40 30 L50 20 L60 30 L60 60" fill="#60a5fa" />
            <path d="M30 60 Q50 40 70 60" fill="gray" opacity="0.5" /> {/* Shell */}
            <circle cx="45" cy="35" r="2" fill="black" />
            <circle cx="55" cy="35" r="2" fill="black" />
        </svg>
    );

    const Arcanine = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-orange-600">
             <circle cx="50" cy="50" r="35" fill="#ea580c" />
             <path d="M20 20 L30 40" fill="#fef3c7" stroke="black" />
             <path d="M80 20 L70 40" fill="#fef3c7" stroke="black" />
             <circle cx="40" cy="45" r="4" fill="black" />
             <circle cx="60" cy="45" r="4" fill="black" />
             <path d="M30 60 Q50 80 70 60" fill="#fef3c7" /> {/* Mane */}
        </svg>
    );

    const Lugia = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-blue-50">
             <path d="M30 30 L70 30 L50 80 Z" fill="white" stroke="blue" />
             <path d="M20 40 L40 50" stroke="blue" strokeWidth="5" />
             <path d="M80 40 L60 50" stroke="blue" strokeWidth="5" />
             <circle cx="45" cy="45" r="3" fill="black" />
             <circle cx="55" cy="45" r="3" fill="black" />
             <path d="M50 30 L50 10" stroke="blue" strokeWidth="3" />
        </svg>
    );

    const Rayquaza = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-green-800">
             <path d="M20 80 Q50 20 80 80" fill="none" stroke="#166534" strokeWidth="15" />
             <circle cx="50" cy="30" r="15" fill="#166534" />
             <circle cx="45" cy="25" r="3" fill="yellow" />
             <circle cx="55" cy="25" r="3" fill="yellow" />
             <path d="M20 30 L80 30" stroke="gold" strokeWidth="2" />
        </svg>
    );

    const Pokeball = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-gray-200">
            <circle cx="50" cy="50" r="40" fill="white" stroke="black" strokeWidth="4" />
            <path d="M10 50 A40 40 0 0 1 90 50" fill="red" />
            <rect x="10" y="46" width="80" height="8" fill="black" />
            <circle cx="50" cy="50" r="12" fill="white" stroke="black" strokeWidth="4" />
            <circle cx="50" cy="50" r="6" fill="white" stroke="black" strokeWidth="1" />
        </svg>
    );

    // Enemies
    const Rattata = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-purple-400">
             <circle cx="50" cy="60" r="30" fill="#a855f7" />
             <circle cx="25" cy="40" r="15" fill="#d8b4fe" stroke="black" />
             <circle cx="75" cy="40" r="15" fill="#d8b4fe" stroke="black" />
             <circle cx="40" cy="60" r="3" fill="red" />
             <circle cx="60" cy="60" r="3" fill="red" />
             <path d="M45 70 L55 70" stroke="white" strokeWidth="4" />
        </svg>
    );

    const Caterpie = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-green-200">
            <circle cx="50" cy="30" r="20" fill="#4ade80" stroke="black" />
            <circle cx="50" cy="60" r="15" fill="#4ade80" stroke="black" />
            <circle cx="50" cy="85" r="10" fill="#4ade80" stroke="black" />
            <path d="M50 30 L40 10" stroke="red" strokeWidth="3" />
            <path d="M50 30 L60 10" stroke="red" strokeWidth="3" />
            <circle cx="45" cy="30" r="5" fill="black" />
            <circle cx="55" cy="30" r="5" fill="black" />
        </svg>
    );

    const Onix = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-stone-500">
             <circle cx="50" cy="20" r="15" fill="#78716c" stroke="black" />
             <circle cx="50" cy="45" r="12" fill="#78716c" stroke="black" />
             <circle cx="50" cy="65" r="10" fill="#78716c" stroke="black" />
             <circle cx="50" cy="80" r="8" fill="#78716c" stroke="black" />
             <path d="M45 15 L55 25" stroke="black" />
             <path d="M55 15 L45 25" stroke="black" />
        </svg>
    );

    const Starmie = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-purple-600">
             <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#9333ea" stroke="#fbbf24" strokeWidth="2" />
             <circle cx="50" cy="50" r="10" fill="#ef4444" stroke="gold" strokeWidth="3" />
        </svg>
    );

    const Giovanni = () => (
        <svg viewBox="0 0 100 100" className="w-full h-full bg-gray-800">
             <rect x="20" y="20" width="60" height="80" fill="#1f2937" />
             <circle cx="50" cy="30" r="20" fill="#fca5a5" />
             <rect x="30" y="80" width="40" height="10" fill="orange" /> {/* Badge */}
             <path d="M40 30 L60 30" stroke="black" />
             <path d="M45 40 L55 40" stroke="black" />
        </svg>
    );


    const renderContent = (type: string) => {
        switch(type) {
            case 'pikachu': return <Pikachu />;
            case 'charmander': return <Charmander />;
            case 'squirtle': return <Squirtle />;
            case 'bulbasaur': return <Bulbasaur />;
            case 'eevee': return <Eevee />;
            case 'jigglypuff': return <Jigglypuff />;
            case 'meowth': return <Meowth />;
            case 'psyduck': return <Psyduck />;
            case 'gengar': return <Gengar />;
            case 'snorlax': return <Snorlax />;
            case 'mewtwo': return <Mewtwo />;
            
            case 'dragonite': return <Dragonite />;
            case 'gyarados': return <Gyarados />;
            case 'lapras': return <Lapras />;
            case 'arcanine': return <Arcanine />;
            case 'lugia': return <Lugia />;
            case 'rayquaza': return <Rayquaza />;

            case 'pokeball': return <Pokeball />;
            
            // Enemies
            case 'rattata': return <Rattata />;
            case 'caterpie': return <Caterpie />;
            case 'onix': return <Onix />;
            case 'starmie': return <Starmie />;
            case 'giovanni': return <Giovanni />;
            
            // Generic Fallback
            default: return <Pikachu />;
        }
    };

    return (
        <div className={`relative ${className}`}>
             <div className={`${sizeClasses[size]} bg-white border-black rounded-lg flex items-center justify-center poke-shadow overflow-hidden`}>
                {renderContent(avatar)}
            </div>
        </div>
    );
};

export default PlayerAvatar;
