import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { RadioStation, defaultRadioStations } from '../data/radioStations';

const CUSTOM_STATIONS_STORAGE_KEY = 'alta_performance_custom_radio_stations';
const FAVORITES_STORAGE_KEY = 'alta_performance_favorite_radio_stations';

interface RadioContextType {
  currentStation: RadioStation;
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  isMuted: boolean;
  isModalOpen: boolean;
  isMinimized: boolean;
  stations: RadioStation[];
  favoriteIds: string[];
  audioError: string | null;
  playStation: (station: RadioStation) => void;
  togglePlay: () => void;
  setVolume: (val: number) => void;
  toggleMute: () => void;
  setIsModalOpen: (open: boolean) => void;
  setIsMinimized: (min: boolean) => void;
  addCustomStation: (station: Omit<RadioStation, 'id' | 'isCustom'>) => void;
  deleteCustomStation: (id: string) => void;
  toggleFavorite: (id: string) => void;
  nextStation: () => void;
  prevStation: () => void;
}

const RadioContext = createContext<RadioContextType | undefined>(undefined);

export const RadioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customStations, setCustomStations] = useState<RadioStation[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_STATIONS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['lofi-1'];
    } catch (e) {
      return ['lofi-1'];
    }
  });

  const allStations = [...defaultRadioStations, ...customStations];

  const [currentStation, setCurrentStation] = useState<RadioStation>(defaultRadioStations[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [volume, setVolumeState] = useState<number>(0.7);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(true);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio Element
  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'none';
    audioRef.current = audio;

    const handleCanPlay = () => {
      setIsLoading(false);
      setAudioError(null);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setAudioError('Não foi possível carregar a transmissão desta rádio. Tente outra estação ou link.');
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Save custom stations
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_STATIONS_STORAGE_KEY, JSON.stringify(customStations));
    } catch (e) {
      console.error('Erro ao salvar estações personalizadas', e);
    }
  }, [customStations]);

  // Save favorites
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch (e) {
      console.error('Erro ao salvar favoritas', e);
    }
  }, [favoriteIds]);

  // Sync volume with audio object
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const playStation = (station: RadioStation) => {
    setAudioError(null);
    setCurrentStation(station);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = station.streamUrl;
      audioRef.current.load();
      setIsLoading(true);
      
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch((err) => {
            console.warn('Playback error or blocked:', err);
            setIsPlaying(false);
            setIsLoading(false);
            setAudioError('Erro ao iniciar reprodução. Verifique a URL do stream.');
          });
      }
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsLoading(false);
    } else {
      if (!audioRef.current.src || audioRef.current.src === '' || audioRef.current.src !== currentStation.streamUrl) {
        playStation(currentStation);
      } else {
        setAudioError(null);
        setIsLoading(true);
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch(() => {
            setIsPlaying(false);
            setIsLoading(false);
            setAudioError('Não foi possível conectar a esta rádio.');
          });
      }
    }
  };

  const setVolume = (val: number) => {
    setVolumeState(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const addCustomStation = (data: Omit<RadioStation, 'id' | 'isCustom'>) => {
    const newStation: RadioStation = {
      ...data,
      id: `custom-${Date.now()}`,
      isCustom: true,
      iconName: data.iconName || 'Music'
    };
    setCustomStations(prev => [newStation, ...prev]);
    playStation(newStation);
  };

  const deleteCustomStation = (id: string) => {
    setCustomStations(prev => prev.filter(s => s.id !== id));
    if (currentStation.id === id) {
      const remaining = allStations.filter(s => s.id !== id);
      if (remaining.length > 0) {
        playStation(remaining[0]);
      } else {
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const nextStation = () => {
    const currentIndex = allStations.findIndex(s => s.id === currentStation.id);
    const nextIndex = (currentIndex + 1) % allStations.length;
    playStation(allStations[nextIndex]);
  };

  const prevStation = () => {
    const currentIndex = allStations.findIndex(s => s.id === currentStation.id);
    const prevIndex = (currentIndex - 1 + allStations.length) % allStations.length;
    playStation(allStations[prevIndex]);
  };

  return (
    <RadioContext.Provider
      value={{
        currentStation,
        isPlaying,
        isLoading,
        volume,
        isMuted,
        isModalOpen,
        isMinimized,
        stations: allStations,
        favoriteIds,
        audioError,
        playStation,
        togglePlay,
        setVolume,
        toggleMute,
        setIsModalOpen,
        setIsMinimized,
        addCustomStation,
        deleteCustomStation,
        toggleFavorite,
        nextStation,
        prevStation
      }}
    >
      {children}
    </RadioContext.Provider>
  );
};

export const useRadio = () => {
  const context = useContext(RadioContext);
  if (!context) {
    throw new Error('useRadio deve ser usado dentro de um RadioProvider');
  }
  return context;
};
