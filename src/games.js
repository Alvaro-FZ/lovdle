import Lovdle from './Lovdle';
import CatChess from './CatChess';
import AdventCalendar from './AdventCalendar';

export const GAMES = [
  {
    id: 'lovdle',
    title: 'LOVDLE',
    tagline: 'Adivina la palabra',
    description: 'Adivina la palabra secreta para desbloquear una foto y un recuerdo nuestro.',
    emoji: '💘',
    gradient: 'linear-gradient(135deg, #fda4af 0%, #fb7185 100%)',
    component: Lovdle,
  },
  {
    id: 'catchess',
    title: 'MICHIDREZ',
    tagline: 'EL NOMBRE LO DICE TODO',
    description: 'Ajedrez para jugar con tus caracolis favoritos o contra la IA.',
    emoji: '🐱',
    gradient: 'linear-gradient(135deg, #8ad0f5 0%, #3f9fd4 100%)',
    component: CatChess,
  },
  {
    id: 'advent',
    title: 'CALENDARIO',
    tagline: '24 sorpresas de diciembre',
    description: 'Un calendario de adviento con una sorpresa cada día. Si te saltas uno, podrás abrirlo después.',
    emoji: '🎄',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    component: AdventCalendar,
  },
];