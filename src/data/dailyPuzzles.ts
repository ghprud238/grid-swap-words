import { Puzzle } from '../types/puzzle';

export interface DailyExpeditionTheme {
  themeName: string;
  themeIcon: string;
  sprout: Omit<Puzzle, 'id' | 'islandId' | 'version'>;
  explorer: Omit<Puzzle, 'id' | 'islandId' | 'version'>;
  builder: Omit<Puzzle, 'id' | 'islandId' | 'version'>;
}

export const DAILY_EXPEDITIONS: DailyExpeditionTheme[] = [
  {
    themeName: 'Sky & Weather',
    themeIcon: '🌤️',
    sprout: {
      title: 'Sky Expedition',
      rows: 3,
      columns: 3,
      targets: ['SUN', 'SKY', 'FOG'],
      clues: [
        'Bright star that warms the morning',
        'Vast blue dome above our heads',
        'Thick cloud resting on the ground'
      ],
      clueIcons: ['☀️', '🌌', '🌫️'],
      definitions: [
        { word: 'SUN', partOfSpeech: 'noun', definition: 'The bright star in our solar system that gives daylight.', exampleSentence: 'The sun rose over the ocean.', kidHint: 'Yellow, bright, and warm!' },
        { word: 'SKY', partOfSpeech: 'noun', definition: 'The atmosphere or apparent expanse of space overhead.', exampleSentence: 'Fluffy white clouds floated across the blue sky.', kidHint: 'Look straight up outside!' },
        { word: 'FOG', partOfSpeech: 'noun', definition: 'A thick cloud of tiny water droplets hanging low near the ground.', exampleSentence: 'The morning fog slowly rolled away.', kidHint: 'Makes everything look mysterious and misty.' }
      ],
      // Targets:
      // S U N (0, 1, 2)
      // S K Y (3, 4, 5)
      // F O G (6, 7, 8)
      // Scramble: Swap 1 (U) with 7 (O) -> S O N / S K Y / F U G
      // Swap 2 (N) with 5 (Y) -> S O Y / S K N / F U G
      initialLetters: [
        'S', 'O', 'Y',
        'S', 'K', 'N',
        'F', 'U', 'G'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [1, 7],
        [2, 5]
      ],
      spatialBand: 1,
      vocabularyBand: 1,
      comfortableMoveRange: [2, 4]
    },
    explorer: {
      title: 'Atmospheric Currents',
      rows: 4,
      columns: 4,
      targets: ['WIND', 'RAIN', 'SNOW', 'HAIL'],
      clues: [
        'Moving air that rustles leafy trees',
        'Water droplets falling from gray clouds',
        'Soft white frozen ice crystals',
        'Pellets of frozen rain falling in storms'
      ],
      clueIcons: ['💨', '🌧️', '❄️', '🧊'],
      definitions: [
        { word: 'WIND', partOfSpeech: 'noun', definition: 'The natural movement of air across the earth.', exampleSentence: 'The gusty wind flew the colorful kite high.', kidHint: 'You feel it on your face when running.' },
        { word: 'RAIN', partOfSpeech: 'noun', definition: 'Moisture condensed from the atmosphere that falls in drops.', exampleSentence: 'Pitter-patter went the rain on our windowpane.', kidHint: 'Brings puddles to splash in!' },
        { word: 'SNOW', partOfSpeech: 'noun', definition: 'Atmospheric water vapor frozen into ice crystals.', exampleSentence: 'We built a jolly snowman in the fresh snow.', kidHint: 'Catch a snowflake on your mittens!' },
        { word: 'HAIL', partOfSpeech: 'noun', definition: 'Pellets of frozen rain falling in showers from cumulonimbus clouds.', exampleSentence: 'Hail pinged like tiny marbles against the rooftop.', kidHint: 'Hard little icy marbles falling from storms.' }
      ],
      // Targets:
      // W I N D (0..3)
      // R A I N (4..7)
      // S N O W (8..11)
      // H A I L (12..15)
      // Scramble:
      // Swap 0 (W) with 8 (S) -> S I N D / R A I N / W N O W / H A I L
      // Swap 1 (I) with 5 (A) -> S A N D / R I I N / W N O W / H A I L
      // Swap 7 (N) with 15 (L) -> S A N D / R I I L / W N O W / H A I N
      initialLetters: [
        'S', 'A', 'N', 'D',
        'R', 'I', 'I', 'L',
        'W', 'N', 'O', 'W',
        'H', 'A', 'I', 'N'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [0, 8],
        [1, 5],
        [7, 15]
      ],
      spatialBand: 2,
      vocabularyBand: 2,
      comfortableMoveRange: [3, 6]
    },
    builder: {
      title: 'Island Stormfront',
      rows: 4,
      columns: 4,
      targets: ['GALE', 'COLD', 'MIST', 'HEAT'],
      clues: [
        'A very strong and gusty ocean wind',
        'Chilly low temperature that makes you shiver',
        'Low cloud of water vapor hovering over grass',
        'Warm radiant energy from the afternoon sun'
      ],
      clueIcons: ['🌪️', '🥶', '🌫️', '🔥'],
      definitions: [
        { word: 'GALE', partOfSpeech: 'noun', definition: 'A very strong wind, blowing with speed and force.', exampleSentence: 'The fierce ocean gale rattled the shutters.', kidHint: 'Blowing hard enough to turn umbrellas inside out!' },
        { word: 'COLD', partOfSpeech: 'adjective', definition: 'At a low temperature; not warm.', exampleSentence: 'A cold breeze swept off the snowy peaks.', kidHint: 'Time to put on your warm sweater!' },
        { word: 'MIST', partOfSpeech: 'noun', definition: 'Tiny water droplets suspended in the air near the earth.', exampleSentence: 'A quiet morning mist shrouded the lake.', kidHint: 'A soft, quiet blanket of moisture.' },
        { word: 'HEAT', partOfSpeech: 'noun', definition: 'The quality of being hot; high temperature.', exampleSentence: 'The summer heat warmed the flat beach stones.', kidHint: 'Makes you want a glass of cold lemonade!' }
      ],
      // Targets:
      // G A L E (0..3)
      // C O L D (4..7)
      // M I S T (8..11)
      // H E A T (12..15)
      // Scramble:
      // Swap 0 (G) with 4 (C) -> C A L E / G O L D / M I S T / H E A T
      // Swap 1 (A) with 13 (E) -> C E L E / G O L D / M I S T / H A A T
      // Swap 7 (D) with 11 (T) -> C E L E / G O L T / M I S D / H A A T
      // Swap 8 (M) with 12 (H) -> C E L E / G O L T / H I S D / M A A T
      initialLetters: [
        'C', 'E', 'L', 'E',
        'G', 'O', 'L', 'T',
        'H', 'I', 'S', 'D',
        'M', 'A', 'A', 'T'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [0, 4],
        [1, 13],
        [7, 11],
        [8, 12]
      ],
      spatialBand: 3,
      vocabularyBand: 3,
      comfortableMoveRange: [4, 7]
    }
  },
  {
    themeName: 'Music & Song',
    themeIcon: '🎵',
    sprout: {
      title: 'Melody Island',
      rows: 3,
      columns: 3,
      targets: ['JAM', 'TAP', 'BOX'],
      clues: [
        'Play fun music together informally',
        'Strike a gentle rhythmic beat with your foot',
        'A hollow wooden percussion instrument'
      ],
      clueIcons: ['🎸', '👞', '📦'],
      definitions: [
        { word: 'JAM', partOfSpeech: 'verb', definition: 'To improvise and play music rhythmically with friends.', exampleSentence: 'The musicians jammed together by the campfire.', kidHint: 'Playing music just for fun!' },
        { word: 'TAP', partOfSpeech: 'verb', definition: 'To strike lightly with a quick rhythmic sound.', exampleSentence: 'He tapped his toes to the energetic beat.', kidHint: 'Tap tap tap goes your shoe!' },
        { word: 'BOX', partOfSpeech: 'noun', definition: 'A wooden instrument or chest that can make a resonant sound.', exampleSentence: 'He rhythmically struck the wooden box drum.', kidHint: 'A square container or rhythm beatbox.' }
      ],
      // Targets:
      // J A M (0, 1, 2)
      // T A P (3, 4, 5)
      // B O X (6, 7, 8)
      // Scramble: Swap 0 (J) with 6 (B) -> B A M / T A P / J O X
      // Swap 2 (M) with 5 (P) -> B A P / T A M / J O X
      initialLetters: [
        'B', 'A', 'P',
        'T', 'A', 'M',
        'J', 'O', 'X'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [0, 6],
        [2, 5]
      ],
      spatialBand: 1,
      vocabularyBand: 1,
      comfortableMoveRange: [2, 4]
    },
    explorer: {
      title: 'Rhythm Section',
      rows: 4,
      columns: 4,
      targets: ['SONG', 'BEAT', 'TUNE', 'NOTE'],
      clues: [
        'A musical composition with voice and melody',
        'The steady pulse of rhythm in a musical piece',
        'A pleasant, recognizable succession of musical notes',
        'A single sound of definite pitch and duration'
      ],
      clueIcons: ['🎤', '🥁', '🎶', '🎼'],
      definitions: [
        { word: 'SONG', partOfSpeech: 'noun', definition: 'A short poem or other set of words set to music.', exampleSentence: 'The choir sang a cheerful island celebration song.', kidHint: 'Words set to beautiful music!' },
        { word: 'BEAT', partOfSpeech: 'noun', definition: 'The main rhythmic unit in music or poetry.', exampleSentence: 'Everyone clapped along to the lively drum beat.', kidHint: 'What makes your head bob and feet dance!' },
        { word: 'TUNE', partOfSpeech: 'noun', definition: 'A melody, especially one that is catchy and memorable.', exampleSentence: 'She whistled a happy tune as she walked home.', kidHint: 'A catchy melody you can whistle.' },
        { word: 'NOTE', partOfSpeech: 'noun', definition: 'A notation representing the pitch and duration of a musical sound.', exampleSentence: 'The violinist struck a crystal-clear high note.', kidHint: 'Written on musical sheet lines.' }
      ],
      // Targets:
      // S O N G (0..3)
      // B E A T (4..7)
      // T U N E (8..11)
      // N O T E (12..15)
      // Scramble:
      // Swap 0 (S) with 4 (B) -> B O N G / S E A T / T U N E / N O T E
      // Swap 3 (G) with 7 (T) -> B O N T / S E A G / T U N E / N O T E
      // Swap 1 (O) with 9 (U) -> B U N T / S E A G / T O N E / N O T E
      // Swap 6 (A) with 14 (T) -> B U N T / S E T G / T O N E / N O A E
      initialLetters: [
        'B', 'U', 'N', 'T',
        'S', 'E', 'T', 'G',
        'T', 'O', 'N', 'E',
        'N', 'O', 'A', 'E'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [0, 4],
        [3, 7],
        [1, 9],
        [6, 14]
      ],
      spatialBand: 2,
      vocabularyBand: 2,
      comfortableMoveRange: [4, 7]
    },
    builder: {
      title: 'Island Harmony',
      rows: 4,
      columns: 4,
      targets: ['HARP', 'DRUM', 'REED', 'HORN'],
      clues: [
        'Graceful instrument with plucked vertical strings',
        'Percussion instrument played with bouncy sticks',
        'Flexible piece of wood vibrating in woodwind mouthpieces',
        'Brass wind instrument with a wide flared bell'
      ],
      clueIcons: ['🪕', '🥁', '🌾', '🎺'],
      definitions: [
        { word: 'HARP', partOfSpeech: 'noun', definition: 'A musical instrument with strings stretched across an open triangular frame.', exampleSentence: 'The musician plucked the golden strings of the harp.', kidHint: 'Angelic instrument with gentle strings.' },
        { word: 'DRUM', partOfSpeech: 'noun', definition: 'A percussion instrument sounded by being struck with sticks or the hands.', exampleSentence: 'The island festival began with the roll of a great drum.', kidHint: 'Keep the rhythm with your drumsticks!' },
        { word: 'REED', partOfSpeech: 'noun', definition: 'A thin strip of material that vibrates to produce sound in woodwind instruments.', exampleSentence: 'The clarinetist carefully inspected the wooden reed.', kidHint: 'Helps saxophones and clarinets make sound.' },
        { word: 'HORN', partOfSpeech: 'noun', definition: 'A brass wind instrument with a curved tube and flared opening.', exampleSentence: 'The brass horn echoed across the bay.', kidHint: 'Blows a bright, triumphant fanfare!' }
      ],
      // Targets:
      // H A R P (0..3)
      // D R U M (4..7)
      // R E E D (8..11)
      // H O R N (12..15)
      // Scramble:
      // Swap 1 (A) with 5 (R) -> H R R P / D A U M / R E E D / H O R N
      // Swap 3 (P) with 15 (N) -> H R R N / D A U M / R E E D / H O R P
      // Swap 7 (M) with 11 (D) -> H R R N / D A U D / R E E M / H O R P
      // Swap 9 (E) with 13 (O) -> H R R N / D A U D / R O E M / H E R P
      initialLetters: [
        'H', 'R', 'R', 'N',
        'D', 'A', 'U', 'D',
        'R', 'O', 'E', 'M',
        'H', 'E', 'R', 'P'
      ],
      initiallyLockedRows: [],
      solutionSwaps: [
        [1, 5],
        [3, 15],
        [7, 11],
        [9, 13]
      ],
      spatialBand: 3,
      vocabularyBand: 3,
      comfortableMoveRange: [4, 8]
    }
  }
];

