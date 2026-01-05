import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from './AuthContext';

interface Baby {
  id: string;
  name: string;
  nickname?: string;
  birthday: string;
  gender: string;
  avatar?: string;
  height?: number;
  weight?: number;
}

interface BabyContextType {
  babies: Baby[];
  selectedBaby: Baby | null;
  loading: boolean;
  selectBaby: (baby: Baby) => void;
  addBaby: (data: any) => Promise<any>;
  refreshBabies: () => Promise<void>;
  getAgeString: (birthday: string) => string;
}

const BabyContext = createContext<BabyContextType | null>(null);

export const useBaby = () => {
  const context = useContext(BabyContext);
  if (!context) throw new Error('useBaby must be used within BabyProvider');
  return context;
};

export const BabyProvider = ({ children }: { children: ReactNode }) => {
  const [babies, setBabies] = useState<Baby[]>([]);
  const [selectedBaby, setSelectedBaby] = useState<Baby | null>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchBabies();
    } else {
      setBabies([]);
      setSelectedBaby(null);
      setLoading(false);
    }
  }, [isAuthenticated]);

  const fetchBabies = async () => {
    try {
      const data = await api.getBabies();
      setBabies(data || []);
      
      if (data && data.length > 0 && !selectedBaby) {
        const savedId = await AsyncStorage.getItem('selected_baby_id');
        const saved = data.find((b: Baby) => b.id === savedId);
        setSelectedBaby(saved || data[0]);
      }
    } catch (error) {
      console.log('Error fetching babies:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectBaby = async (baby: Baby) => {
    setSelectedBaby(baby);
    await AsyncStorage.setItem('selected_baby_id', baby.id);
  };

  const addBaby = async (data: any) => {
    try {
      const response = await api.createBaby(data);
      if (response.success && response.baby) {
        setBabies(prev => [...prev, response.baby]);
        if (!selectedBaby) {
          setSelectedBaby(response.baby);
        }
        return { success: true, baby: response.baby };
      }
      return { success: false };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const getAgeString = (birthday: string) => {
    const birth = new Date(birthday);
    const now = new Date();
    
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    
    if (days < 0) {
      months--;
      days += 30;
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    
    const parts = [];
    if (years > 0) parts.push(`${years}Y`);
    if (months > 0) parts.push(`${months}M`);
    if (days > 0 || parts.length === 0) parts.push(`${days}D`);
    return parts.join(' ');
  };

  return (
    <BabyContext.Provider value={{ babies, selectedBaby, loading, selectBaby, addBaby, refreshBabies: fetchBabies, getAgeString }}>
      {children}
    </BabyContext.Provider>
  );
};

export default BabyProvider;