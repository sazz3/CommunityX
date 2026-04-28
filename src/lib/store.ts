import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface User {
  username: string;
  role: 'admin' | 'user';
  isRegistered?: boolean;
  booksRead: string[]; // IDs of books read
  premiumTokens: number;
}

export interface BookRequest {
  id: string;
  bookName: string;
  requesterUsername: string;
  status: 'pending' | 'added';
  createdAt: number;
}

export interface Donor {
  id: string | number;
  name: string;
  bloodGroup: string;
  location: string;
  phone: string;
  isAvailable: boolean;
}

export interface BloodRequest {
  id: string;
  donorId: string | number;
  requesterUsername: string;
  patientDetails: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: number;
}

export interface Review {
  id: string;
  username: string;
  text: string;
  rating: number;
  isApproved: boolean;
  category: 'library' | 'blood';
  createdAt: number;
}

export interface RegisteredUser {
  username: string;
  role: 'admin' | 'user';
  password?: string;
}

const INITIAL_DONORS: Donor[] = [];

interface AppState {
  currentUser: User | null;
  registeredUsers: RegisteredUser[];
  donors: Donor[];
  bookRequests: BookRequest[];
  bloodRequests: BloodRequest[];
  reviews: Review[];
  login: (username: string, password?: string) => void; // Throws error if failed
  logout: () => void;
  register: (username: string, password?: string) => void; // Throws error if failed
  recordBookRead: (bookId: string, isPremium: boolean) => void;
  usePremiumToken: () => boolean;
  registerDonor: (donor: Omit<Donor, 'id' | 'isAvailable'>) => void;
  submitBookRequest: (bookName: string) => void;
  markBookRequestAdded: (requestId: string) => void;
  deleteBookRequest: (requestId: string) => void;
  submitBloodRequest: (donorId: string | number, patientDetails: string) => void;
  acceptBloodRequest: (requestId: string) => void;
  deleteBloodRequest: (requestId: string) => void;
  addReview: (text: string, rating: number, category: 'library' | 'blood') => void;
  deleteReview: (reviewId: string) => void;
  approveReview: (reviewId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      registeredUsers: [],
      donors: INITIAL_DONORS,
      bookRequests: [],
      bloodRequests: [],
      reviews: [],
      login: (username, password) => {
        const state = get();
        // If it's an admin login attempt
        if (username === 'admin') {
          if (!password || password !== 'FatinAdmin10') { // Hardcoded admin password
            throw new Error('Invalid admin credentials.');
          }
          set({ 
            currentUser: { 
              username, 
              role: 'admin',
              booksRead: [], 
              premiumTokens: 0 
            } 
          });
          return;
        }

        // Standard user login
        const user = state.registeredUsers.find(u => u.username === username);
        if (!user) {
          throw new Error('User not found. Please register first.');
        }
        if (user.password !== password) {
          throw new Error('Incorrect password.');
        }

        set({ 
          currentUser: { 
            username, 
            role: user.role,
            booksRead: [], 
            premiumTokens: 0 
          } 
        });
      },
      logout: () => set({ currentUser: null }),
      register: (username, password) => {
        const state = get();
        if (username === 'admin') {
          throw new Error('Cannot register as admin.');
        }
        if (state.registeredUsers.some(u => u.username === username)) {
          throw new Error('Username already exists. Please choose a different one.');
        }

        set({ 
          registeredUsers: [
            ...state.registeredUsers,
            { username, role: 'user', password }
          ],
          currentUser: { 
            username, 
            role: 'user',
            isRegistered: true, 
            booksRead: [], 
            premiumTokens: 0 
          } 
        });
      },
      recordBookRead: (bookId, isPremium) => set((state) => {
        if (!state.currentUser) return state;
        if (state.currentUser.booksRead.includes(bookId)) return state;
        
        return {
          currentUser: {
            ...state.currentUser,
            booksRead: [...state.currentUser.booksRead, bookId],
            premiumTokens: isPremium ? state.currentUser.premiumTokens : state.currentUser.premiumTokens + 1
          }
        };
      }),
      usePremiumToken: () => {
        const state = get();
        if (!state.currentUser || state.currentUser.premiumTokens <= 0) return false;
        
        set({
          currentUser: {
            ...state.currentUser,
            premiumTokens: state.currentUser.premiumTokens - 1
          }
        });
        return true;
      },
      registerDonor: (donorInfo) => set((state) => ({
        donors: [
          {
            ...donorInfo,
            id: Date.now(),
            isAvailable: true
          },
          ...state.donors
        ]
      })),
      submitBookRequest: (bookName) => set((state) => {
        if (!state.currentUser) return state;
        return {
          bookRequests: [
            {
              id: Date.now().toString(),
              bookName,
              requesterUsername: state.currentUser.username,
              status: 'pending',
              createdAt: Date.now()
            },
            ...state.bookRequests
          ]
        };
      }),
      markBookRequestAdded: (requestId) => set((state) => ({
        bookRequests: state.bookRequests.map(req => 
          req.id === requestId ? { ...req, status: 'added' } : req
        )
      })),
      deleteBookRequest: (requestId) => set((state) => ({
        bookRequests: state.bookRequests.filter(req => req.id !== requestId)
      })),
      submitBloodRequest: (donorId, patientDetails) => set((state) => {
        if (!state.currentUser) return state;
        return {
          bloodRequests: [
             {
               id: Date.now().toString(),
               donorId,
               requesterUsername: state.currentUser.username,
               patientDetails,
               status: 'pending',
               createdAt: Date.now()
             },
             ...state.bloodRequests
          ]
        };
      }),
      acceptBloodRequest: (requestId) => set((state) => ({
        bloodRequests: state.bloodRequests.map(req =>
          req.id === requestId ? { ...req, status: 'accepted' } : req
        )
      })),
      deleteBloodRequest: (requestId) => set((state) => ({
        bloodRequests: state.bloodRequests.filter(req => req.id !== requestId)
      })),
      addReview: (text, rating, category) => set((state) => {
        if (!state.currentUser) return state;
        return {
          reviews: [
            {
              id: Date.now().toString(),
              username: state.currentUser.username,
              text,
              rating,
              isApproved: false,
              category,
              createdAt: Date.now()
            },
            ...state.reviews
          ]
        };
      }),
      deleteReview: (reviewId) => set((state) => ({
        reviews: state.reviews.filter(rev => rev.id !== reviewId)
      })),
      approveReview: (reviewId) => set((state) => ({
        reviews: state.reviews.map(rev => 
          rev.id === reviewId ? { ...rev, isApproved: true } : rev
        )
      }))
    }),
    {
      name: 'communityx-auth-v9',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

