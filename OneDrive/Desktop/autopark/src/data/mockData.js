// ============================================================
// MOCK DATA — Sports & Fitness PWA
// ============================================================

export const SPORTS = [
  { id: 'badminton', label: 'Badminton', emoji: '🏸', color: '#6C3BF5' },
  { id: 'football', label: 'Football', emoji: '⚽', color: '#22D89A' },
  { id: 'cricket', label: 'Cricket', emoji: '🏏', color: '#FF7B3A' },
  { id: 'basketball', label: 'Basketball', emoji: '🏀', color: '#FF4D8B' },
  { id: 'tennis', label: 'Tennis', emoji: '🎾', color: '#3B9EFF' },
  { id: 'yoga', label: 'Yoga', emoji: '🧘', color: '#FFD700' },
  { id: 'swimming', label: 'Swimming', emoji: '🏊', color: '#22D89A' },
  { id: 'cycling', label: 'Cycling', emoji: '🚴', color: '#FF7B3A' },
  { id: 'gym', label: 'Gym', emoji: '💪', color: '#6C3BF5' },
];

export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Pro'];

export const VENUES = [
  {
    id: 'v1',
    name: 'Arena Sports Complex',
    sport: 'badminton',
    sportEmoji: '🏸',
    address: 'Sector 17, Gurgaon',
    distance: '0.8 km',
    price: 350,
    priceUnit: 'per hour',
    rating: 4.8,
    reviewCount: 124,
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    ],
    tags: ['AC Courts', 'Coaching', 'Equipment'],
    description: 'Premium indoor badminton complex with 6 professional courts, air conditioning, and certified coaches. Perfect for all skill levels.',
    amenities: ['Changing Rooms', 'Cafeteria', 'Parking', 'WiFi', 'Equipment Rental'],
    slots: generateSlots(),
    popular: true,
  },
  {
    id: 'v2',
    name: 'Greenfield Football Ground',
    sport: 'football',
    sportEmoji: '⚽',
    address: 'DLF Phase 2, Gurgaon',
    distance: '1.2 km',
    price: 800,
    priceUnit: 'per hour',
    rating: 4.6,
    reviewCount: 89,
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80',
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80',
    ],
    tags: ['Natural Grass', '5-a-side', 'Floodlit'],
    description: 'Well-maintained natural grass football ground with floodlights for evening games. Available for 5-a-side and 11-a-side matches.',
    amenities: ['Changing Rooms', 'Parking', 'Spectator Seating'],
    slots: generateSlots(),
    popular: true,
  },
  {
    id: 'v3',
    name: 'PowerHouse Gym',
    sport: 'gym',
    sportEmoji: '💪',
    address: 'MG Road, Gurgaon',
    distance: '1.5 km',
    price: 200,
    priceUnit: 'per session',
    rating: 4.9,
    reviewCount: 312,
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    ],
    tags: ['24/7', 'Personal Training', 'Weights'],
    description: 'State-of-the-art gym with the latest equipment, personal trainers, and specialized zones for cardio, strength, and functional training.',
    amenities: ['Lockers', 'Showers', 'Sauna', 'Juice Bar', 'Parking'],
    slots: generateSlots(),
    popular: false,
  },
  {
    id: 'v4',
    name: 'Zen Yoga Studio',
    sport: 'yoga',
    sportEmoji: '🧘',
    address: 'Cyber Hub, Gurgaon',
    distance: '2.1 km',
    price: 500,
    priceUnit: 'per class',
    rating: 4.7,
    reviewCount: 67,
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    ],
    tags: ['Morning Classes', 'Meditation', 'Rooftop'],
    description: 'Peaceful rooftop yoga studio offering morning and evening sessions led by certified instructors. Includes meditation and breathwork.',
    amenities: ['Mats Provided', 'Changing Rooms', 'Tea Corner'],
    slots: generateSlots(),
    popular: false,
  },
  {
    id: 'v5',
    name: 'City Cricket Academy',
    sport: 'cricket',
    sportEmoji: '🏏',
    address: 'Sector 56, Gurgaon',
    distance: '3.4 km',
    price: 600,
    priceUnit: 'per hour',
    rating: 4.5,
    reviewCount: 201,
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1540747913346-19212a729bb7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1540747913346-19212a729bb7?w=800&q=80',
    ],
    tags: ['Turf Wickets', 'Net Practice', 'Coaching'],
    description: 'Professional cricket coaching academy with turf wickets, batting nets, and coaching from former state-level players.',
    amenities: ['Equipment Room', 'Video Analysis', 'Cafeteria', 'Parking'],
    slots: generateSlots(),
    popular: true,
  },
  {
    id: 'v6',
    name: 'AquaSports Swimming Club',
    sport: 'swimming',
    sportEmoji: '🏊',
    address: 'Sohna Road, Gurgaon',
    distance: '4.0 km',
    price: 400,
    priceUnit: 'per session',
    rating: 4.4,
    reviewCount: 43,
    level: 'All Levels',
    image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&q=80',
    ],
    tags: ['Heated Pool', 'Lessons', 'Olympic Size'],
    description: 'Olympic-size heated swimming pool with structured lessons for beginners and competitive swimmers. Certified FINA coaches on staff.',
    amenities: ['Changing Rooms', 'Lockers', 'Spectator Gallery'],
    slots: generateSlots(),
    popular: false,
  },
];

