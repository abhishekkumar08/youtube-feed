export const CATEGORIES = [
  'All',
  'Gaming',
  'Music',
  'Live',
  'Cricket',
  'Cooking',
  'Computer Hardware',
  'Comics',
  'Movies',
  'Thrillers',
  'Gadgets',
  'Podcasts',
  'News',
  'Camping',
];

export const SIDEBAR_SECTIONS = [
  {
    items: [
      { icon: 'home', label: 'Home' },
      { icon: 'shorts', label: 'Shorts' },
      { icon: 'subs', label: 'Subscriptions' },
    ],
  },
  {
    title: 'You',
    items: [
      { icon: 'channel', label: 'Your channel' },
      { icon: 'history', label: 'History' },
      { icon: 'playlist', label: 'Playlists' },
      { icon: 'watchLater', label: 'Watch later' },
      { icon: 'liked', label: 'Liked videos' },
    ],
  },
  {
    title: 'Explore',
    items: [
      { icon: 'shopping', label: 'Shopping' },
      { icon: 'music', label: 'Music' },
      { icon: 'movies', label: 'Movies & TV' },
      { icon: 'live', label: 'Live' },
      { icon: 'gaming', label: 'Gaming' },
      { icon: 'news', label: 'News' },
    ],
  },
];

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const avatar = (seed) => `https://picsum.photos/seed/${seed}-av/48/48`;

const raw = [
  ['My Last Live Stream From This Setup', 'RakaZone Gaming', 'Gaming', '2.3K watching', null, true],
  ['Match Highlights | Match 10 | Sri Lanka (W) v Bangladesh (W) | Asia Cup 2026', 'Asian Cricket Council', 'Cricket', '21K', '57 minutes ago'],
  ['The Effects Of Overusing Every Supplement Explained', 'Chef Caleb', 'Cooking', '164K', '4 months ago'],
  ['THE NIGHTMARE BEGINS | ELDEN RING: SHADOW OF THE ERDTREE LIVE', 'PrisonerX', 'Gaming', '2 watching', null, true],
  ['Building a $5000 Gaming PC from Scratch', 'Linus Tech Tips', 'Computer Hardware', '1.2M', '2 days ago'],
  ['Lo-fi beats to code / relax to', 'ChillHop Music', 'Music', '890K', '1 week ago'],
  ['Spider-Man: Brand New Day - Official Teaser', 'Marvel Entertainment', 'Movies', '8.4M', '3 days ago'],
  ['Why the RTX 5090 Changes Everything', 'Hardware Unboxed', 'Gadgets', '540K', '5 days ago'],
  ['Solo Camping in Heavy Rain - Cozy Tent Setup', 'Wild Nomad', 'Camping', '2.1M', '2 weeks ago'],
  ['The Batman Part II - What We Know So Far', 'DC Comics Explained', 'Comics', '312K', '1 month ago'],
  ['India vs Australia | 2nd ODI Full Highlights', 'Star Sports', 'Cricket', '5.6M', '1 day ago'],
  ['I Tried Every Street Food in Kolkata', 'Foodie Fusion', 'Cooking', '3.4M', '6 days ago'],
  ['Top 10 Thriller Movies You Missed in 2025', 'CineVerse', 'Thrillers', '780K', '3 weeks ago'],
  ['The Joe Rogan Experience #2200', 'PowerfulJRE', 'Podcasts', '4.2M', '4 days ago'],
  ['Breaking: Major Tech Layoffs Announced', 'Bloomberg Tech', 'News', '620K', '12 hours ago'],
  ['Elden Ring Nightreign - Infinite Upgrades Build', 'FightinCowboy', 'Gaming', '445K', '1 week ago'],
  ['New Music Friday - Top Indian Pop Hits', 'T-Series', 'Music', '9.8M', '2 days ago'],
  ['Assembling the Quietest PC Ever Built', 'Optimum Tech', 'Computer Hardware', '288K', '8 days ago'],
  ['Live: SpaceX Starship Flight Test 12', 'SpaceX', 'Live', '95K watching', null, true],
  ['The Best Budget Gadgets Under $50', 'Mrwhosetheboss', 'Gadgets', '2.9M', '5 days ago'],
  ['Full Match: Chennai vs Mumbai | IPL Classic', 'JioCinema', 'Cricket', '1.1M', '1 month ago'],
  ['How to Cook the Perfect Steak Every Time', 'Chef Caleb', 'Cooking', '1.7M', '2 weeks ago'],
  ['DC vs Marvel - The Ultimate Comparison', 'Comicstorian', 'Comics', '520K', '9 days ago'],
  ['Late Night Coding Podcast - Ep 42', 'The Changelog', 'Podcasts', '78K', '3 days ago'],
];

const buildVideo = ([title, channel, category, views, age = null, live = false], i) => ({
  id: `v${i + 1}`,
  title,
  channel,
  category,
  views,
  age,
  live,
  duration: live ? null : ['9:42', '22:21', '12:05', '48:30', '1:14:02', '3:58'][i % 6],
  thumbnail: img(`yt-${i + 1}`, 360, 202),
  avatar: avatar(channel.replace(/\s+/g, '')),
  description:
    'This is a sample description for the video. It demonstrates the details modal with channel info, view count and upload time. No real backend is used — all data is local mock data.',
});

// Repeat the base set a few times (unique ids/seeds) so infinite scroll has enough to page through.
export const VIDEOS = Array.from({ length: 3 }).flatMap((_, page) =>
  raw.map((entry, i) => buildVideo(entry, page * raw.length + i)),
);

const shortsRaw = [
  ['Spicy Nepali Chicken Chukauni', '188K'],
  ['King Cobra Meets Nature’s Cleanup Crew', '10M'],
  ['Kolkata’s Most Loved Breakfast Crispy Dal Puri', '843K'],
  ['Jumadi Daiva, Tarabari', '6.4M'],
  ['Street Food Special - Egg Aloo Chaat', '3M'],
  ['Pehli Baar Uble Ande Ka Parantha recipe', '1.9M'],
  ['60 Second PC Build Timelapse', '2.4M'],
  ['This Guitar Riff Broke the Internet', '5.1M'],
  ['Cutest Puppy Compilation', '12M'],
  ['Insane Cricket Catch on the Boundary', '8.7M'],
];

export const SHORTS = shortsRaw.map(([title, views], i) => ({
  id: `s${i + 1}`,
  title,
  views,
  thumbnail: img(`short-${i + 1}`, 240, 420),
  isNew: i === shortsRaw.length - 1,
}));
