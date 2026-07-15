import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import StateView from '../components/StateView';
import { useAuth } from '../context/AuthContext';

export default function ProtectedScreen({ navigation, children }) {
  const { isLoggedIn } = useAuth();

  useFocusEffect(
    useCallback(() => {
      if (!isLoggedIn) {
        navigation.navigate('Login');
      }
    }, [isLoggedIn, navigation]),
  );

  if (!isLoggedIn) {
    return (
      <StateView
        type="empty"
        title="Login dibutuhkan"
        message="Silakan login untuk membuka fitur ini."
      />
    );
  }

  return children;
}