function generateSlots() {
  const times = ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];
  return times.map(time => ({
    time,
    available: Math.random() > 0.35,
  }));
}

export const UPCOMING_SESSIONS = [
  {
    id: 's1',
    venueId: 'v1',
    venueName: 'Arena Sports Complex',
    sport: 'Badminton',
    sportEmoji: '🏸',
    date: 'Tomorrow',
    time: '7:00 AM',
    duration: '1 hour',
    price: 350,
    status: 'confirmed',
    players: 3,
    maxPlayers: 4,
  },
  {
    id: 's2',
    venueId: 'v2',
    venueName: 'Greenfield Football Ground',
    sport: 'Football',
    sportEmoji: '⚽',
    date: 'Sat, Mar 23',
    time: '5:00 PM',
    duration: '1 hour',
    price: 800,
    status: 'confirmed',
    players: 8,
    maxPlayers: 10,
  },
];

export const PAST_SESSIONS = [
  {
    id: 'p1',
    venueName: 'PowerHouse Gym',
    sport: 'Gym',
    sportEmoji: '💪',
    date: 'Mar 19, 2026',
    time: '6:00 AM',
    duration: '1 hour',
    price: 200,
    xpEarned: 120,
  },
  {
    id: 'p2',
    venueName: 'Arena Sports Complex',
    sport: 'Badminton',
    sportEmoji: '🏸',
    date: 'Mar 17, 2026',
    time: '7:00 AM',
    duration: '1 hour',
    price: 350,
    xpEarned: 150,
  },
  {
    id: 'p3',
    venueName: 'Zen Yoga Studio',
    sport: 'Yoga',
    sportEmoji: '🧘',
    date: 'Mar 14, 2026',
    time: '8:00 AM',
    duration: '1 hour',
    price: 500,
    xpEarned: 100,
  },
];

export const ACHIEVEMENTS = [
  { id: 'a1', icon: '🔥', label: 'First Booking', description: 'Made your first booking', unlocked: true, xp: 100 },
  { id: 'a2', icon: '⚡', label: 'Speed Demon', description: 'Completed 5 sessions', unlocked: true, xp: 250 },
  { id: 'a3', icon: '🏆', label: 'Champion', description: 'Won a community match', unlocked: true, xp: 500 },
  { id: 'a4', icon: '🌟', label: 'Rising Star', description: 'Reached level 5', unlocked: false, xp: 1000 },
  { id: 'a5', icon: '🎯', label: 'Sharpshooter', description: 'Tried 5 different sports', unlocked: false, xp: 750 },
  { id: 'a6', icon: '📅', label: 'Consistent', description: 'Maintained 7-day streak', unlocked: false, xp: 400 },
  { id: 'a7', icon: '👥', label: 'Team Player', description: 'Joined 10 group sessions', unlocked: false, xp: 600 },
  { id: 'a8', icon: '🌅', label: 'Early Bird', description: 'Booked 5 morning sessions', unlocked: false, xp: 300 },
];

