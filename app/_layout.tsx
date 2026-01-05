import { Slot } from 'expo-router';
import React from 'react';
import { AuthProvider } from '../src/context/AuthContext';
import { BabyProvider } from '../src/context/BabyContext';

export default function RootLayout(): React.JSX.Element {
  return (
    <AuthProvider>
      <BabyProvider>
        <Slot />
      </BabyProvider>
    </AuthProvider>
  );
}