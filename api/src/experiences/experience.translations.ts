import { SupportedLocale } from '../i18n/locale';
import { Experience } from './experience.model';

type LocalizedExperienceContent = Pick<
  Experience,
  'eyebrow' | 'title' | 'description' | 'area' | 'nextSlot' | 'openUntil' | 'tags'
>;

const SPANISH_CONTENT: Record<string, LocalizedExperienceContent> = {
  'celebration-lakeside-loop': {
    eyebrow: 'Ideal para la hora dorada',
    title: 'Circuito del Lago de Celebration',
    description: 'Un paseo tranquilo y sombreado entre senderos junto al lago, pequeños parques y cafés locales.',
    area: 'Celebration',
    nextSlot: 'En cualquier momento',
    openUntil: '22:00',
    tags: ['Al aire libre', 'Accesible', 'Atardecer'],
  },
  'winter-park-waterways': {
    eyebrow: 'Un clásico local',
    title: 'Canales de Winter Park',
    description: 'Navega entre cipreses, casas escondidas y tranquilos canales conectados.',
    area: 'Winter Park',
    nextSlot: '11:30',
    openUntil: '16:00',
    tags: ['Paseo en barco', 'Paisajes', 'Familias'],
  },
  'milk-district-flavor-trail': {
    eyebrow: 'El sabor de Orlando',
    title: 'Ruta de Sabores de Milk District',
    description: 'Una ruta gastronómica autoguiada por cocinas independientes y favoritos del vecindario.',
    area: 'Milk District',
    nextSlot: '12:15',
    openUntil: '21:30',
    tags: ['Comida local', 'Autoguiado', 'Interiores'],
  },
  'morse-art-and-mornings': {
    eyebrow: 'Cultura con calma',
    title: 'Arte y Mañanas en el Morse',
    description: 'Una visita enfocada a la galería acompañada de una pausa para café en Park Avenue.',
    area: 'Winter Park',
    nextSlot: '10:00',
    openUntil: '16:00',
    tags: ['Arte', 'Ideal con lluvia', 'Poca caminata'],
  },
  'wekiva-springs-paddle': {
    eyebrow: 'Vale la pena madrugar',
    title: 'Remada por Wekiva Springs',
    description: 'Agua cristalina, fauna nativa y dos horas remando por la Florida protegida.',
    area: 'Wekiva',
    nextSlot: '9:15',
    openUntil: '18:00',
    tags: ['Remo', 'Fauna silvestre', 'Activo'],
  },
  'thornton-park-twilight': {
    eyebrow: 'Selección nocturna',
    title: 'Atardecer en Thornton Park',
    description: 'Tiendas con diseño, vistas al lago y una cena relajada después del atardecer.',
    area: 'Centro de Orlando',
    nextSlot: '18:30',
    openUntil: '23:00',
    tags: ['Noche', 'Gastronomía', 'Caminable'],
  },
};

const BRAZILIAN_PORTUGUESE_CONTENT: Record<string, LocalizedExperienceContent> = {
  'celebration-lakeside-loop': {
    eyebrow: 'Favorito na hora dourada',
    title: 'Circuito à Beira do Lago de Celebration',
    description: 'Uma caminhada tranquila e sombreada por caminhos à beira do lago, pequenos parques e cafés locais.',
    area: 'Celebration',
    nextSlot: 'A qualquer momento',
    openUntil: '22:00',
    tags: ['Ao ar livre', 'Acessível', 'Pôr do sol'],
  },
  'winter-park-waterways': {
    eyebrow: 'Um clássico local',
    title: 'Canais de Winter Park',
    description: 'Navegue entre ciprestes, casas escondidas e canais tranquilos que se conectam.',
    area: 'Winter Park',
    nextSlot: '11:30',
    openUntil: '16:00',
    tags: ['Passeio de barco', 'Paisagens', 'Famílias'],
  },
  'milk-district-flavor-trail': {
    eyebrow: 'O sabor de Orlando',
    title: 'Rota de Sabores de Milk District',
    description: 'Uma rota gastronômica autoguiada por cozinhas independentes e favoritos do bairro.',
    area: 'Milk District',
    nextSlot: '12:15',
    openUntil: '21:30',
    tags: ['Comida local', 'Autoguiado', 'Ambiente interno'],
  },
  'morse-art-and-mornings': {
    eyebrow: 'Cultura sem pressa',
    title: 'Arte e Manhãs no Morse',
    description: 'Uma visita focada à galeria acompanhada de uma pausa tranquila para café na Park Avenue.',
    area: 'Winter Park',
    nextSlot: '10:00',
    openUntil: '16:00',
    tags: ['Arte', 'Ideal para chuva', 'Pouca caminhada'],
  },
  'wekiva-springs-paddle': {
    eyebrow: 'Vale acordar cedo',
    title: 'Remada por Wekiva Springs',
    description: 'Água cristalina, vida selvagem nativa e duas horas remando pela Flórida preservada.',
    area: 'Wekiva',
    nextSlot: '9:15',
    openUntil: '18:00',
    tags: ['Remada', 'Vida selvagem', 'Ativo'],
  },
  'thornton-park-twilight': {
    eyebrow: 'Seleção para a noite',
    title: 'Anoitecer em Thornton Park',
    description: 'Lojas com design marcante, vista para o lago e um jantar tranquilo depois do pôr do sol.',
    area: 'Centro de Orlando',
    nextSlot: '18:30',
    openUntil: '23:00',
    tags: ['Noite', 'Gastronomia', 'Caminhável'],
  },
};

const CONTENT_BY_LOCALE: Partial<
  Record<SupportedLocale, Record<string, LocalizedExperienceContent>>
> = {
  es: SPANISH_CONTENT,
  'pt-BR': BRAZILIAN_PORTUGUESE_CONTENT,
};

export function localizeExperience(experience: Experience, locale: SupportedLocale): Experience {
  const content = CONTENT_BY_LOCALE[locale]?.[experience.id];
  return content ? { ...experience, ...content } : experience;
}
