import { Puzzle } from '../types/puzzle';

export const TUTORIAL_PUZZLE: Puzzle = {
  id: 'tutorial-01',
  version: 1,
  title: 'First Steps on Sunny Atoll',
  islandId: 'sunny-atoll',
  rows: 3,
  columns: 3,
  targets: ['CAT', 'DOG', 'SUN'],
  clues: [
    'A pet that meows',
    'A pet that barks',
    'The star that lights our day'
  ],
  clueIcons: ['🐱', '🐶', '☀️'],
  definitions: [
    {
      word: 'CAT',
      partOfSpeech: 'noun',
      definition: 'A small furry domestic mammal with soft fur, whiskers, and retractile claws.',
      exampleSentence: 'The fluffy cat curled up on the sunny rug and purred.',
      kidHint: 'It loves chasing yarn and saying meow!'
    },
    {
      word: 'DOG',
      partOfSpeech: 'noun',
      definition: 'A loyal four-legged pet known for wagging its tail and playing fetch.',
      exampleSentence: 'Our dog wagged its tail when we went to the park.',
      kidHint: 'Known as humanity’s best friend and loves a game of fetch!'
    },
    {
      word: 'SUN',
      partOfSpeech: 'noun',
      definition: 'The star at the center of our solar system that provides warmth and light.',
      exampleSentence: 'The warm sun shone brightly over the tropical lagoon.',
      kidHint: 'It rises in the east every morning!'
    }
  ],
  // Solved grid:
  // Row 0: C A T
  // Row 1: D O G
  // Row 2: S U N
  // Scrambled: swap (0, 1) 'A' and (1, 1) 'O' -> Row 0: C O T, Row 1: D A G, Row 2: S U N
  initialLetters: [
    'C', 'O', 'T',
    'D', 'A', 'G',
    'S', 'U', 'N'
  ],
  initiallyLockedRows: [2], // SUN is already locked
  solutionSwaps: [
    [1, 4] // Swap O (index 1) and A (index 4)
  ],
  spatialBand: 1,
  vocabularyBand: 1,
  comfortableMoveRange: [1, 3],
  explanationNotes: 'Tutorial puzzle: Swap O and A to complete CAT and DOG. SUN is already locked.'
};

