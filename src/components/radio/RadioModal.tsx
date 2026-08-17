import React, { useState } from 'react';
import { useRadio } from '../../context/RadioContext';
import { RadioStation } from '../../data/radioStations';
import {
  X,
  Play,
  Pause,
  Plus,
  Trash2,
  Heart,
  Radio,
  Music,
  Headphones,
  CloudRain,
  Coffee,
  Sparkles,
  Volume2,
  VolumeX,
  Link,
  CheckCircle2,
  Info
} from 'lucide-react';

export const RadioModal: React.FC = () => {
  const {
    currentStation,
    isPlaying,
    isLoading,
    isModalOpen,
    setIsModalOpen,
    stations,
    favoriteIds,
    playStation,
    togglePlay,
    addCustomStation,
    deleteCustomStation,
    toggleFavorite,
    volume,
    setVolume,
    isMuted,
    toggleMute
  } = useRadio();

  const [selectedGenre, setSelectedGenre] = useState<string>('Todas');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Form states for adding custom station/song
  const [name, setName] = useState('');
  const [genre, setGenre] = useState('Personalizada');
  const [description, setDescription] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [formError, setFormError] = useState('');

  if (!isModalOpen) return null;

  const genres = ['Todas', 'Favoritas', 'Minhas Músicas', 'Lo-Fi', 'Clássica', 'Sons da Natureza', 'Jazz', 'Piano', 'Ruído Branco'];

  const filteredStations = stations.filter(s => {
    if (selectedGenre === 'Todas') return true;
    if (selectedGenre === 'Favoritas') return favoriteIds.includes(s.id);
    if (selectedGenre === 'Minhas Músicas') return s.isCustom;
    return s.genre === selectedGenre;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Por favor, informe um nome para a rádio ou música.');
      return;
    }
    if (!streamUrl.trim() || (!streamUrl.startsWith('http://') && !streamUrl.startsWith('https://'))) {
      setFormError('Informe uma URL de stream válida iniciando com http:// ou https:// (ex: .mp3, stream de rádio online).');
      return;
    }

    addCustomStation({
      name: name.trim(),
      genre: genre.trim() || 'Personalizada',
      description: description.trim() || 'Estação personalizada adicionada pelo usuário.',
      streamUrl: streamUrl.trim(),
      iconName: 'Music'
    });

    setName('');
    setDescription('');
    setStreamUrl('');
    setFormError('');
    setShowAddForm(false);
    setSelectedGenre('Minhas Músicas');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-amber-500/30 text-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between gap-3 bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Rádio & Músicas de Foco
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  Ao Vivo
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Escolha estações de estudo ou adicione suas próprias músicas/streams.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(false)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-2xl transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Currently Playing Highlight Banner */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-slate-800 shrink-0 border border-slate-700">
              {currentStation.coverImage ? (
                <img src={currentStation.coverImage} alt={currentStation.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-amber-600 text-white font-bold">
                  <Music className="w-6 h-6" />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-950 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {currentStation.genre}
                </span>
                {isPlaying && (
                  <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Tocando Agora
                  </span>
                )}
              </div>
              <h4 className="text-sm font-bold text-white truncate mt-0.5">
                {currentStation.name}
              </h4>
              <p className="text-xs text-slate-400 truncate">
                {currentStation.description}
              </p>
            </div>
          </div>

          {/* Quick Play & Volume */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={togglePlay}
              className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950" />}
              {isPlaying ? 'Pausar' : 'Tocar Agora'}
            </button>

            <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 p-2 rounded-2xl border border-slate-700">
              <button onClick={toggleMute} className="text-slate-400 hover:text-white cursor-pointer">
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-20 accent-amber-500 bg-slate-700 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Genre Tabs & Add Button */}
        <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900/60">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedGenre === g
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            {showAddForm ? 'Fechar Formulário' : 'Adicionar Músicas / Estação'}
          </button>
        </div>

        {/* Add Custom Station Form */}
        {showAddForm && (
          <form onSubmit={handleAddSubmit} className="p-4 bg-slate-950 border-b border-amber-500/30 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Plus className="w-4 h-4" /> Adicionar Estação ou Link de Áudio
              </h4>
              <span className="text-[11px] text-slate-400">Aceita streams MP3, AAC ou rádios online via URL</span>
            </div>

            {formError && (
              <div className="p-2.5 bg-red-950/80 border border-red-500/40 rounded-xl text-xs text-red-200">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Nome da Rádio / Música *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Minha Trilha Instrumental, MPB Foco..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Gênero / Categoria
                </label>
                <input
                  type="text"
                  placeholder="Ex: Lo-Fi, Instrumental, Acústico, Rock Foco"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                URL do Stream de Áudio (MP3 / Stream Web) *
              </label>
              <div className="relative">
                <Link className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="url"
                  placeholder="https://exemplo.com/minha-musica.mp3 ou URL de rádio"
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Descrição (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: Músicas de violão selecionadas para leitura"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md cursor-pointer"
              >
                Salvar e Tocar
              </button>
            </div>
          </form>
        )}

        {/* Stations Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredStations.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-3">
              <Radio className="w-12 h-12 mx-auto text-slate-600" />
              <p className="text-sm font-semibold">Nenhuma estação ou música encontrada nesta categoria.</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 cursor-pointer"
              >
                Adicionar Sua Primeira Música / Estação
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredStations.map(station => {
                const isSelected = currentStation.id === station.id;
                const isStationPlaying = isSelected && isPlaying;
                const isFav = favoriteIds.includes(station.id);

                return (
                  <div
                    key={station.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? 'bg-gradient-to-br from-amber-950/60 to-slate-900 border-amber-500 shadow-md ring-1 ring-amber-500/50'
                        : 'bg-slate-800/60 hover:bg-slate-800 border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative w-12 h-12 rounded-xl bg-slate-900 shrink-0 overflow-hidden border border-slate-700">
                        {station.coverImage ? (
                          <img src={station.coverImage} alt={station.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-amber-600 text-white font-bold">
                            <Music className="w-6 h-6" />
                          </div>
                        )}
                        {isStationPlaying && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <div className="flex items-end gap-0.5 h-4">
                              <span className="w-0.5 h-full bg-amber-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-0.5 h-full bg-amber-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-0.5 h-full bg-amber-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold uppercase text-amber-400 bg-amber-950/90 px-2 py-0.5 rounded-full border border-amber-500/30 truncate">
                            {station.genre}
                          </span>
                          <button
                            onClick={() => toggleFavorite(station.id)}
                            className={`p-1 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer ${
                              isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-500'
                            }`}
                            title={isFav ? 'Remover dos favoritos' : 'Favoritar estação'}
                          >
                            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                          </button>
                        </div>

                        <h5 className="text-xs sm:text-sm font-bold text-white truncate mt-1">
                          {station.name}
                        </h5>
                        <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5 leading-tight">
                          {station.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => playStation(station)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                          isStationPlaying
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'bg-slate-700 hover:bg-slate-600 text-white'
                        }`}
                      >
                        {isStationPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-slate-950" /> Tocando
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> OUVIR
                          </>
                        )}
                      </button>

                      {station.isCustom && (
                        <button
                          onClick={() => deleteCustomStation(station.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Excluir música/estação personalizada"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 text-center flex items-center justify-center gap-2">
          <Info className="w-3.5 h-3.5 text-amber-500" />
          O som continuará tocando enquanto você navega pelos Cadernos de Estudo, Hábitos e Revisão.
        </div>
      </div>
    </div>
  );
};
