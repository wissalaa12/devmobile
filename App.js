import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';

import AuthScreen from './screens/AuthScreen';
import ClientNavigator from './navigation/ClientNavigator';
import AdminNavigator from './navigation/AdminNavigator';
import AuthService from './services/AuthService';
import DatabaseService from './services/DatabaseService';
import { greenTheme } from './theme';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    // Ne pas simuler d'utilisateur - laisser l'écran d'authentification gérer
    setLoading(false);
    
    // Décommentez ce code quand Firebase sera configuré
    /*
    const unsubscribe = AuthService.onAuthStateChanged(async (authUser) => {
      setUser(authUser);
      
      if (authUser) {
        // Récupérer le profil utilisateur depuis Firestore
        const profileResult = await DatabaseService.getUserProfile(authUser.uid);
        if (profileResult.success) {
          setUserProfile(profileResult.data);
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
    */
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  const getInitialRoute = () => {
    if (!user) return 'Auth';
    
    // Rediriger selon le type d'utilisateur
    if (userProfile?.userType === 'admin') {
      return 'Admin';
    } else {
      return 'Client';
    }
  };

  return (
    <PaperProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator 
          screenOptions={{ headerShown: false }}
          initialRouteName={getInitialRoute()}
        >
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="Client" component={ClientNavigator} />
          <Stack.Screen name="Admin" component={AdminNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
