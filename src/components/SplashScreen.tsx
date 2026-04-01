import { useState, useEffect } from "react";
import logo from "@/assets/logo.webp";

interface SplashScreenProps {
  onComplete: () => void;
  minDuration?: number;
}

const SplashScreen = ({ onComplete, minDuration = 2000 }: SplashScreenProps) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animation de progression
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, minDuration / 50);

    // Timer pour le fade out
    const fadeTimer = setTimeout(() => setFadeOut(true), minDuration - 500);
    const completeTimer = setTimeout(onComplete, minDuration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, minDuration]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A2E] via-[#1A1A2E] to-[#2A2A3E] transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Effet de particules en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Logo avec animations */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-ping" />
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg animate-pulse" />
        <img
          src={logo}
          alt="DJOK PRESTIGE"
          className="relative w-40 md:w-56 animate-zoom-in rounded-3xl border-2 border-primary/40 shadow-2xl shadow-primary/30 p-4 bg-gradient-to-br from-black/50 to-black/30 backdrop-blur-sm"
        />
      </div>

      {/* Nom de l'entreprise avec animation */}
      <div className="text-center mb-6 animate-fade-up">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
          DJOK PRESTIGE
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1 tracking-wider">
          VTC • FORMATIONS • ENTREPRENEURIAT
        </p>
      </div>

      {/* Barre de progression */}
      <div className="w-48 md:w-64 mt-4">
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-center text-muted-foreground mt-2">
          Chargement {progress}%
        </p>
      </div>

      {/* Spinner alternatif (optionnel) */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
                animationDuration: "0.8s",
              }}
            />
          ))}
        </div>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-[10px] text-muted-foreground/60 tracking-wider">
          Excellence et Prestige
        </p>
      </div>

      <style>{`
        @keyframes zoom-in {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fade-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-zoom-in {
          animation: zoom-in 0.6s ease-out;
        }
        
        .animate-fade-up {
          animation: fade-up 0.6s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;