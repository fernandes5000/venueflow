import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const sourcePath = resolve('src/locale/messages.en-US.xlf');

const localeTargets = {
  es: {
    catalogLocale: 'es',
    path: resolve('src/locale/messages.es.xlf'),
  },
  'pt-BR': {
    // Angular's canonical `pt` locale data is Brazilian Portuguese.
    catalogLocale: 'pt',
    path: resolve('src/locale/messages.pt-BR.xlf'),
  },
};

// Translation pairs are ordered as Spanish and Brazilian Portuguese.
// Keeping both targets beside the stable message ID makes review drift obvious.
const translations = {
  skipToContent: ['Saltar al contenido', 'Pular para o conteúdo'],
  brandHomeAriaLabel: ['Inicio de VenueFlow', 'Página inicial do VenueFlow'],
  toggleNavigationAriaLabel: ['Alternar navegación', 'Alternar navegação'],
  primaryNavigationAriaLabel: ['Navegación principal', 'Navegação principal'],
  navDiscover: ['Descubrir', 'Descobrir'],
  navHowItWorks: ['Cómo funciona', 'Como funciona'],
  navBuildMyDay: ['Armar mi día {0}↗{1}', 'Montar meu dia {0}↗{1}'],
  footerTagline: ['Menos pestañas. Más momentos presentes.', 'Menos abas. Mais presença.'],
  footerLocation: ['Florida Central, trazada con atención.', 'Flórida Central, mapeada com cuidado.'],
  footerStack: ['Proyecto de portafolio · Angular SSR + NestJS', 'Projeto de portfólio · Angular SSR + NestJS'],
  metaTitle: ['VenueFlow — Aprovecha Orlando al máximo', 'VenueFlow — Aproveite Orlando ao máximo'],
  metaDescription: [
    'Un planificador rápido y cuidadoso para experiencias inolvidables en Florida Central.',
    'Um planejador rápido e cuidadoso para experiências inesquecíveis na Flórida Central.',
  ],
  experienceCelebrationEyebrow: ['Favorito de la hora dorada', 'Favorito da hora dourada'],
  experienceCelebrationTitle: ['Circuito junto al lago de Celebration', 'Circuito à beira do lago de Celebration'],
  experienceCelebrationDescription: [
    'Un paseo tranquilo y sombreado por senderos junto al lago, pequeños parques y cafés locales.',
    'Uma caminhada tranquila e sombreada por trilhas à beira do lago, pequenos parques e cafés locais.',
  ],
  experienceCelebrationArea: ['Celebration', 'Celebration'],
  experienceCelebrationNextSlot: ['En cualquier momento', 'A qualquer hora'],
  experienceCelebrationOpenUntil: ['10:00 p. m.', '22:00'],
  tagOutdoors: ['Al aire libre', 'Ao ar livre'],
  tagAccessible: ['Accesible', 'Acessível'],
  tagSunset: ['Atardecer', 'Pôr do sol'],
  experienceWinterParkEyebrow: ['Un clásico local', 'Clássico local'],
  experienceWinterParkTitle: ['Canales de Winter Park', 'Canais de Winter Park'],
  experienceWinterParkDescription: [
    'Navega entre cipreses, casas escondidas y tranquilos canales conectados.',
    'Navegue entre ciprestes, casas escondidas e tranquilos canais interligados.',
  ],
  experienceWinterParkArea: ['Winter Park', 'Winter Park'],
  experienceWinterParkNextSlot: ['11:30 a. m.', '11:30'],
  experienceWinterParkOpenUntil: ['4:00 p. m.', '16:00'],
  tagBoatTour: ['Paseo en barco', 'Passeio de barco'],
  tagScenic: ['Paisajístico', 'Cenográfico'],
  tagFamilies: ['Familias', 'Famílias'],
  experienceMilkDistrictEyebrow: ['Con sabor a Orlando', 'Com sabor de Orlando'],
  experienceMilkDistrictTitle: ['Ruta de sabores de Milk District', 'Rota de sabores de Milk District'],
  experienceMilkDistrictDescription: [
    'Una ruta gastronómica autoguiada por cocinas independientes y clásicos del vecindario.',
    'Uma rota gastronômica autoguiada por cozinhas independentes e clássicos do bairro.',
  ],
  experienceMilkDistrictArea: ['Milk District', 'Milk District'],
  experienceMilkDistrictNextSlot: ['12:15 p. m.', '12:15'],
  experienceMilkDistrictOpenUntil: ['9:30 p. m.', '21:30'],
  tagLocalFood: ['Comida local', 'Comida local'],
  tagSelfGuided: ['Autoguiado', 'Autoguiado'],
  tagIndoors: ['En interiores', 'Em ambiente fechado'],
  experienceMorseEyebrow: ['Una elección cultural tranquila', 'Escolha cultural tranquila'],
  experienceMorseTitle: ['Arte y mañanas en el Morse', 'Arte e manhãs no Morse'],
  experienceMorseDescription: [
    'Una visita enfocada a la galería acompañada de un café relajado en Park Avenue.',
    'Uma visita focada à galeria acompanhada de um café tranquilo na Park Avenue.',
  ],
  experienceMorseNextSlot: ['10:00 a. m.', '10:00'],
  tagArt: ['Arte', 'Arte'],
  tagRainReady: ['Ideal con lluvia', 'Ideal para chuva'],
  tagLowWalking: ['Poca caminata', 'Pouca caminhada'],
  experienceWekivaEyebrow: ['Vale la pena madrugar', 'Vale começar cedo'],
  experienceWekivaTitle: ['Remada en Wekiva Springs', 'Remada em Wekiva Springs'],
  experienceWekivaDescription: [
    'Agua cristalina, fauna nativa y dos horas remando por la Florida protegida.',
    'Água cristalina, vida selvagem nativa e duas horas remando pela Flórida preservada.',
  ],
  experienceWekivaArea: ['Wekiva', 'Wekiva'],
  experienceWekivaNextSlot: ['9:15 a. m.', '09:15'],
  experienceWekivaOpenUntil: ['6:00 p. m.', '18:00'],
  tagPaddling: ['Remo', 'Remada'],
  tagWildlife: ['Vida silvestre', 'Vida selvagem'],
  tagActive: ['Activo', 'Ativo'],
  experienceThorntonEyebrow: ['Selección nocturna', 'Seleção noturna'],
  experienceThorntonTitle: ['Atardecer en Thornton Park', 'Anoitecer em Thornton Park'],
  experienceThorntonDescription: [
    'Tiendas con diseño, vistas al lago y una parada sencilla para cenar después del atardecer.',
    'Lojas cheias de design, vista para o lago e uma parada tranquila para jantar após o pôr do sol.',
  ],
  experienceThorntonArea: ['Centro', 'Centro'],
  experienceThorntonNextSlot: ['6:30 p. m.', '18:30'],
  experienceThorntonOpenUntil: ['11:00 p. m.', '23:00'],
  tagEvening: ['Noche', 'Noite'],
  tagDining: ['Gastronomía', 'Gastronomia'],
  tagWalkable: ['Caminable', 'Bom para caminhar'],
  heroEyebrow: ['{0}{1} Orlando, más allá de lo evidente', '{0}{1} Orlando, além do óbvio'],
  heroHeadline: [
    'Haz espacio para{0}{1}lo que vale la pena.{2}',
    'Abra espaço para{0}{1}a melhor parte.{2}',
  ],
  heroLede: [
    'Una forma clara y flexible de convertir una larga lista de posibilidades en un gran día.',
    'Uma forma clara e flexível de transformar uma longa lista de possibilidades em um dia incrível.',
  ],
  heroExploreNearby: ['Explorar cerca {0}↓{1}', 'Explorar por perto {0}↓{1}'],
  heroSeeHowItWorks: ['Ver cómo funciona {0}↗{1}', 'Ver como funciona {0}↗{1}'],
  serviceHighlightsAriaLabel: ['Aspectos destacados del servicio', 'Destaques do serviço'],
  averageRatingLabel: ['calificación promedio', 'avaliação média'],
  localPicksLabel: ['selecciones locales', 'seleções locais'],
  sponsoredSpotsLabel: ['lugares patrocinados', 'locais patrocinados'],
  sampleDayAriaLabel: ['Un día de ejemplo en Florida Central', 'Um dia de exemplo na Flórida Central'],
  sampleStopOne: ['{0}Empieza con calma{1}Café frente al lago', '{0}Comece com calma{1}Café à beira do lago'],
  sampleStopTwo: ['{0}Elige lo local{1}Paseo por los canales', '{0}Vá de local{1}Passeio pelos canais'],
  sampleStopThree: ['{0}Quédate un rato{1}Cena al atardecer', '{0}Fique mais um pouco{1}Jantar ao anoitecer'],
  heroStamp: ['ESTADO{0}MENTAL DE{1}VERANO', 'ESTADO{0}DE ESPÍRITO{1}ENSOLARADO'],
  sampleDayCaption: ['Un sábado con buen ritmo · 3 paradas · 4,2 millas', 'Um sábado bem planejado · 3 paradas · 6,8 km'],
  todayAroundOrlandoAriaLabel: ['Hoy en Orlando', 'Hoje em Orlando'],
  todayAroundOrlando: ['Hoy en Orlando', 'Hoje em Orlando'],
  weatherClear: ['{0}78°{1} Despejado después de las 2 p. m.', '{0}26°{1} Céu limpo após as 14h'],
  weatherRain: ['{0}Baja{1} probabilidad de lluvia', '{0}Baixa{1} chance de chuva'],
  weatherGoldenHour: ['{0}6:14 p. m.{1} hora dorada', '{0}18:14{1} hora dourada'],
  demoConditions: ['Condiciones de demostración', 'Condições de demonstração'],
  discoverEyebrow: ['{0}{1} Seleccionado, no saturado', '{0}{1} Curadoria sem multidões'],
  discoverHeadline: ['Vale la pena{0}hacerle espacio.', 'Vale a pena{0}reservar espaço.'],
  discoverIntro: [
    'Experiencias locales elegidas por su calidad, personalidad y por cómo encajan en un día real.',
    'Experiências locais escolhidas pela qualidade, personalidade e por como cabem em um dia real.',
  ],
  experienceFiltersAriaLabel: ['Filtros de experiencias', 'Filtros de experiências'],
  searchExperiencesLabel: ['Buscar experiencias', 'Buscar experiências'],
  searchPlaceholder: ['Busca un área o un estilo', 'Busque uma região ou clima'],
  filterByCategoryAriaLabel: ['Filtrar por categoría', 'Filtrar por categoria'],
  sortLabel: ['Ordenar', 'Ordenar'],
  sortRecommended: ['Recomendados', 'Recomendados'],
  sortHighestRated: ['Mejor calificados', 'Melhores avaliações'],
  sortPriceLow: ['Precio: menor primero', 'Preço: menor primeiro'],
  previewModeNote: [
    '{0}○{1} Modo de vista previa — inicia la API para obtener respuestas de demostración en vivo.',
    '{0}○{1} Modo de prévia — inicie a API para obter respostas de demonstração ao vivo.',
  ],
  balancedDayUpdate: ['Actualizado para un día equilibrado', 'Atualizado para um dia equilibrado'],
  loadingExperiencesAriaLabel: ['Cargando experiencias', 'Carregando experiências'],
  editorsPick: ['Selección del editor', 'Escolha do editor'],
  experienceDetailsLink: ['Detalles {0}↗{1}', 'Detalhes {0}↗{1}'],
  emptyStateHeadline: ['Nada forzado. Nada de relleno.', 'Nada forçado. Nada para preencher espaço.'],
  emptyStateDescription: [
    'Prueba una búsqueda más amplia u otra categoría para ver más selecciones cuidadosas.',
    'Tente uma busca mais ampla ou outra categoria para ver mais escolhas cuidadosas.',
  ],
  resetFilters: ['Restablecer filtros', 'Limpar filtros'],
  yourDayPlannerAriaLabel: ['Tu planificador del día', 'Seu planejador do dia'],
  yourDayLabel: ['Tu día', 'Seu dia'],
  clearPlan: ['Limpiar', 'Limpar'],
  planTime: ['Tiempo', 'Tempo'],
  planWalking: ['Caminata', 'Caminhada'],
  walkingMiles: ['{0} mi', '{0} mi'],
  planEstimatedTotal: ['Total estimado', 'Total estimado'],
  optimizeRoute: ['Optimizar mi ruta {0}↗{1}', 'Otimizar minha rota {0}↗{1}'],
  plannerHint: ['Agrupado por zona para evitar trayectos innecesarios.', 'Agrupado por região para reduzir idas e voltas.'],
  plannerEmptyDescription: [
    'Agrega algunos lugares y les daremos forma para crear un día que fluya de verdad.',
    'Adicione alguns lugares e vamos montar um dia que realmente flui.',
  ],
  howEyebrow: ['{0}{1} Creado para días reales', '{0}{1} Feito para dias reais'],
  howHeadline: ['Los buenos planes saben{0}cuándo parar.', 'Bons planos sabem{0}quando parar.'],
  howIntro: [
    'VenueFlow equilibra tiempo, distancia, presupuesto y ritmo sin programar cada minuto.',
    'O VenueFlow equilibra tempo, distância, orçamento e ritmo sem programar cada minuto.',
  ],
  howStepOneTitle: ['Elige la sensación', 'Escolha a sensação'],
  howStepOneDescription: ['Busca por vecindario, categoría o simplemente por lo que se te antoje.', 'Busque por bairro, categoria ou simplesmente pelo que parecer bom.'],
  howStepTwoTitle: ['Planea con ligereza', 'Planeje com leveza'],
  howStepTwoDescription: [
    'Agrega algunas experiencias y consulta el tiempo real y la caminata total.',
    'Adicione algumas experiências e veja o tempo real e a caminhada total.',
  ],
  howStepThreeTitle: ['Déjalo fluir', 'Deixe fluir'],
  howStepThreeDescription: [
    'Agrupa paradas cercanas, deja espacio para respirar y cambia de idea cuando quieras.',
    'Agrupe paradas próximas, deixe espaço para respirar e mude de ideia quando quiser.',
  ],
  testimonialQuote: [
    'Se sintió menos como un itinerario{0}y más como una gran recomendación.',
    'Parecia menos um roteiro{0}e mais uma ótima recomendação.',
  ],
  testimonialAttribution: ['— Un fin de semana bien aprovechado', '— Um fim de semana bem aproveitado'],
  mobileYourDay: ['Tu día', 'Seu dia'],
  noticeExperienceRemoved: ['{0} se eliminó de tu día.', '{0} foi removido do seu dia.'],
  noticeExperienceAdded: ['{0} se agregó a tu día.', '{0} foi adicionado ao seu dia.'],
  noticeRouteOptimized: ['Tu ruta ahora está agrupada por zona.', 'Sua rota agora está agrupada por região.'],
  durationMinutesOnly: ['{0} min', '{0} min'],
  durationHoursOnly: ['{0} h', '{0} h'],
  durationHoursAndMinutes: ['{0} h {1} min', '{0} h {1} min'],
  categoryAll: ['Todo', 'Tudo'],
  categoryNature: ['Naturaleza', 'Natureza'],
  categoryCulture: ['Cultura', 'Cultura'],
  categoryFood: ['Comida', 'Gastronomia'],
  categoryAdventure: ['Aventura', 'Aventura'],
  crowdCalm: ['Tranquilo', 'Tranquilo'],
  crowdModerate: ['Moderado', 'Moderado'],
  crowdPopular: ['Popular', 'Popular'],
  priceFree: ['Gratis', 'Grátis'],
  pricePerGuest: ['{0} / persona', '{0} / pessoa'],
  resultCountOne: ['1 selección cuidadosa', '1 escolha cuidadosa'],
  resultCountMany: ['{0} selecciones cuidadosas', '{0} escolhas cuidadosas'],
  plannerChoiceOne: ['1 buena opción', '1 boa escolha'],
  plannerChoiceMany: ['{0} buenas opciones', '{0} boas escolhas'],
  plannerEmptyTitle: ['Un poco de espacio para respirar', 'Um pouco de espaço para respirar'],
  selectionAdded: ['Agregado', 'Adicionado'],
  selectionAdd: ['Agregar al día', 'Adicionar ao dia'],
  viewExperienceLabel: ['Ver {0}', 'Ver {0}'],
  ratingAriaLabel: ['Calificación de {0} sobre 5', 'Avaliação de {0} de 5'],
  removeExperienceLabel: ['Eliminar {0}', 'Remover {0}'],
  mobilePlannerClose: ['Cerrar', 'Fechar'],
  mobilePlannerView: ['Ver', 'Ver'],
  backToAllPicks: ['{0}←{1} Volver a todas las selecciones', '{0}←{1} Voltar para todas as escolhas'],
  thoughtfulReviewsOne: ['1 reseña detallada', '1 avaliação detalhada'],
  thoughtfulReviewsMany: ['{0} reseñas detalladas', '{0} avaliações detalhadas'],
  detailAllow: ['Reserva', 'Reserve'],
  detailWalking: ['Caminata', 'Caminhada'],
  detailNextOpening: ['Próxima apertura', 'Próximo horário'],
  detailOpenUntil: ['Abierto hasta', 'Aberto até'],
  detailWhyEyebrow: ['{0}{1} Por qué lo seleccionamos', '{0}{1} Por que entrou na seleção'],
  detailStoryHeadline: ['Un lugar con su propio ritmo.', 'Um lugar com ritmo próprio.'],
  detailStoryFirstParagraph: [
    '{0} Esta selección funciona especialmente bien cuando buscas algo memorable sin convertir el día en una carrera.',
    '{0} Esta escolha funciona especialmente bem quando você quer algo marcante sem transformar o dia em uma corrida.',
  ],
  detailStorySecondParagraph: [
    'VenueFlow deja margen para lo inesperado: otro café, una conversación más larga o una vista que te hace quedarte.',
    'O VenueFlow deixa espaço para o inesperado: mais um café, uma conversa longa ou aquela vista que faz você ficar.',
  ],
  planThisExperience: ['Planear esta experiencia', 'Planejar esta experiência'],
  detailArea: ['Zona', 'Região'],
  detailCrowdLevel: ['Nivel de afluencia', 'Nível de movimento'],
  detailBestNextSlot: ['Mejor próximo horario', 'Melhor próximo horário'],
  viewYourDay: ['Ver tu día {0}↗{1}', 'Ver seu dia {0}↗{1}'],
  portfolioBookingDisclaimer: [
    'Esta es una demostración de portafolio. No se realiza ninguna reserva real.',
    'Esta é uma demonstração de portfólio. Nenhuma reserva real é feita.',
  ],
  detailDurationMinutes: ['{0} min', '{0} min'],
  detailDurationHours: ['{0} h', '{0} h'],
  detailDurationHoursMinutes: ['{0} h {1} min', '{0} h {1} min'],
  noReservationNeeded: ['No requiere reserva', 'Não precisa reservar'],
  perGuest: ['por persona', 'por pessoa'],
  detailAddedToDay: ['✓ Agregado a tu día', '✓ Adicionado ao seu dia'],
  detailAddToDay: ['+ Agregar a tu día', '+ Adicionar ao seu dia'],
  localeSwitcherLabel: ['Idioma', 'Idioma'],
  localeSwitcherAriaLabel: ['Seleccionar idioma', 'Selecionar idioma'],
};