export const COMMUNITY_PLAYERS = [
  { id: 'cp1', name: 'Rahul Sharma', sport: 'Badminton', sportEmoji: '🏸', level: 'Intermediate', distance: '0.3 km', avatar: 'RS', xp: 2400, color: '#6C3BF5' },
  { id: 'cp2', name: 'Priya Patel', sport: 'Yoga', sportEmoji: '🧘', level: 'Advanced', distance: '0.7 km', avatar: 'PP', xp: 4200, color: '#FF4D8B' },
  { id: 'cp3', name: 'Arjun Singh', sport: 'Cricket', sportEmoji: '🏏', level: 'Pro', distance: '1.1 km', avatar: 'AS', xp: 7800, color: '#22D89A' },
  { id: 'cp4', name: 'Neha Gupta', sport: 'Football', sportEmoji: '⚽', level: 'Beginner', distance: '1.4 km', avatar: 'NG', xp: 350, color: '#FF7B3A' },
  { id: 'cp5', name: 'Vikram Iyer', sport: 'Swimming', sportEmoji: '🏊', level: 'Intermediate', distance: '2.0 km', avatar: 'VI', xp: 1900, color: '#3B9EFF' },
];

export const COMMUNITY_EVENTS = [
  {
    id: 'ce1',
    title: 'Sunday Badminton Doubles',
    sport: 'Badminton',
    sportEmoji: '🏸',
    date: 'Sun, Mar 23',
    time: '8:00 AM',
    venue: 'Arena Sports Complex',
    players: 6,
    maxPlayers: 8,
    skillLevel: 'All Levels',
    organizer: 'Rahul S.',
  },
  {
    id: 'ce2',
    title: 'Football 5-a-side Friendly',
    sport: 'Football',
    sportEmoji: '⚽',
    date: 'Sat, Mar 22',
    time: '5:30 PM',
    venue: 'Greenfield Football Ground',
    players: 7,
    maxPlayers: 10,
    skillLevel: 'Intermediate',
    organizer: 'Arjun S.',
  },
];

export const REVIEWS = [
  { id: 'r1', user: 'Ankit M.', avatar: 'AM', rating: 5, comment: 'Amazing facility! Courts are well-maintained and staff is very helpful.', date: '2 days ago' },
  { id: 'r2', user: 'Sneha K.', avatar: 'SK', rating: 4, comment: 'Good courts but gets crowded on weekends. Book in advance!', date: '1 week ago' },
  { id: 'r3', user: 'Dev P.', avatar: 'DP', rating: 5, comment: 'Best badminton complex in Gurgaon. The AC makes a huge difference.', date: '2 weeks ago' },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', sessions: 1, xp: 120 },
  { day: 'Tue', sessions: 0, xp: 0 },
  { day: 'Wed', sessions: 2, xp: 280 },
  { day: 'Thu', sessions: 1, xp: 150 },
  { day: 'Fri', sessions: 0, xp: 0 },
  { day: 'Sat', sessions: 2, xp: 300 },
  { day: 'Sun', sessions: 1, xp: 100 },
];

export const LEVEL_THRESHOLDS = [
  { level: 1, name: 'Rookie', minXP: 0, maxXP: 500, color: '#888' },
  { level: 2, name: 'Beginner', minXP: 500, maxXP: 1500, color: '#22D89A' },
  { level: 3, name: 'Intermediate', minXP: 1500, maxXP: 3000, color: '#3B9EFF' },
  { level: 4, name: 'Advanced', minXP: 3000, maxXP: 5000, color: '#6C3BF5' },
  { level: 5, name: 'Pro', minXP: 5000, maxXP: 8000, color: '#FF7B3A' },
  { level: 6, name: 'Elite', minXP: 8000, maxXP: 12000, color: '#FFD700' },
  { level: 7, name: 'Legend', minXP: 12000, maxXP: 99999, color: '#FF4D8B' },
];

export function getLevelInfo(xp) {
  const lvl = LEVEL_THRESHOLDS.findLast(l => xp >= l.minXP) || LEVEL_THRESHOLDS[0];
  const nextLvl = LEVEL_THRESHOLDS.find(l => l.minXP > xp);
  const progress = nextLvl
    ? ((xp - lvl.minXP) / (nextLvl.minXP - lvl.minXP)) * 100
    : 100;
  return { ...lvl, nextLvl, progress: Math.min(progress, 100) };
}
