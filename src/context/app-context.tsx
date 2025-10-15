'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Service } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type User = {
  name: string;
  email: string;
  image: string;
};

type Booking = {
  service: Service;
  date: Date;
  status: 'Pending' | 'Completed';
};

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  bookings: Booking[];
  login: (email: string) => void;
  logout: () => void;
  addBooking: (service: Service) => void;
  removeBooking: (serviceId: number) => void;
  updateProfile: (name: string, email: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const login = (email: string) => {
    setUser({ name: 'Jessica Smith', email, image: getPlaceholderImage('user-avatar') });
  };

  const logout = () => {
    setUser(null);
  };

  const addBooking = (service: Service) => {
    const newBooking: Booking = {
      service,
      date: new Date(),
      status: 'Pending',
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const removeBooking = (serviceId: number) => {
    setBookings(prev => prev.filter(b => b.service.id !== serviceId));
  };
  
  const updateProfile = (name: string, email: string) => {
    if (user) {
        setUser(prevUser => prevUser ? { ...prevUser, name, email } : null);
    }
  };

  return (
    <AppContext.Provider value={{ user, isAuthenticated: !!user, bookings, login, logout, addBooking, removeBooking, updateProfile }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
