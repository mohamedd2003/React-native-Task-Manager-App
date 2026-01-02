import HomeScreen from "@/app/src/screens/Home/HomeScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "expo-image";
import { View } from "react-native";
import Toast from 'react-native-toast-message';
import "./global.css";

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerTitle: "",
            headerStyle: {
              backgroundColor: "#ef2c1a",
            },
            headerLeft: () => (
              <Image source="https://www.startchapterone.com/logo.svg" style={{ width: 120, height: 40, marginLeft: 20 }} contentFit="contain" />
            ),
          }}
        />
      </Stack.Navigator>
      <Toast />
    </View>
  );
}