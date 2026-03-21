import { createContext, useContext, useReducer } from 'react';
import { UPCOMING_SESSIONS, PAST_SESSIONS } from '../data/mockData';

const initialState = {
  // Onboarding
  onboardingComplete: false,
  selectedSports: [],
  skillLevel: '',
  location: 'Gurgaon, HR',

  // User
  user: {
    name: 'Aryan Kapoor',
    avatar: 'AK',
    xp: 1370,
    sessionsCompleted: 7,
    sportsPlayed: ['Badminton', 'Gym', 'Yoga'],
    streak: 4,
    longestStreak: 9,
    streakDays: [true, true, true, true, false, false, false],
  },

  // Bookings
  bookings: [...UPCOMING_SESSIONS],
  pastBookings: [...PAST_SESSIONS],

  // Active venue (for detail page)
  activeVenueId: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        onboardingComplete: true,
        selectedSports: action.selectedSports,
        skillLevel: action.skillLevel,
      };

    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [action.booking, ...state.bookings],
        user: {
          ...state.user,
          xp: state.user.xp + 150,
          sessionsCompleted: state.user.sessionsCompleted + 1,
        },
      };

    case 'CANCEL_BOOKING':
      return {
        ...state,
        bookings: state.bookings.filter(b => b.id !== action.id),
      };

    case 'SET_ACTIVE_VENUE':
      return { ...state, activeVenueId: action.venueId };

    case 'TOGGLE_SPORT_SELECTION': {
      const exists = state.selectedSports.includes(action.sport);
      return {
        ...state,
        selectedSports: exists
          ? state.selectedSports.filter(s => s !== action.sport)
          : [...state.selectedSports, action.sport],
      };
    }

    case 'SET_SKILL_LEVEL':
      return { ...state, skillLevel: action.level };

    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
