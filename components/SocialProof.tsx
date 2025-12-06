import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 mb-2">O SEU CORPO AGRADECE</h2>
          <p className="text-gray-600">Veja quem já está tendo resultados incríveis</p>
        </div>
        
        {/* Container otimizado para Vídeo Vertical (9:16) estilo TikTok/Reels */}
        <div className="relative mx-auto w-full max-w-[340px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl bg-black border-8 border-gray-900 group">
           <video 
             ref={videoRef}
             className="w-full h-full object-cover"
             poster="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
             onClick={togglePlay}
             onEnded={handleVideoEnded}
             playsInline
             webkit-playsinline="true"
             preload="metadata"
           >
             <source src="https://zannivafit.shop/wp-content/uploads/2025/12/download_20251204_225558_0000.mp4" type="video/mp4" />
             Seu navegador não suporta a tag de vídeo.
           </video>

           {/* Botão de Play Personalizado */}
           {!isPlaying && (
             <div 
               className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 cursor-pointer backdrop-blur-sm transition-all hover:bg-black/30"
               onClick={togglePlay}
             >
               <div className="bg-brand-orange text-white p-6 rounded-full shadow-[0_0_30px_rgba(255,87,34,0.6)] transform transition-transform hover:scale-110 animate-pulse">
                  <Play size={48} fill="currentColor" className="ml-1" />
               </div>
               <div className="mt-6 text-white text-center">
                 <p className="font-bold text-xl drop-shadow-md uppercase tracking-wider">Assista Agora</p>
                 <p className="text-sm opacity-90 drop-shadow-md mt-1">Descubra o segredo</p>
               </div>
             </div>
           )}

           {/* Controles simples quando estiver tocando */}
           {isPlaying && (
             <div className="absolute bottom-4 right-4 z-10">
               <button 
                 onClick={toggleMute}
                 className="bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
               >
                 {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
               </button>
             </div>
           )}
        </div>

        <div className="text-center mt-8">
           <p className="text-sm text-gray-500 italic max-w-md mx-auto">
             * Resultados podem variar de pessoa para pessoa. O vídeo acima mostra a experiência real de um usuário.
           </p>
        </div>
      </div>
    </section>
  );
};