export const ADVENTURE_PUZZLES: Puzzle[] = [
  TUTORIAL_PUZZLE,

  // SPROUT 1 (3x3): Tiny Garden Crawlers
  {
    id: 'sprout-01',
    version: 1,
    title: 'Garden Buzzers',
    islandId: 'sunny-atoll',
    rows: 3,
    columns: 3,
    targets: ['BEE', 'FLY', 'ANT'],
    clues: [
      'Makes sweet honey in a hive',
      'Buzzes around on warm days',
      'Tiny insect carrying big leaves'
    ],
    clueIcons: ['🐝', '🪰', '🐜'],
    definitions: [
      {
        word: 'BEE',
        partOfSpeech: 'noun',
        definition: 'A flying insect with stripes that gathers nectar and makes honey.',
        exampleSentence: 'A busy bee landed on the golden flower to drink nectar.',
        kidHint: 'Yellow and black striped flyer that buzzes!'
      },
      {
        word: 'FLY',
        partOfSpeech: 'noun',
        definition: 'A common small winged insect with two wings.',
        exampleSentence: 'The quick fly darted across the garden patio.',
        kidHint: 'Zips through the air super quickly!'
      },
      {
        word: 'ANT',
        partOfSpeech: 'noun',
        definition: 'A tiny, hardworking insect that lives in an underground colony.',
        exampleSentence: 'An ant can carry things many times heavier than itself!',
        kidHint: 'Works together in big colonies under the ground.'
      }
    ],
    // Target grid:
    // B E E (0, 1, 2)
    // F L Y (3, 4, 5)
    // A N T (6, 7, 8)
    // Scramble:
    // Swap 1 (E) with 4 (L) -> B L E / F E Y / A N T
    // Swap 2 (E) with 7 (N) -> B L N / F E Y / A E T
    initialLetters: [
      'B', 'L', 'N',
      'F', 'E', 'Y',
      'A', 'E', 'T'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [1, 4], // L and E
      [2, 7]  // N and E
    ],
    spatialBand: 1,
    vocabularyBand: 1,
    comfortableMoveRange: [2, 4]
  },

  // SPROUT 2 (3x3): Island Dressing
  {
    id: 'sprout-02',
    version: 1,
    title: 'Sunny Wardrobe',
    islandId: 'sunny-atoll',
    rows: 3,
    columns: 3,
    targets: ['HAT', 'CAP', 'TIE'],
    clues: [
      'Worn on your head for shade',
      'Baseball headwear with a brim',
      'Neckwear for special occasions'
    ],
    clueIcons: ['👒', '🧢', '👔'],
    definitions: [
      {
        word: 'HAT',
        partOfSpeech: 'noun',
        definition: 'A head covering with a wide brim to protect against sunshine.',
        exampleSentence: 'Leo wore a straw hat while walking along the beach.',
        kidHint: 'Great for keeping the sunny rays off your face!'
      },
      {
        word: 'CAP',
        partOfSpeech: 'noun',
        definition: 'A snug close-fitting hat usually with a curved front visor.',
        exampleSentence: 'She adjusted her blue cap before hitting a home run.',
        kidHint: 'Baseball players wear this on the field.'
      },
      {
        word: 'TIE',
        partOfSpeech: 'noun',
        definition: 'A decorative band of fabric worn around the shirt collar.',
        exampleSentence: 'Grandpa wore a cheerful striped tie to the celebration.',
        kidHint: 'Goes around a collar for fancy parties!'
      }
    ],
    // Target grid:
    // H A T (0, 1, 2)
    // C A P (3, 4, 5)
    // T I E (6, 7, 8)
    // Scramble:
    // Swap 0 (H) with 3 (C) -> C A T / H A P / T I E
    // Swap 2 (T) with 8 (E) -> C A E / H A P / T I T
    initialLetters: [
      'C', 'A', 'E',
      'H', 'A', 'P',
      'T', 'I', 'T'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 3], // C and H
      [2, 8]  // E and T
    ],
    spatialBand: 1,
    vocabularyBand: 1,
    comfortableMoveRange: [2, 4]
  },

  // SPROUT 3 (3x3): Ocean Waves
  {
    id: 'sprout-03',
    version: 1,
    title: 'Seaside Waters',
    islandId: 'sunny-atoll',
    rows: 3,
    columns: 3,
    targets: ['SEA', 'BAY', 'OAR'],
    clues: [
      'Great blue expanse of salty water',
      'A curved body of water by the coast',
      'Wooden paddle used to row a boat'
    ],
    clueIcons: ['🌊', '🏝️', '🛶'],
    definitions: [
      {
        word: 'SEA',
        partOfSpeech: 'noun',
        definition: 'A large expanse of salty water partly or fully enclosed by land.',
        exampleSentence: 'We saw flying fish leap over the bright blue sea.',
        kidHint: 'Dolphins and whales swim in it!'
      },
      {
        word: 'BAY',
        partOfSpeech: 'noun',
        definition: 'An inlet of the sea where the land curves inward.',
        exampleSentence: 'The fishing boats docked safely in the calm emerald bay.',
        kidHint: 'A sheltered coastal harbor.'
      },
      {
        word: 'OAR',
        partOfSpeech: 'noun',
        definition: 'A long pole with a flat blade used to propel a rowboat.',
        exampleSentence: 'Maya dipped the wooden oar smoothly into the water.',
        kidHint: 'Used in pairs to glide across the water in a canoe.'
      }
    ],
    // Target grid:
    // S E A (0, 1, 2)
    // B A Y (3, 4, 5)
    // O A R (6, 7, 8)
    // Scramble:
    // Swap 0 (S) with 6 (O) -> O E A / B A Y / S A R
    // Swap 1 (E) with 5 (Y) -> O Y A / B A E / S A R
    initialLetters: [
      'O', 'Y', 'A',
      'B', 'A', 'E',
      'S', 'A', 'R'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 6],
      [1, 5]
    ],
    spatialBand: 1,
    vocabularyBand: 1,
    comfortableMoveRange: [2, 4]
  },

  // EXPLORER 1 (4x4): Forest Creatures
  {
    id: 'explorer-01',
    version: 1,
    title: 'Wildlife Haven',
    islandId: 'coral-lagoon',
    rows: 4,
    columns: 4,
    targets: ['LION', 'BEAR', 'WOLF', 'DEER'],
    clues: [
      'King of the savannah with a majestic mane',
      'Big fuzzy animal that loves berries & honey',
      'Wild canine that howls at the full moon',
      'Gentle forest grazer with antlers'
    ],
    clueIcons: ['🦁', '🐻', '🐺', '🦌'],
    definitions: [
      {
        word: 'LION',
        partOfSpeech: 'noun',
        definition: 'A large pride-dwelling wild cat of Africa and northwest India.',
        exampleSentence: 'The golden lion rested in the shade of an acacia tree.',
        kidHint: 'Known as the king of the jungle!'
      },
      {
        word: 'BEAR',
        partOfSpeech: 'noun',
        definition: 'A large, heavy mammal with thick fur, claws, and sharp senses.',
        exampleSentence: 'The brown bear fished for salmon in the sparkling stream.',
        kidHint: 'Hibernates during chilly winter months!'
      },
      {
        word: 'WOLF',
        partOfSpeech: 'noun',
        definition: 'A wild carnivorous mammal of the dog family living in packs.',
        exampleSentence: 'A gray wolf howled to its pack from the snowy cliff.',
        kidHint: 'Travels in cooperative family packs.'
      },
      {
        word: 'DEER',
        partOfSpeech: 'noun',
        definition: 'A graceful hoofed mammal whose males often grow branching antlers.',
        exampleSentence: 'A shy deer bounded lightly through the mossy ferns.',
        kidHint: 'Has swift legs and loves munching forest greens.'
      }
    ],
    // Target grid:
    // L I O N (0, 1, 2, 3)
    // B E A R (4, 5, 6, 7)
    // W O L F (8, 9, 10, 11)
    // D E E R (12, 13, 14, 15)
    // Scramble:
    // Swap 0 (L) with 8 (W) -> W I O N / B E A R / L O L F / D E E R
    // Swap 2 (O) with 6 (A) -> W I A N / B E O R / L O L F / D E E R
    // Swap 5 (E) with 13 (E) - same letter, so let's swap 5 (E) with 12 (D):
    // -> W I A N / B D O R / L O L F / E E E R
    // Swap 11 (F) with 15 (R) -> W I A N / B D O R / L O L R / E E E F
    initialLetters: [
      'W', 'I', 'A', 'N',
      'B', 'D', 'O', 'R',
      'L', 'O', 'L', 'R',
      'E', 'E', 'E', 'F'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 8],
      [2, 6],
      [5, 12],
      [11, 15]
    ],
    spatialBand: 2,
    vocabularyBand: 2,
    comfortableMoveRange: [4, 7]
  },

  // EXPLORER 2 (4x4): Island Flora
  {
    id: 'explorer-02',
    version: 1,
    title: 'Green Canopy',
    islandId: 'coral-lagoon',
    rows: 4,
    columns: 4,
    targets: ['TREE', 'LEAF', 'ROOT', 'SEED'],
    clues: [
      'Tall woody plant with leafy branches',
      'Flat green part that absorbs sunshine',
      'Underground part that drinks soil water',
      'Small grain that sprouts into a plant'
    ],
    clueIcons: ['🌳', '🍃', '🌱', '🌰'],
    definitions: [
      {
        word: 'TREE',
        partOfSpeech: 'noun',
        definition: 'A perennial plant with an elongated stem or trunk and branches.',
        exampleSentence: 'We built a cozy treehouse high in the strong oak tree.',
        kidHint: 'Gives shade and birds build nests in its branches.'
      },
      {
        word: 'LEAF',
        partOfSpeech: 'noun',
        definition: 'The green organ of a plant that performs photosynthesis.',
        exampleSentence: 'A glossy green leaf caught droplets of morning dew.',
        kidHint: 'Changes golden and crimson in autumn.'
      },
      {
        word: 'ROOT',
        partOfSpeech: 'noun',
        definition: 'The part of a plant attaching it to the ground and soaking up water.',
        exampleSentence: 'Deep roots anchored the palm against the gusting island wind.',
        kidHint: 'Hidden beneath the soil to feed the plant.'
      },
      {
        word: 'SEED',
        partOfSpeech: 'noun',
        definition: 'The reproductive unit of a flowering plant capable of growing into a new plant.',
        exampleSentence: 'Mia planted a sunflower seed in the garden pot.',
        kidHint: 'With soil, water, and sun, it germinates and grows!'
      }
    ],
    // Target grid:
    // T R E E (0, 1, 2, 3)
    // L E A F (4, 5, 6, 7)
    // R O O T (8, 9, 10, 11)
    // S E E D (12, 13, 14, 15)
    // Scramble:
    // Swap 0 (T) with 4 (L) -> L R E E / T E A F / R O O T / S E E D
    // Swap 7 (F) with 15 (D) -> L R E E / T E A D / R O O T / S E E F
    // Swap 1 (R) with 9 (O) -> L O E E / T E A D / R R O T / S E E F
    initialLetters: [
      'L', 'O', 'E', 'E',
      'T', 'E', 'A', 'D',
      'R', 'R', 'O', 'T',
      'S', 'E', 'E', 'F'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 4],
      [7, 15],
      [1, 9]
    ],
    spatialBand: 2,
    vocabularyBand: 2,
    comfortableMoveRange: [3, 6]
  },

  // EXPLORER 3 (4x4): Nautical Voyage
  {
    id: 'explorer-03',
    version: 1,
    title: 'Seafarer Bay',
    islandId: 'coral-lagoon',
    rows: 4,
    columns: 4,
    targets: ['BOAT', 'SAIL', 'DOCK', 'WAVE'],
    clues: [
      'Watercraft that glides across the sea',
      'Big fabric sheet catching the ocean breeze',
      'Wooden pier where ships tie up safely',
      'Curling crest of water moving to shore'
    ],
    clueIcons: ['⛵', '🧭', '⚓', '🌊'],
    definitions: [
      {
        word: 'BOAT',
        partOfSpeech: 'noun',
        definition: 'A small vessel for traveling on water propelled by oars, sails, or an engine.',
        exampleSentence: 'The wooden boat carried fresh coconuts across the lagoon.',
        kidHint: 'Floats on the water and keeps sailors dry.'
      },
      {
        word: 'SAIL',
        partOfSpeech: 'noun',
        definition: 'A piece of fabric spread to catch the wind and propel a vessel.',
        exampleSentence: 'The sailor hoisted the white sail to catch the afternoon breeze.',
        kidHint: 'Puffs up full of air when the wind blows!'
      },
      {
        word: 'DOCK',
        partOfSpeech: 'noun',
        definition: 'A platform along a shoreline where boats are tied up to load and unload.',
        exampleSentence: 'We walked to the end of the wooden dock to watch the sunset.',
        kidHint: 'Where you tie your boat with rope.'
      },
      {
        word: 'WAVE',
        partOfSpeech: 'noun',
        definition: 'A ridge of water between two depressions on the surface of the sea.',
        exampleSentence: 'A gentle turquoise wave broke over the sandy shoreline.',
        kidHint: 'Surfers love riding right on top of it!'
      }
    ],
    // Targets:
    // B O A T (0, 1, 2, 3)
    // S A I L (4, 5, 6, 7)
    // D O C K (8, 9, 10, 11)
    // W A V E (12, 13, 14, 15)
    // Scramble:
    // Swap 0 (B) with 12 (W) -> W O A T / S A I L / D O C K / B A V E
    // Swap 3 (T) with 11 (K) -> W O A K / S A I L / D O C T / B A V E
    // Swap 4 (S) with 8 (D) -> W O A K / D A I L / S O C T / B A V E
    // Swap 7 (L) with 15 (E) -> W O A K / D A I E / S O C T / B A V L
    initialLetters: [
      'W', 'O', 'A', 'K',
      'D', 'A', 'I', 'E',
      'S', 'O', 'C', 'T',
      'B', 'A', 'V', 'L'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 12],
      [3, 11],
      [4, 8],
      [7, 15]
    ],
    spatialBand: 2,
    vocabularyBand: 2,
    comfortableMoveRange: [4, 7]
  },

  // BUILDER 1 (4x4): Natural Atmosphere
  {
    id: 'builder-01',
    version: 1,
    title: 'Sky and Mist',
    islandId: 'jungle-canopy',
    rows: 4,
    columns: 4,
    targets: ['ECHO', 'MIST', 'DUSK', 'DAWN'],
    clues: [
      'Sound wave repeating back from a canyon wall',
      'A fine cloud of water droplets close to the ground',
      'The twilight period just before nightfall',
      'The very first light appearing before sunrise'
    ],
    clueIcons: ['🗣️', '🌫️', '🌆', '🌅'],
    definitions: [
      {
        word: 'ECHO',
        partOfSpeech: 'noun',
        definition: 'A sound caused by the reflection of sound waves from a distant surface.',
        exampleSentence: 'When she shouted into the cavern, a clear echo answered back.',
        kidHint: 'You shout "Hello!" and it shouts "Hello!" back!'
      },
      {
        word: 'MIST',
        partOfSpeech: 'noun',
        definition: 'A cloud of tiny water droplets suspended in the atmosphere at or near ground level.',
        exampleSentence: 'A cool morning mist drifted above the forest canopy.',
        kidHint: 'Like a gentle cloud resting on the ground.'
      },
      {
        word: 'DUSK',
        partOfSpeech: 'noun',
        definition: 'The darker stage of twilight between sunset and full nighttime.',
        exampleSentence: 'Fireflies began to blink in the garden as dusk settled.',
        kidHint: 'When the sun goes down and stars begin to peek out.'
      },
      {
        word: 'DAWN',
        partOfSpeech: 'noun',
        definition: 'The first appearance of daylight in the morning; daybreak.',
        exampleSentence: 'The roosters crowed softly at the break of dawn.',
        kidHint: 'The golden start of a brand new day!'
      }
    ],
    // Targets:
    // E C H O (0, 1, 2, 3)
    // M I S T (4, 5, 6, 7)
    // D U S K (8, 9, 10, 11)
    // D A W N (12, 13, 14, 15)
    // Scramble:
    // Swap 1 (C) with 5 (I) -> E I H O / M C S T / D U S K / D A W N
    // Swap 3 (O) with 15 (N) -> E I H N / M C S T / D U S K / D A W O
    // Swap 7 (T) with 11 (K) -> E I H N / M C S K / D U S T / D A W O
    // Swap 9 (U) with 13 (A) -> E I H N / M C S K / D A S T / D U W O
    initialLetters: [
      'E', 'I', 'H', 'N',
      'M', 'C', 'S', 'K',
      'D', 'A', 'S', 'T',
      'D', 'U', 'W', 'O'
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
    comfortableMoveRange: [4, 7]
  },

  // BUILDER 2 (4x4): The Expedition
  {
    id: 'builder-02',
    version: 1,
    title: 'Trailblazing Journey',
    islandId: 'jungle-canopy',
    rows: 4,
    columns: 4,
    targets: ['PATH', 'TREK', 'CAMP', 'HIKE'],
    clues: [
      'Worn track beaten down by travelers',
      'A long, challenging journey made on foot',
      'Outdoor resting site with cozy tents',
      'Walk vigorously along country trails'
    ],
    clueIcons: ['🛤️', '🥾', '⛺', '🌲'],
    definitions: [
      {
        word: 'PATH',
        partOfSpeech: 'noun',
        definition: 'A way or track made for or trodden by walking people or animals.',
        exampleSentence: 'We followed the stone path winding up the island mountain.',
        kidHint: 'Guide route through the forest or hills.'
      },
      {
        word: 'TREK',
        partOfSpeech: 'noun',
        definition: 'A arduous and adventurous journey, especially one undertaken on foot.',
        exampleSentence: 'The mountain trek rewarded the hikers with a panoramic ocean view.',
        kidHint: 'An adventurous long-distance walk!'
      },
      {
        word: 'CAMP',
        partOfSpeech: 'noun',
        definition: 'A place with tents or shelters where travelers sleep outdoors.',
        exampleSentence: 'We set up our camp beside a fresh bubbling spring.',
        kidHint: 'Where you pitch a tent and roast marshmallows!'
      },
      {
        word: 'HIKE',
        partOfSpeech: 'noun',
        definition: 'A long invigorating walk or march made for pleasure or exercise.',
        exampleSentence: 'Pack plenty of water for our afternoon nature hike.',
        kidHint: 'Lacing up your boots for a trail adventure.'
      }
    ],
    // Targets:
    // P A T H (0, 1, 2, 3)
    // T R E K (4, 5, 6, 7)
    // C A M P (8, 9, 10, 11)
    // H I K E (12, 13, 14, 15)
    // Scramble:
    // Swap 0 (P) with 8 (C) -> C A T H / T R E K / P A M P / H I K E
    // Swap 3 (H) with 12 (H) - let's swap 2 (T) with 6 (E):
    // -> C A E H / T R T K / P A M P / H I K E
    // Swap 7 (K) with 14 (K) - same letter, so swap 7 (K) with 11 (P):
    // -> C A E H / T R T P / P A M K / H I K E
    // Swap 13 (I) with 5 (R):
    // -> C A E H / T I T P / P A M K / H R K E
    initialLetters: [
      'C', 'A', 'E', 'H',
      'T', 'I', 'T', 'P',
      'P', 'A', 'M', 'K',
      'H', 'R', 'K', 'E'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 8],
      [2, 6],
      [7, 11],
      [5, 13]
    ],
    spatialBand: 3,
    vocabularyBand: 3,
    comfortableMoveRange: [4, 8]
  },

  // TRAILBLAZER 1 (4x5): Coastal Wonders (4 rows, 5 columns)
  {
    id: 'trailblazer-01',
    version: 1,
    title: 'Wonders of the Deep',
    islandId: 'crystal-cavern',
    rows: 4,
    columns: 5,
    targets: ['OCEAN', 'CORAL', 'BEACH', 'DRIFT'],
    clues: [
      'Vast body of saltwater covering much of Earth',
      'Vibrant underwater reefs built by tiny creatures',
      'Sandy coastline where waves kiss the land',
      'To be carried slowly along by water currents'
    ],
    clueIcons: ['🌊', '🪸', '🏖️', '🪵'],
    definitions: [
      {
        word: 'OCEAN',
        partOfSpeech: 'noun',
        definition: 'A huge continuous body of salt water covering more than 70% of Earth.',
        exampleSentence: 'The deep ocean holds millions of fascinating, colorful species.',
        kidHint: 'The greatest body of blue water on our planet.'
      },
      {
        word: 'CORAL',
        partOfSpeech: 'noun',
        definition: 'Marine invertebrates that secrete hard calcium carbonate skeletons forming reefs.',
        exampleSentence: 'Bright clownfish swam among the purple coral branches.',
        kidHint: 'Makes colorful living reefs in warm tropical waters.'
      },
      {
        word: 'BEACH',
        partOfSpeech: 'noun',
        definition: 'A pebbly or sandy shore by the ocean or lake.',
        exampleSentence: 'The kids built a tall sandcastle on the sunny beach.',
        kidHint: 'Where you find seashells and warm golden sand.'
      },
      {
        word: 'DRIFT',
        partOfSpeech: 'verb',
        definition: 'To be carried slowly along by a current of water or air.',
        exampleSentence: 'We watched the driftwood drift peacefully across the bay.',
        kidHint: 'Floating gently wherever the current leads.'
      }
    ],
    // Targets:
    // O C E A N (0..4)
    // C O R A L (5..9)
    // B E A C H (10..14)
    // D R I F T (15..19)
    // Scramble:
    // Swap 0 (O) with 10 (B) -> B C E A N / C O R A L / O E A C H / D R I F T
    // Swap 2 (E) with 7 (R) -> B C R A N / C O E A L / O E A C H / D R I F T
    // Swap 9 (L) with 19 (T) -> B C R A N / C O E A T / O E A C H / D R I F L
    // Swap 12 (A) with 17 (I) -> B C R A N / C O E A T / O E I C H / D R A F L
    initialLetters: [
      'B', 'C', 'R', 'A', 'N',
      'C', 'O', 'E', 'A', 'T',
      'O', 'E', 'I', 'C', 'H',
      'D', 'R', 'A', 'F', 'L'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 10],
      [2, 7],
      [9, 19],
      [12, 17]
    ],
    spatialBand: 4,
    vocabularyBand: 4,
    comfortableMoveRange: [4, 8]
  },

  // TRAILBLAZER 2 (4x5): Majestic Fauna
  {
    id: 'trailblazer-02',
    version: 1,
    title: 'Island Protectors',
    islandId: 'crystal-cavern',
    rows: 4,
    columns: 5,
    targets: ['TIGER', 'EAGLE', 'PANDA', 'OTTER'],
    clues: [
      'Striped big cat that roams jungle paths',
      'Majestic bird of prey soaring on high thermals',
      'Beloved black-and-white bamboo muncher',
      'Playful river mammal that swims on its back'
    ],
    clueIcons: ['🐅', '🦅', '🐼', '🦦'],
    definitions: [
      {
        word: 'TIGER',
        partOfSpeech: 'noun',
        definition: 'A large solitary wild cat with a reddish-orange coat and black stripes.',
        exampleSentence: 'The magnificent tiger moved silently through the tall jungle grass.',
        kidHint: 'Fierce and beautiful with orange fur and dark stripes.'
      },
      {
        word: 'EAGLE',
        partOfSpeech: 'noun',
        definition: 'A large bird of prey with massive hooked bill, sharp eyesight, and broad wings.',
        exampleSentence: 'A golden eagle circled gracefully above the mountain ridge.',
        kidHint: 'Has super sharp eyesight and flies high in the clouds.'
      },
      {
        word: 'PANDA',
        partOfSpeech: 'noun',
        definition: 'A large bear-like mammal with characteristic black-and-white markings that feeds on bamboo.',
        exampleSentence: 'The gentle panda crunched happily on fresh green bamboo shoots.',
        kidHint: 'Black and white cutie that adores eating bamboo all day.'
      },
      {
        word: 'OTTER',
        partOfSpeech: 'noun',
        definition: 'A playful semiaquatic mammal with webbed feet, dense waterproof fur, and a long tail.',
        exampleSentence: 'The river otter floated on its back, cracking a clam shell on a flat stone.',
        kidHint: 'Floats on water and holds paws with friends so they do not drift apart!'
      }
    ],
    // Targets:
    // T I G E R (0..4)
    // E A G L E (5..9)
    // P A N D A (10..14)
    // O T T E R (15..19)
    // Scramble:
    // Swap 0 (T) with 15 (O) -> O I G E R / E A G L E / P A N D A / T T T E R
    // Swap 1 (I) with 6 (A) -> O A G E R / E I G L E / P A N D A / T T T E R
    // Swap 8 (L) with 10 (P) -> O A G E R / E I G P E / L A N D A / T T T E R
    // Swap 3 (E) with 12 (N) -> O A G N R / E I G P E / L A E D A / T T T E R
    initialLetters: [
      'O', 'A', 'G', 'N', 'R',
      'E', 'I', 'G', 'P', 'E',
      'L', 'A', 'E', 'D', 'A',
      'T', 'T', 'T', 'E', 'R'
    ],
    initiallyLockedRows: [],
    solutionSwaps: [
      [0, 15],
      [1, 6],
      [8, 10],
      [3, 12]
    ],
    spatialBand: 4,
    vocabularyBand: 4,
    comfortableMoveRange: [4, 9]
  }
];