export function getDailyExpeditionForDate(dateString: string): {
  themeName: string;
  themeIcon: string;
  sprout: Puzzle;
  explorer: Puzzle;
  builder: Puzzle;
} {
  // Deterministic hash based on date string (YYYY-MM-DD)
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    hash = (hash * 31 + dateString.charCodeAt(i)) >>> 0;
  }
  const themeIndex = hash % DAILY_EXPEDITIONS.length;
  const theme = DAILY_EXPEDITIONS[themeIndex];

  return {
    themeName: theme.themeName,
    themeIcon: theme.themeIcon,
    sprout: {
      ...theme.sprout,
      id: `daily-${dateString}-sprout`,
      version: 1,
      islandId: 'daily-expedition'
    },
    explorer: {
      ...theme.explorer,
      id: `daily-${dateString}-explorer`,
      version: 1,
      islandId: 'daily-expedition'
    },
    builder: {
      ...theme.builder,
      id: `daily-${dateString}-builder`,
      version: 1,
      islandId: 'daily-expedition'
    }
  };
}

export function getUtcDateString(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTimeUntilUtcMidnight(): { hours: number; minutes: number; seconds: number; totalMs: number } {
  const now = new Date();
  const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
  const diff = Math.max(0, midnight.getTime() - now.getTime());

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { hours, minutes, seconds, totalMs: diff };
}
