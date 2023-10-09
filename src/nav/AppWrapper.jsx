import { ActivityIndicator, Button, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import React, { useContext, useState } from "react";
import Home from "../screens/Home";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from "@react-navigation/stack";
import * as SplashScreen from "expo-splash-screen";
import Setting from "../screens/Setting";
import AddGig from "../modals/AddGig";
import AddProposal from '../modals/AddProposal'
import EditGig from '../modals/EditGig'
import EditProposal from '../modals/EditProposal'
import GigScreen from "../modals/GigScreen";
import Chats from "../screens/Chats";
import Gigs from "../screens/Gigs";
import Chat from "../screens/Chat";
import MyGig from "../screens/MyGig";
import Login from "../screens/Login";
import { AuthContext } from "../context/AuthContext";
import UpdateInfo from "../modals/UpdateInfo";
import UpdatePassword from "../modals/UpdatePassword";
import MyProposals from "../screens/MyProposals";
import Register from "../screens/Register";
import SubscriptionScreen from "../modals/SubscriptionScreen";


const Drawer = createDrawerNavigator();
const RootStack = createStackNavigator();
function Drawernavigator({ navigation }) {
  const { isvalidworker } = useContext(AuthContext);
  return (
    <Drawer.Navigator
      initialRouteName='Home'
      screenOptions={{
        headerShown: false,
        drawerType: 'slide',
        drawerPosition: 'right',
      }}>
      <Drawer.Screen name="Home" component={Home} options={{ title: "الرئيسية" }} />
      {isvalidworker && <Drawer.Screen name="Gigs" component={Gigs} options={{ title: "الأعمال المعروضة" }} />}
      <Drawer.Screen name="MyGig" component={MyGig} options={{ title: "أعمالي" }} />
      {isvalidworker && <Drawer.Screen name="MyProposals" component={MyProposals} options={{ title: "عروضي" }} />}
      <Drawer.Screen name="Chats" component={Chats} options={{ title: "الدردشات" }} />
      <Drawer.Screen name="Setting" component={Setting} options={{ title: "الاعدادات" }} />
    </Drawer.Navigator>
  );
}

export default function Appwraper() {

  const { userToken, isLoaded } = useContext(AuthContext);
  if (isLoaded) {
    SplashScreen.hideAsync();
  } else
    return null


  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName='drawer'
        screenOptions={{
          headerShown: false,
        }}>
        {userToken !== null ? <>
          <RootStack.Group>
            <RootStack.Screen name="Chat" component={Chat} />
            <RootStack.Screen name="drawer" component={Drawernavigator} />
          </RootStack.Group>
          <RootStack.Group screenOptions={{ presentation: 'transparentModal' }}>
            <RootStack.Screen name="GigScreen" component={GigScreen} />
            <RootStack.Screen name="SubscriptionScreen" component={SubscriptionScreen} />
            <RootStack.Screen name="AddGig" component={AddGig} />
            <RootStack.Screen name="EditGig" component={EditGig} />
            <RootStack.Screen name="AddProposal" component={AddProposal} />
            <RootStack.Screen name="EditProposal" component={EditProposal} />
            <RootStack.Screen name="UpdateInfo" component={UpdateInfo} />
            <RootStack.Screen name="UpdatePassword" component={UpdatePassword} />
          </RootStack.Group>
        </> :
          <RootStack.Group>
            <RootStack.Screen name="Login" component={Login} />
            <RootStack.Screen name="Register" component={Register} />
          </RootStack.Group>}
      </RootStack.Navigator>

    </NavigationContainer>
  );
}
