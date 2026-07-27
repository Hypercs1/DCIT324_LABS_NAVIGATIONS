import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './navigation/RootStack';
import { ProfileContext } from './ProfileContext';

export default function App() {
  // this is the student profile data that gets shared across screens
  // EditProfileScreen will update this and ProfileScreen will display it
  const [profile, setProfile] = useState({
    name: 'Kwabena',
    indexNumber: '22233989',
    programme: 'Computer Science',
    level: '300',
    bio: 'CS student at University of Ghana',
  });

  return (
    // wrap everything in the profile context so any screen can read/update the profile
    <ProfileContext.Provider value={{ profile, setProfile }}>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </ProfileContext.Provider>
  );
}