const localeIndex = { es: 0, 'pt-BR': 1 };
const xmlTagPattern = /<pc\b[^>]*>|<\/pc>|<ph\b[^>]*\/>/g;

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildTarget(source, translation, id, locale) {
  const tags = source.match(xmlTagPattern) ?? [];
  const markers = [...translation.matchAll(/\{(\d+)\}/g)].map((match) => Number(match[1]));
  const expected = tags.map((_, index) => index);

  if (markers.length !== expected.length || markers.some((marker, index) => marker !== expected[index])) {
    throw new Error(`Message "${id}" has invalid placeholders for ${locale}.`);
  }

  let target = escapeXml(translation);
  tags.forEach((tag, index) => {
    target = target.replace(`{${index}}`, tag);
  });

  return target;
}

function localizeCatalog(sourceCatalog, locale, catalogLocale) {
  const usedIds = new Set();
  const localized = sourceCatalog.replace(
    /(<unit id="([^"]+)">[\s\S]*?<segment>\s*<source>)([\s\S]*?)(<\/source>)([\s\S]*?<\/segment>)/g,
    (unit, prefix, id, source, sourceClose, segmentSuffix) => {
      const pair = translations[id];

      if (!pair) {
        throw new Error(`Missing translations for message "${id}".`);
      }

      usedIds.add(id);
      const target = buildTarget(source, pair[localeIndex[locale]], id, locale);
      return `${prefix}${source}${sourceClose}\n        <target>${target}</target>${segmentSuffix}`;
    },
  );

  const staleIds = Object.keys(translations).filter((id) => !usedIds.has(id));
  if (staleIds.length > 0) {
    throw new Error(`Translation map contains stale message IDs: ${staleIds.join(', ')}`);
  }

  return localized.replace('srcLang="en-US"', `srcLang="en-US" trgLang="${catalogLocale}"`);
}

const sourceCatalog = await readFile(sourcePath, 'utf8');

for (const [locale, target] of Object.entries(localeTargets)) {
  await mkdir(dirname(target.path), { recursive: true });
  await writeFile(target.path, localizeCatalog(sourceCatalog, locale, target.catalogLocale));
  console.log(`Synchronized ${locale} catalog: ${target.path}`);
}
