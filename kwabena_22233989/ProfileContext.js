import { createContext } from 'react';

// simple context so we can share profile data between ProfileScreen and EditProfileScreen
// without having to pass props through like 4 layers of navigators
export const ProfileContext = createContext();
