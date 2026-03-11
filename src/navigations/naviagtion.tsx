import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnBoardingScreen from "../view/screens/splashScreen";
import HomeScreen from "../view/screens/HomeScreen";
import AddPetScreen from "../view/screens/AddPetScreen";
import CartScreen from "../view/screens/CartScreen";

const Stack = createNativeStackNavigator();
const AppNavigatior = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="OnBoardingScreen">
            <Stack.Screen name="OnBoardingScreen" component={OnBoardingScreen} />
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="AddPetScreen" component={AddPetScreen} />
            <Stack.Screen name="CartScreen" component={CartScreen} />
        </Stack.Navigator>
    );
}
export default AppNavigatior;