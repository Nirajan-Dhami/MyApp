import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../constants/theme';

export default function Index() {
  const { isLoggedIn, loading } = useAuth();
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.bg.primary }}>
        <ActivityIndicator color={Colors.accent.cyan} size="large" />
      </View>
    );
  }
  return <Redirect href={isLoggedIn ? '/(tabs)' : '/login'} />;
}