export const ISLANDS = [
  {
    id: 'sunny-atoll',
    name: 'Sunny Atoll',
    description: 'A cheerful sun-drenched starter island with calm turquoise waters and friendly animals.',
    icon: '🏝️',
    isFree: true,
    puzzleCount: 4,
    color: '#0d9488'
  },
  {
    id: 'coral-lagoon',
    name: 'Coral Lagoon',
    description: 'Vibrant reefs, playful dolphins, and undersea gardens full of wonders.',
    icon: '🪸',
    isFree: false,
    puzzleCount: 3,
    color: '#0284c7'
  },
  {
    id: 'jungle-canopy',
    name: 'Jungle Canopy',
    description: 'Emerald tree ferns, winding canopy walkways, and mysterious misty ruins.',
    icon: '🌴',
    isFree: false,
    puzzleCount: 2,
    color: '#10b981'
  },
  {
    id: 'crystal-cavern',
    name: 'Crystal Cavern',
    description: 'Glowing amethyst grottos and sparkling mineral pools deep inside island cliffs.',
    icon: '💎',
    isFree: false,
    puzzleCount: 2,
    color: '#8b5cf6'
  },
  {
    id: 'volcano-peak',
    name: 'Volcano Peak',
    description: 'Ancient obsidian steps leading to warm geothermal springs and majestic summit views.',
    icon: '🌋',
    isFree: false,
    puzzleCount: 2,
    color: '#f97316'
  }
];

