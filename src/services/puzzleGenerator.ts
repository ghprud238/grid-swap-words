import type { Puzzle, WordDefinition } from '../types/puzzle';

// Deterministic PRNG (Mulberry32)
export class SeededPRNG {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0;
  }

  public next(): number {
    this.state = (this.state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  public nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  public pick<T>(arr: T[]): T {
    const idx = Math.floor(this.next() * arr.length);
    return arr[idx];
  }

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
  clue: string; // Text clue only — NO giveaway icons!
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  kidHint: string;
}

// 3-LETTER WORDS (Text clues without visual giveaways)
export const CURATED_WORDS_3: CuratedWordItem[] = [
  { word: 'CAT', theme: 'Animals', clue: 'Furry feline pet that purrs and catches mice', partOfSpeech: 'noun', definition: 'A small domestic mammal with soft fur, sharp whiskers, and retractable claws.', exampleSentence: 'The sleepy cat curled up on the sunny rug.', kidHint: 'Likes chasing string and curling in sunbeams!' },
  { word: 'DOG', theme: 'Animals', clue: 'Loyal four-legged companion known for wagging its tail', partOfSpeech: 'noun', definition: 'A domesticated canine mammal loved as a faithful companion.', exampleSentence: 'Our dog dashed across the open park to catch the ball.', kidHint: 'Known as a human’s most loyal best friend!' },
  { word: 'FOX', theme: 'Animals', clue: 'Clever wild animal with rusty fur and a bushy tail', partOfSpeech: 'noun', definition: 'A cunning wild mammal with a pointed muzzle and reddish coat.', exampleSentence: 'A nimble fox trotted silently through the fallen leaves.', kidHint: 'Famous in fables for its quick wit and cleverness!' },
  { word: 'OWL', theme: 'Animals', clue: 'Nocturnal bird of prey that hunts silently at night', partOfSpeech: 'noun', definition: 'A bird with large forward-facing eyes that hunts in twilight.', exampleSentence: 'The wise owl perched silently on an oak branch.', kidHint: 'Can rotate its head nearly all the way around!' },
  { word: 'BEE', theme: 'Nature', clue: 'Striped flying pollinator that gathers sweet nectar', partOfSpeech: 'noun', definition: 'A winged insect that makes honey and lives in a structured hive.', exampleSentence: 'A fuzzy bee buzzed from blossom to blossom.', kidHint: 'Yellow and black striped flyer that helps plants grow!' },
  { word: 'ANT', theme: 'Nature', clue: 'Tiny hardworking insect that lives in underground colonies', partOfSpeech: 'noun', definition: 'A social insect known for building elaborate subterranean tunnels.', exampleSentence: 'The tiny ant lifted a crumb many times its own weight.', kidHint: 'Can carry objects up to fifty times its body weight!' },
  { word: 'SUN', theme: 'Sky', clue: 'The radiant star that illuminates and warms our planet', partOfSpeech: 'noun', definition: 'The massive glowing celestial body at the center of our solar system.', exampleSentence: 'The morning sun rose warmly above the horizon.', kidHint: 'Rises in the east and sets in the west!' },
  { word: 'SKY', theme: 'Sky', clue: 'The vast atmospheric expanse visible above our heads', partOfSpeech: 'noun', definition: 'The region of the atmosphere surrounding the earth.', exampleSentence: 'Fluffy white clouds drifted slowly across the azure sky.', kidHint: 'Fills with brilliant constellations at night!' },
  { word: 'FOG', theme: 'Sky', clue: 'A dense mist of water droplets hovering near the ground', partOfSpeech: 'noun', definition: 'A thick cloud of moisture suspended close to the earth’s surface.', exampleSentence: 'Morning fog shrouded the silent coastal bay.', kidHint: 'Makes everything look mysterious and soft!' },
  { word: 'SEA', theme: 'Water', clue: 'A vast expanse of continuous saltwater on the globe', partOfSpeech: 'noun', definition: 'A large interconnected body of salty water covering earth.', exampleSentence: 'Dolphins leaped gracefully over the open sea.', kidHint: 'Covers more than seventy percent of our planet!' },
  { word: 'BAY', theme: 'Water', clue: 'A calm coastal inlet where land curves gently inward', partOfSpeech: 'noun', definition: 'A sheltered indentation of the shoreline where boats anchor.', exampleSentence: 'Fishing boats rested safely inside the emerald bay.', kidHint: 'Protected from rough open ocean waves!' },
  { word: 'OAR', theme: 'Water', clue: 'A wooden paddle used to row and propel small boats', partOfSpeech: 'noun', definition: 'A long pole with a flat wooden blade used in rowing.', exampleSentence: 'The rower dipped the wooden oar smoothly into the water.', kidHint: 'Used in pairs to glide canoes and rowboats forward!' },
  { word: 'HAT', theme: 'Items', clue: 'Shaped headwear worn for shade or style', partOfSpeech: 'noun', definition: 'A covering for the head with a brim or crown.', exampleSentence: 'She adjusted her straw hat against the midday sun.', kidHint: 'Keeps sunshine off your forehead and cheeks!' },
  { word: 'CAP', theme: 'Items', clue: 'Snug-fitting hat with a front visor used in baseball', partOfSpeech: 'noun', definition: 'A close-fitting head covering, typically with a peak.', exampleSentence: 'The pitcher tilted his cap before throwing the strike.', kidHint: 'Athletes wear this with their team logo!' },
  { word: 'JAM', theme: 'Music', clue: 'To play music together informally with friends', partOfSpeech: 'verb', definition: 'To improvise music spontaneously in a group.', exampleSentence: 'The musicians jammed together around the evening campfire.', kidHint: 'Making rhythmic tunes just for the fun of playing!' },
  { word: 'TAP', theme: 'Music', clue: 'To strike a surface lightly with rhythmic sound', partOfSpeech: 'verb', definition: 'A light rhythmic percussion sound made by feet or hands.', exampleSentence: 'He tapped his toes in time with the lively rhythm.', kidHint: 'A lively style of dance using clicking metal shoes!' },
  { word: 'BOX', theme: 'Items', clue: 'A rigid rectangular container for storing treasures', partOfSpeech: 'noun', definition: 'A container with flat sides and a lid or opening.', exampleSentence: 'We unlocked the wooden box to discover old island maps.', kidHint: 'Made of wood, cardboard, or metal!' },
  { word: 'ICE', theme: 'Nature', clue: 'Water frozen solid into crystal-clear cold blocks', partOfSpeech: 'noun', definition: 'Water frozen into the solid state at low temperature.', exampleSentence: 'Glaciers of ancient ice carved deep mountain valleys.', kidHint: 'Melts into liquid water when warm sunshine hits!' },
  { word: 'GEM', theme: 'Nature', clue: 'A rare precious mineral crystal cut and polished', partOfSpeech: 'noun', definition: 'A precious stone valued for beauty, rarity, and luster.', exampleSentence: 'The sparkling emerald gem glowed under the light.', kidHint: 'Rubies, sapphires, and diamonds are examples!' },
  { word: 'NUT', theme: 'Nature', clue: 'A hard-shelled dry seed from forest trees', partOfSpeech: 'noun', definition: 'A fruit consisting of a hard shell enclosing an edible kernel.', exampleSentence: 'A squirrel buried an acorn nut beneath the tree roots.', kidHint: 'Forest critters store these for chilly winters!' }
];

// 4-LETTER WORDS (Text clues without visual giveaways)
export const CURATED_WORDS_4: CuratedWordItem[] = [
  { word: 'LION', theme: 'Animals', clue: 'Majestic savannah predator known as king of beasts', partOfSpeech: 'noun', definition: 'A large feline carnivore of Africa living in family prides.', exampleSentence: 'The golden lion rested beneath the shady acacia.', kidHint: 'Has an imposing golden mane and a mighty roar!' },
  { word: 'BEAR', theme: 'Animals', clue: 'Heavy forest mammal with thick fur that loves honey', partOfSpeech: 'noun', definition: 'A large robust mammal with strong claws and sharp senses.', exampleSentence: 'The brown bear fished for salmon in the rushing stream.', kidHint: 'Hibernates in a cozy den throughout freezing winter!' },
  { word: 'WOLF', theme: 'Animals', clue: 'Wild canine that travels and hunts in cooperative packs', partOfSpeech: 'noun', definition: 'A predatory wild canine that communicates by howling.', exampleSentence: 'A gray wolf howled from the moonlit ridge.', kidHint: 'Can communicate with packmates across miles!' },
  { word: 'DEER', theme: 'Animals', clue: 'Graceful forest grazer whose males grow branching antlers', partOfSpeech: 'noun', definition: 'A hoofed ruminant mammal known for swift, nimble movement.', exampleSentence: 'A gentle deer stepped softly through the quiet moss.', kidHint: 'Has light hooves and leaps over fallen branches!' },
  { word: 'FROG', theme: 'Animals', clue: 'Amphibian with powerful back legs for leaping into ponds', partOfSpeech: 'noun', definition: 'A tailless moist-skinned amphibian with webbed feet.', exampleSentence: 'The green frog hopped from one lily pad to another.', kidHint: 'Starts life swimming as a tiny tadpole!' },
  { word: 'BIRD', theme: 'Animals', clue: 'Feathered creature with wings that sings at daybreak', partOfSpeech: 'noun', definition: 'A warm-blooded egg-laying vertebrate with feathers and wings.', exampleSentence: 'A robin perched on a high branch and sang a sweet melody.', kidHint: 'Constructs cozy woven nests to protect its eggs!' },
  { word: 'FISH', theme: 'Animals', clue: 'Scaly aquatic animal that breathes oxygen through gills', partOfSpeech: 'noun', definition: 'A limbless cold-blooded creature living underwater.', exampleSentence: 'A school of silvery fish darted through the reef.', kidHint: 'Uses streamlined fins to navigate underwater currents!' },
  { word: 'TREE', theme: 'Nature', clue: 'Perennial woody plant with a tall trunk and leafy canopy', partOfSpeech: 'noun', definition: 'A tall plant with an elongated wooden stem and branches.', exampleSentence: 'The ancient cedar tree stood tall for two centuries.', kidHint: 'Provides fresh oxygen, shade, and woodland homes!' },
  { word: 'LEAF', theme: 'Nature', clue: 'Green foliage blade that absorbs sunlight for photosynthesis', partOfSpeech: 'noun', definition: 'A flat green organ of a plant that captures light.', exampleSentence: 'A glossy green leaf caught early morning raindrops.', kidHint: 'Transforms golden and crimson as seasons change!' },
  { word: 'ROOT', theme: 'Nature', clue: 'Underground anchor that draws moisture from the soil', partOfSpeech: 'noun', definition: 'The descending axis of a plant absorbing water and minerals.', exampleSentence: 'Strong roots kept the tree upright during the heavy storm.', kidHint: 'Spreads silently beneath the ground to feed the plant!' },
  { word: 'SEED', theme: 'Nature', clue: 'Small grain capable of germinating into a full plant', partOfSpeech: 'noun', definition: 'The reproductive unit of a flowering plant.', exampleSentence: 'The farmer planted sunflower seeds in fertile soil.', kidHint: 'Needs only soil, water, and warm sunlight to sprout!' },
  { word: 'WIND', theme: 'Weather', clue: 'Natural rushing current of air sweeping across the landscape', partOfSpeech: 'noun', definition: 'The perceptible natural movement of the air.', exampleSentence: 'A crisp autumn wind swept dried leaves across the meadow.', kidHint: 'Invisible, but you can feel it and see branches sway!' },
  { word: 'RAIN', theme: 'Weather', clue: 'Liquid water droplets falling from heavy gray clouds', partOfSpeech: 'noun', definition: 'Condensed atmospheric moisture that descends in drops.', exampleSentence: 'Gentle rain watered the thirsty island gardens.', kidHint: 'Brings vibrant rainbows when sunshine breaks through!' },
  { word: 'SNOW', theme: 'Weather', clue: 'Precipitation falling as delicate white frozen crystals', partOfSpeech: 'noun', definition: 'Atmospheric water vapor frozen into hexagonal ice crystals.', exampleSentence: 'Fresh powdery snow blanketed the mountain slopes.', kidHint: 'No two individual snowflakes have the exact same shape!' },
  { word: 'MIST', theme: 'Weather', clue: 'Fine haze of water vapor hanging low over water or fields', partOfSpeech: 'noun', definition: 'A cloud of tiny water droplets suspended near the ground.', exampleSentence: 'A tranquil silvery mist floated above the lake at dawn.', kidHint: 'Like walking through a cool, silent cloud!' },
  { word: 'ECHO', theme: 'Sound', clue: 'Sound wave that reflects and repeats back from distant walls', partOfSpeech: 'noun', definition: 'A sound caused by the reflection of sound waves.', exampleSentence: 'Her shout produced a clear repeating echo across the valley.', kidHint: 'You call out a word and hear it bounce back!' },
  { word: 'DUSK', theme: 'Sky', clue: 'The dim twilight hour between sunset and complete dark', partOfSpeech: 'noun', definition: 'The darker period of twilight just before nightfall.', exampleSentence: 'Fireflies began to glow warmly as dusk approached.', kidHint: 'The golden transition from daytime to starry night!' },
  { word: 'DAWN', theme: 'Sky', clue: 'The very first glimmer of light appearing before sunrise', partOfSpeech: 'noun', definition: 'The first appearance of daylight in the eastern sky.', exampleSentence: 'Roosters announced the arrival of dawn across the valley.', kidHint: 'Marks the fresh, bright start of a brand new day!' },
  { word: 'PATH', theme: 'Travel', clue: 'A worn track trodden down by travelers through nature', partOfSpeech: 'noun', definition: 'A route or trail formed by the passage of people or animals.', exampleSentence: 'We walked along the stone path through the pine woods.', kidHint: 'Guides exploratory hikers through wilderness trails!' },
  { word: 'TREK', theme: 'Travel', clue: 'An arduous long-distance expedition undertaken on foot', partOfSpeech: 'noun', definition: 'A challenging, adventurous journey on foot over rugged land.', exampleSentence: 'The mountain trek rewarded the hikers with a panoramic view.', kidHint: 'Lacing up sturdy boots for an outdoor expedition!' },
  { word: 'CAMP', theme: 'Travel', clue: 'Outdoor shelter where adventurers sleep in cozy tents', partOfSpeech: 'noun', definition: 'A place with tents or huts where travelers sleep outdoors.', exampleSentence: 'We gathered around the fire at our peaceful mountain camp.', kidHint: 'Sleeping under twinkling stars with a warm sleeping bag!' },
  { word: 'HIKE', theme: 'Travel', clue: 'An invigorating cross-country walk along scenic trails', partOfSpeech: 'noun', definition: 'A long walk through nature taken for pleasure or exercise.', exampleSentence: 'They packed trail mix and canteens for an afternoon hike.', kidHint: 'Climbing scenic trails to reach breathtaking summits!' },
  { word: 'BOAT', theme: 'Water', clue: 'Small watercraft designed for traveling on lakes and rivers', partOfSpeech: 'noun', definition: 'A vessel for traveling on water propelled by oars, sails, or motor.', exampleSentence: 'The wooden boat floated serenely across the harbor.', kidHint: 'Keeps voyagers dry while gliding across water!' },
  { word: 'SAIL', theme: 'Water', clue: 'Large fabric sheet spread to harness ocean breezes', partOfSpeech: 'noun', definition: 'A piece of heavy canvas that catches wind to move a boat.', exampleSentence: 'The mariner hoisted the white sail to catch the wind.', kidHint: 'Billows full of wind to propel ships across oceans!' },
  { word: 'WAVE', theme: 'Water', clue: 'Rolling ridge of water curling and breaking near the shore', partOfSpeech: 'noun', definition: 'A moving ridge or swell on the surface of water.', exampleSentence: 'Surfers glided along the crest of the turquoise wave.', kidHint: 'Rushes up the beach and leaves bubbly sea foam!' }
];

// 5-LETTER WORDS (Text clues without visual giveaways)
export const CURATED_WORDS_5: CuratedWordItem[] = [
  { word: 'OCEAN', theme: 'Ocean', clue: 'Vast continuous body of salt water covering most of Earth', partOfSpeech: 'noun', definition: 'The massive interconnected body of saltwater dividing continents.', exampleSentence: 'Blue whales migrate across the vast Pacific Ocean.', kidHint: 'Earth’s largest natural biome containing millions of species!' },
  { word: 'CORAL', theme: 'Ocean', clue: 'Vibrant undersea reef structure built by tiny marine polyps', partOfSpeech: 'noun', definition: 'A hard stony substance secreted by marine animals forming reefs.', exampleSentence: 'Clownfish swam among the branching purple coral.', kidHint: 'Forms colorful living underwater kingdoms for sea creatures!' },
  { word: 'BEACH', theme: 'Ocean', clue: 'Pebbled or sandy expanse of coastline where water meets land', partOfSpeech: 'noun', definition: 'A sandy or gravelly shore along an ocean, sea, or lake.', exampleSentence: 'We walked barefoot along the warm, powdery beach.', kidHint: 'Where seashells wash up and sandcastles are built!' },
  { word: 'DRIFT', theme: 'Ocean', clue: 'To be carried slowly along by ocean currents or breezes', partOfSpeech: 'verb', definition: 'To be borne along by currents without intentional steering.', exampleSentence: 'Polished driftwood drifted gently toward the shore.', kidHint: 'Floating effortlessly wherever the current leads!' },
  { word: 'TIGER', theme: 'Animals', clue: 'Solitary striped big cat that stalks silently through jungles', partOfSpeech: 'noun', definition: 'A large carnivorous wild cat with a reddish coat and dark stripes.', exampleSentence: 'The magnificent tiger moved silently through tall grasses.', kidHint: 'Has distinctive black stripes and is a powerful swimmer!' },
  { word: 'EAGLE', theme: 'Animals', clue: 'Majestic bird of prey with razor eyesight soaring high', partOfSpeech: 'noun', definition: 'A large bird of prey with massive hooked bill and broad wings.', exampleSentence: 'A golden eagle circled high above the rocky cliffs.', kidHint: 'Can spot tiny prey on the ground from high up in the clouds!' },
  { word: 'PANDA', theme: 'Animals', clue: 'Beloved black-and-white bear that feeds almost exclusively on bamboo', partOfSpeech: 'noun', definition: 'A large bear-like mammal with characteristic markings.', exampleSentence: 'The gentle panda crunched happily on fresh bamboo stalks.', kidHint: 'Spends up to twelve hours a day munching bamboo!' },
  { word: 'OTTER', theme: 'Animals', clue: 'Playful aquatic mammal that floats on its back in rivers', partOfSpeech: 'noun', definition: 'A semiaquatic mammal with dense fur, webbed feet, and a long tail.', exampleSentence: 'The river otter cracked a clam shell while floating on its back.', kidHint: 'Holds hands with friends so they do not drift apart!' },
  { word: 'SHARK', theme: 'Animals', clue: 'Predatory marine fish with cartilaginous skeleton and dorsal fin', partOfSpeech: 'noun', definition: 'A swift predatory fish with multiple rows of sharp teeth.', exampleSentence: 'The reef shark glided smoothly through the blue lagoon.', kidHint: 'Has been swimming in earth’s oceans since before dinosaurs!' },
  { word: 'WHALE', theme: 'Animals', clue: 'Enormous marine mammal that surfaces to breathe through a blowhole', partOfSpeech: 'noun', definition: 'A very large aquatic mammal with a streamlined hairless body.', exampleSentence: 'The blue whale sang deep resonant melodies through the deep.', kidHint: 'The blue whale is the largest creature ever known to live on earth!' },
  { word: 'HORSE', theme: 'Animals', clue: 'Noble hoofed mammal known for galloping swiftness and flowing mane', partOfSpeech: 'noun', definition: 'A domesticated four-legged mammal with flowing mane and tail.', exampleSentence: 'The wild horse galloped freely across the open plains.', kidHint: 'Moves with four distinct gaits: walk, trot, canter, and gallop!' },
  { word: 'ZEBRA', theme: 'Animals', clue: 'Wild African equine famous for bold black-and-white stripes', partOfSpeech: 'noun', definition: 'An African wild horse with characteristic black-and-white stripes.', exampleSentence: 'A herd of zebras grazed peacefully across the grasslands.', kidHint: 'No two zebras share the exact same pattern of stripes!' },
  { word: 'CLOUD', theme: 'Weather', clue: 'Visible mass of condensed water vapor floating in the sky', partOfSpeech: 'noun', definition: 'A collection of tiny water droplets or ice crystals floating overhead.', exampleSentence: 'A fluffy cumulus cloud drifted beneath the bright sun.', kidHint: 'Can bring shade, drizzle, or dramatic thunder!' },
  { word: 'STORM', theme: 'Weather', clue: 'Violent atmospheric disturbance with strong winds, rain, or thunder', partOfSpeech: 'noun', definition: 'A violent weather condition with heavy wind, precipitation, or lightning.', exampleSentence: 'The thunderous storm rattled the wooden window frames.', kidHint: 'Brings booming thunder and flashes of bright lightning!' },
  { word: 'FROST', theme: 'Weather', clue: 'Delicate coating of white ice crystals formed on cold surfaces', partOfSpeech: 'noun', definition: 'A deposit of small white ice crystals formed on cold objects.', exampleSentence: 'Sparkling frost painted intricate patterns on the window pane.', kidHint: 'Appears on grass and car windows on freezing mornings!' },
  { word: 'FLAME', theme: 'Nature', clue: 'Glowing body of burning gas radiating heat and flickering light', partOfSpeech: 'noun', definition: 'The visible, glowing gaseous part of a fire.', exampleSentence: 'A gentle candle flame flickered in the quiet evening.', kidHint: 'Provides warmth, cooks food, and lights dark rooms!' },
  { word: 'SPARK', theme: 'Nature', clue: 'Tiny glowing ember of fire ignited by striking flint or steel', partOfSpeech: 'noun', definition: 'A small fiery particle thrown off from a fire or electrical discharge.', exampleSentence: 'A bright spark leaped from the campfire logs.', kidHint: 'Can ignite a roaring campfire with dried kindling!' },
  { word: 'BLOOM', theme: 'Nature', clue: 'The open flower of a plant bursting into colorful blossom', partOfSpeech: 'noun', definition: 'The state of a plant when its colorful flowers are open.', exampleSentence: 'The orchid burst into radiant purple bloom.', kidHint: 'Springtime brings millions of flowers into full bloom!' },
  { word: 'PLANT', theme: 'Nature', clue: 'Living organism absorbing nutrients through roots and green leaves', partOfSpeech: 'noun', definition: 'A photosynthetic organism possessing cellulose cell walls.', exampleSentence: 'We watered the potted tomato plant on the sunny porch.', kidHint: 'Transforms water, soil, and sunlight into oxygen!' },
  { word: 'TRAIL', theme: 'Travel', clue: 'A marked wilderness footpath winding through forests and peaks', partOfSpeech: 'noun', definition: 'A marked path through a forest, mountain, or wild country.', exampleSentence: 'Hikers followed the winding dirt trail up the mountain.', kidHint: 'Follow trail markers to discover scenic viewpoints!' },
  { word: 'RIVER', theme: 'Nature', clue: 'Large natural stream of fresh water flowing toward the sea', partOfSpeech: 'noun', definition: 'A flowing body of water moving across land into an ocean or lake.', exampleSentence: 'The winding river flowed steadily between mossy banks.', kidHint: 'Carries fresh rainwater from mountains down to the sea!' },
  { word: 'STONE', theme: 'Nature', clue: 'Hard solid mineral matter found in rocks and riverbeds', partOfSpeech: 'noun', definition: 'Hard solid non-metallic mineral matter of which rock is made.', exampleSentence: 'Smooth skipping stones lined the shallow riverbank.', kidHint: 'Rivers tumble stones until they become super smooth!' },
  { word: 'PEARL', theme: 'Treasure', clue: 'Lustrous precious sphere formed inside the shell of an oyster', partOfSpeech: 'noun', definition: 'A hard, glistening spherical mass formed within the shell of a mollusk.', exampleSentence: 'The diver discovered a radiant white pearl inside the oyster.', kidHint: 'Formed naturally as a defense against grains of sand!' },
  { word: 'MAGIC', theme: 'Fantasy', clue: 'The mysterious art of using wondrous forces to produce marvels', partOfSpeech: 'noun', definition: 'The power of influencing events using mysterious or supernatural forces.', exampleSentence: 'The wizard cast a spell that sparkled with golden magic.', kidHint: 'Seen in wondrous fairy tales, spells, and wizards!' },
  { word: 'CHIME', theme: 'Music', clue: 'Clear, melodious bell sound ringing with a resonant chime', partOfSpeech: 'noun', definition: 'A melodious ringing sound produced by bells or chimes.', exampleSentence: 'Bamboo wind chimes chimed softly in the garden breeze.', kidHint: 'Hangs on porches and sings whenever the wind blows!' },
  { word: 'FLUTE', theme: 'Music', clue: 'Slender woodwind instrument played by blowing across an embouchure', partOfSpeech: 'noun', definition: 'A high-pitched woodwind instrument producing clear notes.', exampleSentence: 'The musician played a soaring silver melody on the flute.', kidHint: 'One of humanity’s oldest musical instruments!' },
  { word: 'CROWN', theme: 'Treasure', clue: 'Ornamental jeweled headdress worn by royalty as a symbol of honor', partOfSpeech: 'noun', definition: 'A circular ornamental headdress worn by monarchs.', exampleSentence: 'The regal golden crown was set with rubies and sapphires.', kidHint: 'Worn by kings and queens atop their heads!' },
  { word: 'SWORD', theme: 'Adventure', clue: 'Classic bladed steel weapon with a hilt used by valiant knights', partOfSpeech: 'noun', definition: 'A weapon with a long metal blade and a handle with a guard.', exampleSentence: 'The brave knight drew her gleaming steel sword.', kidHint: 'Legendary swords include King Arthur’s Excalibur!' },
  { word: 'BRAVE', theme: 'Character', clue: 'Ready to face danger or difficulty with courage and heart', partOfSpeech: 'adjective', definition: 'Possessing or exhibiting mental or moral strength; courageous.', exampleSentence: 'The brave explorer ventured into the uncharted cavern.', kidHint: 'Standing up with courage even when things seem scary!' },
  { word: 'SWIFT', theme: 'Character', clue: 'Moving or capable of moving with immense speed and agility', partOfSpeech: 'adjective', definition: 'Happening quickly or capable of moving with great velocity.', exampleSentence: 'The swift cheetah sprinted across the golden savanna.', kidHint: 'Fast as lightning and nimble on its feet!' }
];

export class ProceduralPuzzleGenerator {
  /**
   * Generates a fully verified, solvable puzzle on demand.
   * Can be called whenever a challenge is completed to give out fresh words immediately!
   */
  public static generateChallengePuzzle(level: number, wordLength: 3 | 4 | 5): Puzzle {
    const seed = hashStringToSeed(`level:${level}:len:${wordLength}:salt7`);
    const prng = new SeededPRNG(seed);

    let rows: number;
    let columns = wordLength;
    let pool: CuratedWordItem[];
    let targetSwapCount: number;
    let spatialBand: 1 | 2 | 3 | 4;

    if (wordLength === 3) {
      rows = 3;
      pool = CURATED_WORDS_3;
      targetSwapCount = prng.nextInt(3, 4); // 3 to 4 swaps for real challenge
      spatialBand = 1;
    } else if (wordLength === 4) {
      rows = 4;
      pool = CURATED_WORDS_4;
      targetSwapCount = prng.nextInt(5, 7); // 5 to 7 cross-row swaps
      spatialBand = 2;
    } else {
      // 5-letter words: 4 rows of 5 letters (20 tiles)
      rows = 4;
      columns = 5;
      pool = CURATED_WORDS_5;
      targetSwapCount = prng.nextInt(6, 8); // 6 to 8 cross-row swaps for genuine challenge
      spatialBand = 4;
    }

    // Pick distinct target words
    const shuffledPool = prng.shuffle(pool);
    const selectedItems = shuffledPool.slice(0, rows);

    const targets = selectedItems.map(item => item.word);
    const clues = selectedItems.map(item => item.clue); // Text clues only — NO giveaway icons!
    const definitions: WordDefinition[] = selectedItems.map(item => ({
      word: item.word,
      partOfSpeech: item.partOfSpeech,
      definition: item.definition,
      exampleSentence: item.exampleSentence,
      kidHint: item.kidHint
    }));

    const solvedLetters = targets.join('').split('');

    // Scramble: apply K legal cross-row swaps
    let bestScramble: { initialLetters: string[]; solutionSwaps: [number, number][] } | null = null;

    for (let attempt = 0; attempt < 60; attempt++) {
      const working = [...solvedLetters];
      const recordedSwaps: [number, number][] = [];

      for (let s = 0; s < targetSwapCount; s++) {
        // Pick row A and row B (different rows to guarantee cross-row distribution)
        const rowA = prng.nextInt(0, rows - 1);
        let rowB = prng.nextInt(0, rows - 1);
        if (rowB === rowA) {
          rowB = (rowA + 1) % rows;
        }

        const colA = prng.nextInt(0, columns - 1);
        const colB = prng.nextInt(0, columns - 1);

        const idxA = rowA * columns + colA;
        const idxB = rowB * columns + colB;

        // Disallow swapping identical letters so every swap is a real move
        if (working[idxA] !== working[idxB]) {
          const tmp = working[idxA];
          working[idxA] = working[idxB];
          working[idxB] = tmp;

          recordedSwaps.unshift([idxA, idxB]);
        }
      }

      // Verify that NO row accidentally starts completed
      let hasPrematureSolvedRow = false;
      for (let r = 0; r < rows; r++) {
        const rowWord = working.slice(r * columns, (r + 1) * columns).join('');
        if (rowWord === targets[r]) {
          hasPrematureSolvedRow = true;
          break;
        }
      }

      if (!hasPrematureSolvedRow && recordedSwaps.length >= 3) {
        bestScramble = {
          initialLetters: working,
          solutionSwaps: recordedSwaps
        };
        break;
      }
    }

    // Deterministic fallback if random sampling did not yield a non-matching start
    if (!bestScramble) {
      const working = [...solvedLetters];
      const s1: [number, number] = [0, columns];
      const tmp = working[s1[0]];
      working[s1[0]] = working[s1[1]];
      working[s1[1]] = tmp;

      const s2: [number, number] = [1, (rows - 1) * columns + 1];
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
      id: `puzzle-lvl-${level}-len-${wordLength}`,
      version: 3,
      title: `Level ${level} • ${wordLength}-Letter Challenge`,
      islandId: `island-${wordLength}`,
      rows,
      columns,
      targets,
      clues,
      definitions,
      initialLetters: bestScramble.initialLetters,
      initiallyLockedRows: [],
      solutionSwaps: bestScramble.solutionSwaps,
      spatialBand,
      vocabularyBand: spatialBand,
      comfortableMoveRange: [minMoves, maxMoves]
    };
  }

  /**
   * Deterministic daily puzzle generator seeded by UTC date string
   */
  public static generateDailyPuzzle(dateString: string, division: 'Sprout' | 'Explorer' | 'Builder'): Puzzle {
    const seed = hashStringToSeed(`${dateString}:${division}:v3`);
    const prng = new SeededPRNG(seed);
    const dayNumber = Math.abs(seed) % 1000 + 1;

    let len: 3 | 4 | 5 = 4;
    if (division === 'Sprout') len = 3;
    if (division === 'Builder') len = 5;

    const puzzle = ProceduralPuzzleGenerator.generateChallengePuzzle(dayNumber, len);
    return {
      ...puzzle,
      id: `daily-${dateString}-${division.toLowerCase()}`,
      title: `${division} Daily Expedition (${dateString})`
    };
  }
}
