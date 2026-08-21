import { Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold, useFonts } from '@expo-google-fonts/poppins';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MemberDemoProvider } from '@/lib/member-demo/store';

export default function RootLayout() {
  const [loaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  if (!loaded) return null;
  return <MemberDemoProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }} /></MemberDemoProvider>;
}
