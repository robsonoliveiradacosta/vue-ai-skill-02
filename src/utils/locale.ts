import type { AppLocale } from '../types/weather'

interface LocaleMessages {
  appEyebrow: string
  appTitle: string
  appSubtitle: string
  loadingKicker: string
  loadingTitle: string
  errorKicker: string
  retry: string
  emptyKicker: string
  emptyTitle: string
  forecastPlaceholderTitle: string
  forecastPlaceholderCopy: string
  searchKicker: string
  searchTitle: string
  searchBody: string
  searchLabel: string
  searchPlaceholder: string
  searchButton: string
  searchingButton: string
  searchHint: string
  searchResultsLabel: string
  currentConditions: string
  updatedAt: string
  feelsLike: string
  humidity: string
  wind: string
  conditionCode: string
  forecastKicker: string
  forecastTitle: string
  today: string
  localeLabel: string
  localeUs: string
  localePtBr: string
  headlineWithWeather: (location: string, condition: string) => string
  searchEmptyState: string
  searchMinError: string
  searchNoResultsError: string
  searchRequestError: string
  weatherRequestError: string
}

const messages: Record<AppLocale, LocaleMessages> = {
  'en-US': {
    appEyebrow: 'Open-Meteo live outlook',
    appTitle: 'Weather, stripped to what matters.',
    appSubtitle: 'Search any city and get the current outlook plus a concise five-day forecast.',
    loadingKicker: 'Refreshing forecast',
    loadingTitle: 'Pulling the latest conditions for your selected location.',
    errorKicker: 'Weather unavailable',
    retry: 'Try again',
    emptyKicker: 'No location selected',
    emptyTitle: 'Search for a place to load current conditions and forecast.',
    forecastPlaceholderTitle: 'Five-day outlook',
    forecastPlaceholderCopy: 'Pick a location to reveal a compact day-by-day forecast.',
    searchKicker: 'Location search',
    searchTitle: 'Find a city or region',
    searchBody: 'Search by place name, then choose the best match to load live conditions.',
    searchLabel: 'Search for a place',
    searchPlaceholder: 'Cuiaba, Sao Paulo, New York...',
    searchButton: 'Search',
    searchingButton: 'Searching...',
    searchHint: 'Enter at least two characters, search, then choose the right location from the results list.',
    searchResultsLabel: 'Search results',
    currentConditions: 'Current conditions',
    updatedAt: 'Updated',
    feelsLike: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    conditionCode: 'Condition code',
    forecastKicker: 'Forecast',
    forecastTitle: 'Five-day outlook',
    today: 'Today',
    localeLabel: 'Locale',
    localeUs: 'US',
    localePtBr: 'PT-BR',
    headlineWithWeather: (location, condition) => `${location} is ${condition.toLowerCase()} right now.`,
    searchEmptyState: 'Search any city and get the current outlook plus a concise five-day forecast.',
    searchMinError: 'Enter at least two characters to search for a location.',
    searchNoResultsError: 'No matching locations were found. Try a broader place name.',
    searchRequestError: 'Location search failed. Check the name and try again.',
    weatherRequestError: 'Weather data could not be loaded for this location.',
  },
  'pt-BR': {
    appEyebrow: 'Clima ao vivo via Open-Meteo',
    appTitle: 'Tempo, só com o que importa.',
    appSubtitle: 'Pesquise qualquer cidade e veja as condições atuais com uma previsão enxuta de cinco dias.',
    loadingKicker: 'Atualizando previsão',
    loadingTitle: 'Buscando as condições mais recentes para o local selecionado.',
    errorKicker: 'Clima indisponível',
    retry: 'Tentar novamente',
    emptyKicker: 'Nenhum local selecionado',
    emptyTitle: 'Pesquise um local para carregar as condições atuais e a previsão.',
    forecastPlaceholderTitle: 'Previsão de cinco dias',
    forecastPlaceholderCopy: 'Escolha um local para revelar uma previsão compacta dia a dia.',
    searchKicker: 'Busca de local',
    searchTitle: 'Encontre uma cidade ou região',
    searchBody: 'Pesquise pelo nome do lugar e escolha o resultado certo para carregar o clima ao vivo.',
    searchLabel: 'Buscar um local',
    searchPlaceholder: 'Cuiabá, São Paulo, Rio de Janeiro...',
    searchButton: 'Buscar',
    searchingButton: 'Buscando...',
    searchHint: 'Digite pelo menos dois caracteres, pesquise e escolha o local correto na lista de resultados.',
    searchResultsLabel: 'Resultados da busca',
    currentConditions: 'Condições atuais',
    updatedAt: 'Atualizado',
    feelsLike: 'Sensação térmica de',
    humidity: 'Umidade',
    wind: 'Vento',
    conditionCode: 'Código da condição',
    forecastKicker: 'Previsão',
    forecastTitle: 'Previsão de cinco dias',
    today: 'Hoje',
    localeLabel: 'Idioma',
    localeUs: 'US',
    localePtBr: 'PT-BR',
    headlineWithWeather: (location, condition) => `Agora em ${location}: ${condition.toLowerCase()}.`,
    searchEmptyState: 'Pesquise qualquer cidade e veja as condições atuais com uma previsão enxuta de cinco dias.',
    searchMinError: 'Digite pelo menos dois caracteres para buscar um local.',
    searchNoResultsError: 'Nenhum local correspondente foi encontrado. Tente um nome mais amplo.',
    searchRequestError: 'A busca de locais falhou. Revise o nome e tente novamente.',
    weatherRequestError: 'Não foi possível carregar os dados de clima para este local.',
  },
}

export function getLocaleMessages(locale: AppLocale) {
  return messages[locale]
}
