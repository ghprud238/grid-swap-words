import { Puzzle, WordDefinition } from '../types/puzzle';

// Simple deterministic PRNG (Mulberry32)
export class SeededPRNG {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0;
  }

  // Returns number in [0, 1)
  public next(): number {
    this.state = (this.state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Returns integer in [min, max] inclusive
  public nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  // Pick random element from array
  public pick<T>(arr: T[]): T {
    const idx = Math.floor(this.next() * arr.length);
    return arr[idx];
  }

  // Shuffle array copy deterministically
  public shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}

export function hashStringToSeed(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export interface CuratedWordItem {
  word: string;
  theme: string;
  clue: string;
  clueIcon: string;
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  kidHint: string;
}

// Curated Kid-Safe Word Bank with phonics & reading levels appropriate for 8-12
export const CURATED_WORDS_3: CuratedWordItem[] = [
  // Animals
  { word: 'CAT', theme: 'Animals', clue: 'Furry pet that meows and purrs', clueIcon: '🐱', partOfSpeech: 'noun', definition: 'A small domestic mammal with whiskers and soft fur.', exampleSentence: 'The sleepy cat took a warm nap on the rug.', kidHint: 'Likes curling up in sunny spots!' },
  { word: 'DOG', theme: 'Animals', clue: 'Playful pet that wags its tail', clueIcon: '🐶', partOfSpeech: 'noun', definition: 'A loyal four-legged pet known for barking and fetching.', exampleSentence: 'Our dog dashed excitedly across the grassy park.', kidHint: 'Known as a loyal best friend!' },
  { word: 'FOX', theme: 'Animals', clue: 'Clever wild animal with a bushy tail', clueIcon: '🦊', partOfSpeech: 'noun', definition: 'A smart carnivorous mammal with a pointed snout and reddish fur.', exampleSentence: 'A nimble fox trotted silently through autumn leaves.', kidHint: 'Famous for being clever and quick!' },
  { word: 'OWL', theme: 'Animals', clue: 'Night bird known for saying whoo', clueIcon: '🦉', partOfSpeech: 'noun', definition: 'A nocturnal bird of prey with large eyes and silent wings.', exampleSentence: 'The wise owl hooted gently from an oak branch.', kidHint: 'Turns its head almost all the way around!' },
  { word: 'BEE', theme: 'Garden', clue: 'Striped flyer making sweet honey', clueIcon: '🐝', partOfSpeech: 'noun', definition: 'A flying insect that gathers nectar and makes honeycomb.', exampleSentence: 'A fuzzy bee hovered over the clover blossom.', kidHint: 'Yellow and black striped pollinator!' },
  { word: 'ANT', theme: 'Garden', clue: 'Tiny insect carrying heavy leaves', clueIcon: '🐜', partOfSpeech: 'noun', definition: 'A small insect that lives in big underground colonies.', exampleSentence: 'The little ant lifted a crumb twice its size.', kidHint: 'Super strong team worker!' },
  { word: 'FLY', theme: 'Garden', clue: 'Quick winged bug zipping around', clueIcon: '🪰', partOfSpeech: 'noun', definition: 'A small winged insect with remarkable aerial speed.', exampleSentence: 'The swift fly darted across the garden patio.', kidHint: 'Has multifaceted eyes and two wings!' },
  { word: 'PIG', theme: 'Farm', clue: 'Pink farm animal that loves mud', clueIcon: '🐷', partOfSpeech: 'noun', definition: 'A stout farm animal with a curly tail and flat snout.', exampleSentence: 'The playful pig splashed happily in cool mud.', kidHint: 'Says oink and has a curly tail!' },
  { word: 'COW', theme: 'Farm', clue: 'Gentle grazer giving fresh milk', clueIcon: '🐮', partOfSpeech: 'noun', definition: 'A domesticated bovine animal that eats grass.', exampleSentence: 'The dairy cow chewed clover in the sunny meadow.', kidHint: 'Says moo in the pasture!' },
  { word: 'HEN', theme: 'Farm', clue: 'Feathered bird that lays eggs', clueIcon: '🐔', partOfSpeech: 'noun', definition: 'A female bird, especially a domestic chicken.', exampleSentence: 'The speckled hen clucked beside the barn.', kidHint: 'Wakes up early on the farm!' },
  // Nature & Weather
  { word: 'SUN', theme: 'Sky', clue: 'Bright star lighting up our day', clueIcon: '☀️', partOfSpeech: 'noun', definition: 'The radiant star that illuminates and warms Earth.', exampleSentence: 'The morning sun peeked over the ocean horizon.', kidHint: 'Rises in the east every day!' },
  { word: 'SKY', theme: 'Sky', clue: 'Great blue dome above our heads', clueIcon: '🌌', partOfSpeech: 'noun', definition: 'The atmosphere visible from the surface of the earth.', exampleSentence: 'Fluffy white clouds drifted in the blue sky.', kidHint: 'Filled with stars at night!' },
  { word: 'FOG', theme: 'Sky', clue: 'Thick mist resting on the ground', clueIcon: '🌫️', partOfSpeech: 'noun', definition: 'A cloud of tiny water droplets hanging low to the ground.', exampleSentence: 'Morning fog shrouded the silent harbor boats.', kidHint: 'Feels like walking through a cloud!' },
  { word: 'SEA', theme: 'Ocean', clue: 'Vast blue body of salty water', clueIcon: '🌊', partOfSpeech: 'noun', definition: 'A huge continuous expanse of saltwater on Earth.', exampleSentence: 'Dolphins leaped gracefully over the open sea.', kidHint: 'Covers over 70 percent of our planet!' },
  { word: 'BAY', theme: 'Ocean', clue: 'Curving coastal inlet with calm water', clueIcon: '🏝️', partOfSpeech: 'noun', definition: 'A broad inlet of the sea where land curves inward.', exampleSentence: 'Sailboats anchored safely inside the quiet bay.', kidHint: 'Sheltered from stormy open ocean waves!' },
  { word: 'OAR', theme: 'Ocean', clue: 'Wooden paddle used to row boats', clueIcon: '🛶', partOfSpeech: 'noun', definition: 'A long pole with a flat blade used to row a boat.', exampleSentence: 'He dipped the wooden oar smoothly into the water.', kidHint: 'Dip and pull to glide through the water!' },
  // Items & Music
  { word: 'HAT', theme: 'Items', clue: 'Worn on your head for sun shade', clueIcon: '👒', partOfSpeech: 'noun', definition: 'A shaped covering for the head worn for warmth or shade.', exampleSentence: 'She adjusted her straw hat against the sunshine.', kidHint: 'Great for protecting your face at the beach!' },
  { word: 'CAP', theme: 'Items', clue: 'Snug headwear with a front visor', clueIcon: '🧢', partOfSpeech: 'noun', definition: 'A close-fitting hat, often with a brim for baseball.', exampleSentence: 'The pitcher tilted his cap before throwing the ball.', kidHint: 'Baseball players wear this on the field!' },
  { word: 'JAM', theme: 'Music', clue: 'Playing fun music with friends', clueIcon: '🎸', partOfSpeech: 'verb', definition: 'To improvise and play music rhythmically together.', exampleSentence: 'The guitarists jammed around the beach fire.', kidHint: 'Making cheerful sounds together!' },
  { word: 'TAP', theme: 'Music', clue: 'Rhythmic strike with toes or hands', clueIcon: '👞', partOfSpeech: 'verb', definition: 'To strike lightly with a quick rhythmic sound.', exampleSentence: 'She tapped her toes in time with the song.', kidHint: 'A lively dance with clicking shoes!' },
  { word: 'BOX', theme: 'Items', clue: 'Square container holding treasures', clueIcon: '📦', partOfSpeech: 'noun', definition: 'A rigid rectangular container with flat sides.', exampleSentence: 'We unlocked the wooden box to find shiny shells.', kidHint: 'Great for storing art supplies!' }
];

export const CURATED_WORDS_4: CuratedWordItem[] = [
  // Animals
  { word: 'LION', theme: 'Animals', clue: 'King of savannah with a grand mane', clueIcon: '🦁', partOfSpeech: 'noun', definition: 'A large, powerful cat that lives in family prides.', exampleSentence: 'The majestic lion rested beneath the shady acacia.', kidHint: 'Has an impressive roar heard miles away!' },
  { word: 'BEAR', theme: 'Animals', clue: 'Fuzzy mammal loving berries and honey', clueIcon: '🐻', partOfSpeech: 'noun', definition: 'A heavy mammal with thick fur, claws, and sharp senses.', exampleSentence: 'The brown bear fished for salmon in the river.', kidHint: 'Snuggles in a den for winter hibernation!' },
  { word: 'WOLF', theme: 'Animals', clue: 'Wild canine howling at full moon', clueIcon: '🐺', partOfSpeech: 'noun', definition: 'A wild canine that hunts and travels in loyal packs.', exampleSentence: 'A gray wolf howled from the rocky cliff top.', kidHint: 'Communicates across great distances by howling!' },
  { word: 'DEER', theme: 'Animals', clue: 'Graceful forest grazer with antlers', clueIcon: '🦌', partOfSpeech: 'noun', definition: 'A hoofed forest animal whose males grow antlers.', exampleSentence: 'A shy deer nibbled ferns along the quiet trail.', kidHint: 'Moves silently on light, swift hooves!' },
  { word: 'FROG', theme: 'Animals', clue: 'Bouncy green amphibian in ponds', clueIcon: '🐸', partOfSpeech: 'noun', definition: 'A tailless amphibian with long hind legs for leaping.', exampleSentence: 'The green frog leaped from lily pad to lily pad.', kidHint: 'Starts life as a swimming tadpole!' },
  { word: 'DUCK', theme: 'Animals', clue: 'Water bird with webbed paddle feet', clueIcon: '🦆', partOfSpeech: 'noun', definition: 'A swimming water bird with a broad bill and webbed feet.', exampleSentence: 'A family of ducks glided across the pond.', kidHint: 'Has waterproof feathers and says quack!' },
  { word: 'BIRD', theme: 'Animals', clue: 'Winged creature singing in trees', clueIcon: '🐦', partOfSpeech: 'noun', definition: 'A warm-blooded feathered vertebrate with wings.', exampleSentence: 'A bright bluebird sang sweetly at dawn.', kidHint: 'Builds cozy nests high in branches!' },
  { word: 'FISH', theme: 'Animals', clue: 'Scaly swimmer breathing with gills', clueIcon: '🐟', partOfSpeech: 'noun', definition: 'A limbless cold-blooded animal with gills and fins.', exampleSentence: 'A school of colorful fish swam over the coral.', kidHint: 'Swims gracefully underwater without lungs!' },
  // Nature & Flora
  { word: 'TREE', theme: 'Nature', clue: 'Tall woody plant with leafy branches', clueIcon: '🌳', partOfSpeech: 'noun', definition: 'A perennial plant with a woody trunk and crown of leaves.', exampleSentence: 'We built a birdhouse in the big oak tree.', kidHint: 'Provides oxygen, shade, and home for critters!' },
  { word: 'LEAF', theme: 'Nature', clue: 'Flat green plant organ catching sun', clueIcon: '🍃', partOfSpeech: 'noun', definition: 'A green flattened structure of a plant making food from sun.', exampleSentence: 'A glossy green leaf caught droplets of dew.', kidHint: 'Turns fiery red and yellow in autumn!' },
  { word: 'ROOT', theme: 'Nature', clue: 'Underground anchor drinking soil water', clueIcon: '🌱', partOfSpeech: 'noun', definition: 'The underground part of a plant that absorbs nutrients.', exampleSentence: 'Deep roots held the sturdy palm in the storm.', kidHint: 'Hidden beneath the ground feeding the plant!' },
  { word: 'SEED', theme: 'Nature', clue: 'Small grain that sprouts into a plant', clueIcon: '🌰', partOfSpeech: 'noun', definition: 'A flowering plant unit capable of sprouting into new life.', exampleSentence: 'Maya planted a sunflower seed in the garden pot.', kidHint: 'Add water and sunshine to watch it sprout!' },
  { word: 'ROSE', theme: 'Nature', clue: 'Fragrant flower with velvety petals', clueIcon: '🌹', partOfSpeech: 'noun', definition: 'A prickly bush with beautiful sweet-smelling blossoms.', exampleSentence: 'The crimson rose bloomed in the garden corner.', kidHint: 'Has soft petals and protective thorns!' },
  { word: 'FERN', theme: 'Nature', clue: 'Feathery green forest floor plant', clueIcon: '🌿', partOfSpeech: 'noun', definition: 'A flowerless plant with feathery fronds thriving in shade.', exampleSentence: 'Lush ferns lined the misty forest path.', kidHint: 'One of Earth’s oldest green plants!' },
  // Atmosphere & Travel
  { word: 'WIND', theme: 'Weather', clue: 'Moving breeze rustling tree leaves', clueIcon: '💨', partOfSpeech: 'noun', definition: 'The natural movement of air across the earth.', exampleSentence: 'The playful wind sent the kite soaring high.', kidHint: 'You feel it cooling your cheeks!' },
  { word: 'RAIN', theme: 'Weather', clue: 'Water drops falling from clouds', clueIcon: '🌧️', partOfSpeech: 'noun', definition: 'Condensed atmospheric moisture falling in drops.', exampleSentence: 'Rain created glistening puddles for splashing.', kidHint: 'Brings rainbows when sunlight shines through!' },
  { word: 'SNOW', theme: 'Weather', clue: 'Frozen white crystalline ice flakes', clueIcon: '❄️', partOfSpeech: 'noun', definition: 'Frozen atmospheric vapor falling as soft white crystals.', exampleSentence: 'We built a snowman in the fresh powdery snow.', kidHint: 'Every single snowflake has a unique pattern!' },
  { word: 'MIST', theme: 'Weather', clue: 'Low quiet vapor hovering near grass', clueIcon: '🌫️', partOfSpeech: 'noun', definition: 'Tiny water droplets suspended in air near the earth.', exampleSentence: 'A silvery mist covered the quiet morning pond.', kidHint: 'Gentle moisture in cool mornings!' },
  { word: 'ECHO', theme: 'Sound', clue: 'Sound bouncing back from a canyon', clueIcon: '🗣️', partOfSpeech: 'noun', definition: 'The reflection of sound waves back from a surface.', exampleSentence: 'Her shout produced a clear echo across the canyon.', kidHint: 'You call out and it answers right back!' },
  { word: 'DUSK', theme: 'Sky', clue: 'Evening twilight just before dark', clueIcon: '🌆', partOfSpeech: 'noun', definition: 'The darker period of twilight before nightfall.', exampleSentence: 'Fireflies began dancing as dusk arrived.', kidHint: 'When day waves goodbye to night!' },
  { word: 'DAWN', theme: 'Sky', clue: 'First golden light of the new morning', clueIcon: '🌅', partOfSpeech: 'noun', definition: 'The very first appearance of daylight in the east.', exampleSentence: 'Birds chirped merrily at the crack of dawn.', kidHint: 'The fresh start of an exciting new day!' },
  { word: 'PATH', theme: 'Journey', clue: 'Worn trail guided through the woods', clueIcon: '🛤️', partOfSpeech: 'noun', definition: 'A track laid down or beaten by footsteps.', exampleSentence: 'We followed the cobblestone path to the pond.', kidHint: 'Guides hikers on their adventures!' },
  { word: 'TREK', theme: 'Journey', clue: 'Long adventurous journey on foot', clueIcon: '🥾', partOfSpeech: 'noun', definition: 'An arduous or exciting journey made on foot.', exampleSentence: 'Our mountain trek led to a breathtaking view.', kidHint: 'Lacing up your boots for a great walk!' },
  { word: 'CAMP', theme: 'Journey', clue: 'Cozy outdoor shelter with tents', clueIcon: '⛺', partOfSpeech: 'noun', definition: 'A campsite with tents where travelers sleep outdoors.', exampleSentence: 'We toasted marshmallows at the forest camp.', kidHint: 'Sleeping under starlight in a tent!' },
  { word: 'HIKE', theme: 'Journey', clue: 'Vigorous walk along country trails', clueIcon: '🌲', partOfSpeech: 'noun', definition: 'A long invigorating walk for pleasure or exercise.', exampleSentence: 'We packed fruit and water for our nature hike.', kidHint: 'Exploring woods and climbing hills!' },
  { word: 'BOAT', theme: 'Water', clue: 'Watercraft gliding over gentle waves', clueIcon: '⛵', partOfSpeech: 'noun', definition: 'A vessel designed for navigating on water.', exampleSentence: 'The wooden boat sailed smoothly across the bay.', kidHint: 'Floats on water and carries passengers!' },
  { word: 'SAIL', theme: 'Water', clue: 'Fabric sheet catching ocean wind', clueIcon: '🧭', partOfSpeech: 'noun', definition: 'A canvas sheet that catches wind to propel a vessel.', exampleSentence: 'The sailor raised the crisp white sail.', kidHint: 'Puffs up with wind to push a boat forward!' },
  { word: 'DOCK', theme: 'Water', clue: 'Wooden pier where boats tie up', clueIcon: '⚓', partOfSpeech: 'noun', definition: 'A wooden platform along the shoreline for vessels.', exampleSentence: 'We secured the kayak to the wooden dock.', kidHint: 'Where boats take a rest near the shore!' },
  { word: 'WAVE', theme: 'Water', clue: 'Curling ridge of ocean water rolling in', clueIcon: '🌊', partOfSpeech: 'noun', definition: 'A rolling crest of water moving across the sea surface.', exampleSentence: 'Surfers rode the crest of the turquoise wave.', kidHint: 'Rolls onto the beach and fizzes with foam!' }
];

export const CURATED_WORDS_5: CuratedWordItem[] = [
  { word: 'OCEAN', theme: 'Ocean', clue: 'Vast continuous body of salt water', clueIcon: '🌊', partOfSpeech: 'noun', definition: 'The huge body of saltwater that covers most of Earth.', exampleSentence: 'Whales migrate across the Pacific Ocean.', kidHint: 'Earth’s largest natural water wonderland!' },
  { word: 'CORAL', theme: 'Ocean', clue: 'Vibrant living reef built by tiny polyps', clueIcon: '🪸', partOfSpeech: 'noun', definition: 'Marine invertebrates that build colorful calcium reefs.', exampleSentence: 'Clownfish hid safely in the purple coral.', kidHint: 'Forms vibrant underwater cities for fish!' },
  { word: 'BEACH', theme: 'Ocean', clue: 'Sandy shore where waves meet land', clueIcon: '🏖️', partOfSpeech: 'noun', definition: 'A sandy or pebbled strip of land along the shoreline.', exampleSentence: 'We built a tall sandcastle on the sunny beach.', kidHint: 'Full of shells, sandcastles, and sunshine!' },
  { word: 'DRIFT', theme: 'Ocean', clue: 'Floating gently with water currents', clueIcon: '🪵', partOfSpeech: 'verb', definition: 'To be carried slowly along by a current of water or air.', exampleSentence: 'A piece of driftwood drifted calmly to the shore.', kidHint: 'Bobbing gently wherever the current goes!' },
  { word: 'TIGER', theme: 'Wild', clue: 'Striped jungle cat with amber eyes', clueIcon: '🐅', partOfSpeech: 'noun', definition: 'A large wild cat with a reddish-orange coat and dark stripes.', exampleSentence: 'The tiger crept silently through the bamboo grove.', kidHint: 'Strong swimmer with unique striped coat!' },
  { word: 'EAGLE', theme: 'Wild', clue: 'Majestic bird soaring high in the sky', clueIcon: '🦅', partOfSpeech: 'noun', definition: 'A large bird of prey with keen eyesight and broad wings.', exampleSentence: 'A golden eagle soared above the mountain peaks.', kidHint: 'Can spot tiny fish from high up in clouds!' },
  { word: 'PANDA', theme: 'Wild', clue: 'Black and white bear munching bamboo', clueIcon: '🐼', partOfSpeech: 'noun', definition: 'A large bear with distinctive black-and-white markings.', exampleSentence: 'The cheerful panda crunched on fresh bamboo shoots.', kidHint: 'Adores eating crisp bamboo all day long!' },
  { word: 'OTTER', theme: 'Wild', clue: 'Playful water mammal floating on back', clueIcon: '🦦', partOfSpeech: 'noun', definition: 'A playful aquatic mammal with dense fur and webbed feet.', exampleSentence: 'The sea otter held paws with a friend while napping.', kidHint: 'Holds hands with friends so they do not drift away!' }
];

export class ProceduralPuzzleGenerator {
  /**
   * Generates a fully verified, solvable puzzle for a given UTC date and division.
   */
  public static generateDailyPuzzle(dateString: string, division: 'Sprout' | 'Explorer' | 'Builder'): Puzzle {
    const seed = hashStringToSeed(`${dateString}:${division}:v2`);
    const prng = new SeededPRNG(seed);

    let rows = 3;
    let columns = 3;
    let pool = CURATED_WORDS_3;
    let targetSwapCount = 2;
    let spatialBand: 1 | 2 | 3 | 4 = 1;

    if (division === 'Explorer') {
      rows = 4;
      columns = 4;
      pool = CURATED_WORDS_4;
      targetSwapCount = 3;
      spatialBand = 2;
    } else if (division === 'Builder') {
      rows = 4;
      columns = 4;
      pool = CURATED_WORDS_4;
      targetSwapCount = 4;
      spatialBand = 3;
    }

    // Pick unique target words
    const shuffledPool = prng.shuffle(pool);
    const selectedItems = shuffledPool.slice(0, rows);

    const targets = selectedItems.map(item => item.word);
    const clues = selectedItems.map(item => item.clue);
    const clueIcons = selectedItems.map(item => item.clueIcon);
    const definitions: WordDefinition[] = selectedItems.map(item => ({
      word: item.word,
      partOfSpeech: item.partOfSpeech,
      definition: item.definition,
      exampleSentence: item.exampleSentence,
      kidHint: item.kidHint
    }));

    // Generate Solved Letters
    const solvedLetters = targets.join('').split('');
    const totalTiles = rows * columns;

    // Scramble: apply K legal cross-row swaps
    // We try several scramble seeds until we ensure:
    // 1. No row is already solved at start
    // 2. Exact reverse solution is recorded
    let bestScramble: { initialLetters: string[]; solutionSwaps: [number, number][] } | null = null;

    for (let attempt = 0; attempt < 50; attempt++) {
      const working = [...solvedLetters];
      const recordedSwaps: [number, number][] = [];

      for (let s = 0; s < targetSwapCount; s++) {
        // Pick row A and row B (different rows)
        const rowA = prng.nextInt(0, rows - 1);
        let rowB = prng.nextInt(0, rows - 1);
        if (rowB === rowA) {
          rowB = (rowA + 1) % rows;
        }

        const colA = prng.nextInt(0, columns - 1);
        const colB = prng.nextInt(0, columns - 1);

        const idxA = rowA * columns + colA;
        const idxB = rowB * columns + colB;

        // Ensure we are swapping different letters
        if (working[idxA] !== working[idxB]) {
          const tmp = working[idxA];
          working[idxA] = working[idxB];
          working[idxB] = tmp;

          // The reverse solution swap is [idxA, idxB]
          recordedSwaps.unshift([idxA, idxB]);
        }
      }

      // Check that NO row starts solved
      let hasPrematureSolvedRow = false;
      for (let r = 0; r < rows; r++) {
        const rowWord = working.slice(r * columns, (r + 1) * columns).join('');
        if (rowWord === targets[r]) {
          hasPrematureSolvedRow = true;
          break;
        }
      }

      if (!hasPrematureSolvedRow && recordedSwaps.length >= 2) {
        bestScramble = {
          initialLetters: working,
          solutionSwaps: recordedSwaps
        };
        break;
      }
    }

    // Fallback if random attempts were unlucky: deterministic alternating row swap
    if (!bestScramble) {
      const working = [...solvedLetters];
      const s1: [number, number] = [1, columns + 1];
      const tmp = working[s1[0]];
      working[s1[0]] = working[s1[1]];
      working[s1[1]] = tmp;

      const s2: [number, number] = [2, (rows - 1) * columns + 2];
      const tmp2 = working[s2[0]];
      working[s2[0]] = working[s2[1]];
      working[s2[1]] = tmp2;

      bestScramble = {
        initialLetters: working,
        solutionSwaps: [s1, s2]
      };
    }

    const minMoves = bestScramble.solutionSwaps.length;
    const maxMoves = minMoves + 3;

    return {
      id: `daily-${dateString}-${division.toLowerCase()}`,
      version: 2,
      title: `${selectedItems[0].theme} Expedition`,
      islandId: 'daily-expedition',
      rows,
      columns,
      targets,
      clues,
      clueIcons,
      definitions,
      initialLetters: bestScramble.initialLetters,
      initiallyLockedRows: [],
      solutionSwaps: bestScramble.solutionSwaps,
      spatialBand,
      vocabularyBand: spatialBand,
      comfortableMoveRange: [minMoves, maxMoves]
    };
  }
}