export const GARDEN_DECORATIONS: Record<string, { id: string; name: string; icon: string; category: string; description: string }> = {
  'sunflower': { id: 'sunflower', name: 'Golden Island Sunflower', icon: '🌻', category: 'flora', description: 'Turns its bright face toward the morning sun.' },
  'palm': { id: 'palm', name: 'Mini Coconut Palm', icon: '🌴', category: 'flora', description: 'Gentle fronds that sway with the tropical trade winds.' },
  'hibiscus': { id: 'hibiscus', name: 'Coral Hibiscus', icon: '🌺', category: 'flora', description: 'A vibrant bloom beloved by island hummingbirds.' },
  'butterfly': { id: 'butterfly', name: 'Rainbow Wing Butterfly', icon: '🦋', category: 'fauna', description: 'Dances playfully among fragrant blossom petals.' },
  'parrot': { id: 'parrot', name: 'Emerald Macaw', icon: '🦜', category: 'fauna', description: 'Chirps friendly greetings from high branches.' },
  'turtle': { id: 'turtle', name: 'Tidepool Sea Turtle', icon: '🐢', category: 'fauna', description: 'Rests peacefully beside the garden fountain.' },
  'lantern': { id: 'lantern', name: 'Bamboo Firefly Lantern', icon: '🏮', category: 'monument', description: 'Glows with a warm amber light when twilight falls.' },
  'fountain': { id: 'fountain', name: 'Carved Coral Fountain', icon: '⛲', category: 'monument', description: 'Bubbles softly with crisp mountain spring water.' },
  'crystal': { id: 'crystal', name: 'Sunlit Geode', icon: '💎', category: 'crystal', description: 'Sparkles in dazzling violet and turquoise hues.' },
  'statue': { id: 'statue', name: 'Friendly Moai Totem', icon: '🗿', category: 'monument', description: 'Stands watch over the island word garden.' }
};
