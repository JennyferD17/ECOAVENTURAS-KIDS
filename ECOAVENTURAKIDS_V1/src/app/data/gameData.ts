export interface WasteItem {
  id: string;
  name: string;
  type: 'recyclable' | 'organic' | 'non-recyclable';
  imageQuery: string;
  imageUrl?: string;
}

export interface BinType {
  id: string;
  color: string;
  bgColor: string;
  borderColor: string;
  type: 'recyclable' | 'organic' | 'non-recyclable';
  label: string;
  description: string;
  examples: string[];
}

// Resolución 2184 de 2019 - Código de colores legal en Colombia
export const BINS: BinType[] = [
  {
    id: 'white',
    color: 'Blanco',
    bgColor: 'bg-white',
    borderColor: 'border-gray-300',
    type: 'recyclable',
    label: 'BLANCO',
    description: 'Residuos Aprovechables',
    examples: ['Plástico', 'Cartón', 'Papel', 'Vidrio'],
  },
  {
    id: 'green',
    color: 'Verde',
    bgColor: 'bg-green-500',
    borderColor: 'border-green-600',
    type: 'organic',
    label: 'VERDE',
    description: 'Residuos Orgánicos',
    examples: ['Cáscaras', 'Restos de comida', 'Frutas'],
  },
  {
    id: 'black',
    color: 'Negro',
    bgColor: 'bg-gray-800',
    borderColor: 'border-gray-900',
    type: 'non-recyclable',
    label: 'NEGRO',
    description: 'Residuos No Aprovechables',
    examples: ['Papel higiénico', 'Servilletas sucias'],
  },
];

// Datos de residuos para el juego
export const WASTE_ITEMS: WasteItem[] = [
  // Aprovechables (Blanco)
  {
    id: 'plastic-bottle',
    name: 'Botella de plástico',
    type: 'recyclable',
    imageQuery: 'plastic bottle recycling',
    imageUrl: 'https://images.unsplash.com/photo-1558640476-437a2b9438a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwYm90dGxlJTIwcmVjeWNsaW5nfGVufDF8fHx8MTc3MjU4NzE1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'cardboard-box',
    name: 'Caja de cartón',
    type: 'recyclable',
    imageQuery: 'cardboard box',
    imageUrl: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkYm9hcmQlMjBib3h8ZW58MXx8fHwxNzcyNTg3MTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'paper',
    name: 'Papel',
    type: 'recyclable',
    imageQuery: 'paper sheets',
    imageUrl: 'https://images.unsplash.com/photo-1556888334-c15510fac1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMHNoZWV0cyUyMHdoaXRlfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'glass-bottle',
    name: 'Botella de vidrio',
    type: 'recyclable',
    imageQuery: 'glass bottle',
    imageUrl: 'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGJvdHRsZSUyMGNsZWFyfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'aluminum-can',
    name: 'Lata de aluminio',
    type: 'recyclable',
    imageQuery: 'aluminum can soda',
    imageUrl: 'https://images.unsplash.com/photo-1665429333866-95c65952c7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGNhbiUyMHNvZGF8ZW58MXx8fHwxNzcyNTg3MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  // Orgánicos (Verde)
  {
    id: 'banana-peel',
    name: 'Cáscara de banana',
    type: 'organic',
    imageQuery: 'banana peel',
    imageUrl: 'https://images.unsplash.com/photo-1579523360589-120f265e0988?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5hbmElMjBwZWVsfGVufDF8fHx8MTc3MjU4NzE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'apple-core',
    name: 'Corazón de manzana',
    type: 'organic',
    imageQuery: 'apple core',
    imageUrl: 'https://images.unsplash.com/photo-1579247289081-dc2a9832539c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsZSUyMGNvcmV8ZW58MXx8fHwxNzcyNTg3MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'food-scraps',
    name: 'Restos de comida',
    type: 'organic',
    imageQuery: 'food scraps vegetables',
    imageUrl: 'https://images.unsplash.com/photo-1585285072892-a52481577926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwc2NyYXBzJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzI1ODcxNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'orange-peel',
    name: 'Cáscara de naranja',
    type: 'organic',
    imageQuery: 'orange peel',
    imageUrl: 'https://images.unsplash.com/photo-1549492824-12c7cd53e0ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBwZWVsfGVufDF8fHx8MTc3MjU4NzE1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  // No aprovechables (Negro)
  {
    id: 'tissue',
    name: 'Papel higiénico',
    type: 'non-recyclable',
    imageQuery: 'toilet paper roll',
    imageUrl: 'https://images.unsplash.com/photo-1588318072736-5d5a82354cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2lsZXQlMjBwYXBlciUyMHJvbGx8ZW58MXx8fHwxNzcyNTg3MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'dirty-napkin',
    name: 'Servilleta sucia',
    type: 'non-recyclable',
    imageQuery: 'paper napkin',
    imageUrl: 'https://images.unsplash.com/photo-1513710281312-7a43f9cdbfcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMG5hcGtpbnxlbnwxfHx8fDE3NzI1ODcxNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export const AVATARS = [
  {
    id: 'lion',
    name: 'León',
    emoji: '🦁',
    description: 'Valiente y fuerte',
  },
  {
    id: 'turtle',
    name: 'Tortuga',
    emoji: '🐢',
    description: 'Sabia y paciente',
  },
  {
    id: 'hummingbird',
    name: 'Colibrí',
    emoji: '🐦',
    description: 'Rápido y ágil',
  },
];

export const BADGES = [
  { id: 'first-steps', name: 'Primeros Pasos', icon: '⭐' },
  { id: 'recycling-hero', name: 'Héroe del Reciclaje', icon: '🏆' },
  { id: 'eco-guardian', name: 'Guardián Eco', icon: '🌟' },
  { id: 'perfect-score', name: 'Puntaje Perfecto', icon: '💫' },
  { id: 'level-master', name: 'Maestro de Nivel', icon: '🎖️' },
];

// Audio feedback messages
export const AUDIO_MESSAGES = {
  correct: [
    '¡Excelente, Guardián!',
    '¡Muy bien!',
    '¡Perfecto!',
    '¡Lo hiciste increíble!',
  ],
  incorrect: [
    '¡Casi! Inténtalo de nuevo',
    'Piensa un poco más',
    'Recuerda los colores',
  ],
  encouragement: [
    '¡Sigue así!',
    '¡Estás haciendo un gran trabajo!',
    '¡Eres un verdadero guardián!',
  ],
};