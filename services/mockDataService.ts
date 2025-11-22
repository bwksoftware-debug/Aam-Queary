import { QueryItem, Category, Platform, RegionalTimeFrame } from '../types';

export const REGIONS = ['India', 'USA', 'UK', 'Global', 'Japan', 'Brazil'];
const CATEGORIES: Category[] = ['Tech', 'News', 'Health', 'Entertainment', 'Sports', 'Study', 'Crypto'];
const PLATFORMS: Platform[] = ['Google', 'YouTube', 'Facebook', 'Instagram', 'Twitter', 'TikTok', 'AI Tools', 'Reddit'];

const SAMPLE_QUERIES: Record<Category, string[]> = {
  Tech: ['iPhone 16 leaks', 'Gemini API tutorial', 'React vs Vue 2025', 'NVIDIA stock', 'How to use Docker', 'Best gaming laptop', 'Python for beginners'],
  News: ['Election results live', 'Earthquake update', 'Global summit 2025', 'New tax laws', 'Weather forecast tomorrow', 'Breaking news Delhi'],
  Health: ['Symptoms of flu', 'Keto diet plan', 'Best yoga for back pain', 'Vitamin D benefits', 'Meditation apps', 'Healthy breakfast ideas'],
  Entertainment: ['Upcoming Marvel movies', 'Oscar winners 2025', 'Latest viral meme', 'Netflix top 10', 'Concert tickets', 'Celebrity gossip'],
  Sports: ['Cricket live score', 'Premier league standings', 'F1 race results', 'NBA playoffs', 'Olympics medal tally', 'Fantasy league tips'],
  Study: ['Calculus formulas', 'History of Rome', 'Physics periodic table', 'GRE preparation', 'Online MBA courses', 'Study music lofi'],
  Crypto: ['Bitcoin price today', 'Ethereum gas fees', 'Top altcoins to buy', 'Crypto wallet security', 'NFT market crash', 'Blockchain explained']
};

const TIMEFRAME_TEMPLATES: Record<RegionalTimeFrame, string[]> = {
  'Today': ['Live score', 'Traffic alert', 'Lunch recipes', 'Viral video now', 'Stock market live'],
  'Tomorrow': ['Weather forecast tomorrow', 'Next match schedule', 'Movie release date', 'Horoscope tomorrow', 'Exam date sheet'],
  'Yesterday': ['Yesterday match highlights', 'Closing bells stock', 'Lottery results yesterday', 'Past events summary', 'Yesterday news recap'],
  'Weekend': ['New movies this week', 'Weekend events near me', 'Sunday brunch spots', 'Saturday night party', 'Weekend getaway deals'],
  'Month': ['Monthly budget tips', 'Full moon dates', 'Best of the month', 'Upcoming holidays', 'Tax filing deadline']
};

let idCounter = 0;

export const generateRandomQuery = (): QueryItem => {
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
  const templates = SAMPLE_QUERIES[category];
  const text = templates[Math.floor(Math.random() * templates.length)];
  
  // Add some randomness to volume
  const baseVolume = Math.floor(Math.random() * 500) + 50;
  const spike = Math.random() > 0.9 ? 2000 : 0; // Occasional viral spike

  return {
    id: `q-${Date.now()}-${idCounter++}`,
    text: text,
    category: category,
    platform: platform,
    timestamp: Date.now(),
    volume: baseVolume + spike,
    trend: Math.random() > 0.5 ? 'up' : (Math.random() > 0.5 ? 'down' : 'stable'),
    region: REGIONS[Math.floor(Math.random() * REGIONS.length)]
  };
};

// Generate initial batch
export const generateInitialData = (count: number): QueryItem[] => {
  return Array.from({ length: count }, () => generateRandomQuery());
};

export const getRegionalData = (region: string, timeframe: RegionalTimeFrame): QueryItem[] => {
  // Generate consistent-looking Top 10 data for the region/timeframe
  const count = 10;
  const items: QueryItem[] = [];
  
  // Use timeframe specific prefixes to make data look realistic for that period
  const timePrefixes = TIMEFRAME_TEMPLATES[timeframe];

  for (let i = 0; i < count; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
    const baseText = SAMPLE_QUERIES[category][Math.floor(Math.random() * SAMPLE_QUERIES[category].length)];
    const timeText = timePrefixes[Math.floor(Math.random() * timePrefixes.length)];
    
    // Mix standard queries with timeframe specific ones
    const finalText = Math.random() > 0.5 ? `${timeText} - ${region}` : baseText;
    
    // Simulate higher volumes for 'Today' and 'Tomorrow'
    let volumeMultiplier = 1;
    if (timeframe === 'Today') volumeMultiplier = 1.5;
    if (timeframe === 'Tomorrow') volumeMultiplier = 1.2;
    if (timeframe === 'Yesterday') volumeMultiplier = 0.8;

    items.push({
      id: `reg-${region}-${timeframe}-${i}`,
      text: finalText,
      category: category,
      platform: platform,
      timestamp: Date.now(),
      volume: Math.floor((Math.random() * 10000 + 1000) * volumeMultiplier),
      trend: i < 3 ? 'up' : (Math.random() > 0.5 ? 'stable' : 'down'),
      region: region
    });
  }

  // Sort by volume desc
  return items.sort((a, b) => b.volume - a.volume);
};