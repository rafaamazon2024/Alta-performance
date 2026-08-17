export interface RadioStation {
  id: string;
  name: string;
  genre: string;
  description: string;
  streamUrl: string;
  iconName: string;
  coverImage?: string;
  isCustom?: boolean;
}

export const defaultRadioStations: RadioStation[] = [
  {
    id: 'lofi-1',
    name: 'Lofi Study & Focus Beats',
    genre: 'Lo-Fi',
    description: 'Batidas relaxantes e ritmos suaves para manter o foco e estudo prolongado.',
    streamUrl: 'https://stream.zeno.fm/f3wvbbqmdg8uv',
    iconName: 'Headphones',
    coverImage: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'classical-1',
    name: 'Sinfonia & Foco Clássico',
    genre: 'Clássica',
    description: 'Grandes obras eruditas (Mozart, Bach, Chopin) recomendadas para concentração.',
    streamUrl: 'https://stream.zeno.fm/0r0xa792kwzuv',
    iconName: 'Music',
    coverImage: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'rain-ambient-1',
    name: 'Chuva & Sons da Natureza',
    genre: 'Sons da Natureza',
    description: 'Som contínuo de chuva suave, tempestade e floresta para isolamento acústico.',
    streamUrl: 'https://stream.zeno.fm/549s928y3ceuv',
    iconName: 'CloudRain',
    coverImage: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'jazz-cafe-1',
    name: 'Café Jazz Instrumenta',
    genre: 'Jazz',
    description: 'Jazz suave e piano instrumental trazendo atmosfera de cafeteria e estudo.',
    streamUrl: 'https://stream.zeno.fm/2w3x8y8y3ceuv',
    iconName: 'Coffee',
    coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'piano-meditation-1',
    name: 'Piano Solo & Reflexão',
    genre: 'Piano',
    description: 'Peças serenas no piano para leituras profundas e memorização.',
    streamUrl: 'https://stream.zeno.fm/6y2x8y8y3ceuv',
    iconName: 'Sparkles',
    coverImage: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'white-noise-1',
    name: 'Ruído Branco & Frequência 432Hz',
    genre: 'Ruído Branco',
    description: 'Frequência constante para neutralizar distrações do ambiente externo.',
    streamUrl: 'https://stream.zeno.fm/4y2x8y8y3ceuv',
    iconName: 'Radio',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&auto=format&fit=crop&q=80'
  }
];
