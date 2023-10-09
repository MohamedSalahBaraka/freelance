import React, { createContext, useEffect, useState } from "react";
export const AuthContext = createContext();
import * as SecureStore from "expo-secure-store";
import { BaseUrl } from "../config";
import { io } from "socket.io-client";
import axios from "axios";
import * as Notifications from "expo-notifications";
import { useNotification } from "../../useNotifcation";
import { Dimensions } from "react-native";
import socket from "../socket";
import { Audio } from 'expo-av';

async function save(key, value) {
  await SecureStore.setItemAsync(key, value);
}
async function deleteItem(key) {
  await SecureStore.deleteItemAsync(key);
}

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isvalidworker, setisvalidworker] = useState(null);
  const [Chats, setChats] = useState([]);
  const [sound, setSound] = useState();
  const [isLoaded, setisLoaded] = useState();
  // const [expoToken, setexpoToken] = useState(null);
  const [loginMessage, setloginMessage] = useState(null);
  const [Colors, setColors] = useState({
    primary: '#043565',
    secondary: '#449DD1',
    black: '#010400',
    white: '#FFFBFC',
  });
  const [Dimention, setDimention] = useState({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });
  // const { registerForPushNotificationsAsync, handleNotificationResponse } =
  //   useNotification();

  async function playSound() {
    // Load the local file
    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/notification.mp3')
    );
    // Store the sound instance in state
    setSound(sound);
    // Play the sound
    await sound.playAsync();
  }

  // Unload the sound when component unmounts
  useEffect(() => {
    return sound ? () => {
      sound.unloadAsync();
    } : undefined;
  }, [sound]);

  const login = (phone, password, setIsLoading) => {
    setIsLoading(true);
    let type = 'user';
    axios
      .post(`${BaseUrl}login`, {
        phone,
        password,
      })
      .then((response) => {
        setUserToken(response.data.token);
        socket.auth = { token: response.data.token }
        socket.connect();
        save("userMain", response.data.user);
        save("userToken", response.data.token);
        console.log("Login responce", response.data);
        setUser(response.data.user);
        setIsLoading(false);
      })
      .catch((e) => {
        console.log(e);
        console.log("LOGIN", e.response.data);
        if (e.response.status === 422) {
          setloginMessage(e.response.data.message);
        }
        setIsLoading(false);
      });
  };
  const logout = async () => {
    const config = {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    };
    await axios
      .get(`${BaseUrl}api/logout`, config)
      .then(async (response) => {
        setUserToken(null);
        setUser(null);
        await deleteItem("userToken");
        await deleteItem("user");
      })
      .catch(async (e) => {
        console.log(e);
        setUserToken(null);
        setUser(null);
        await deleteItem("userToken");
        await deleteItem("user");
      });
  };
  // This function takes a date string and a number of days as parameters
  // It returns true if the date string is valid and not expired
  // It returns false otherwise
  const isDateValidAndNotExpired = (dateString) => {
    // Parse the date string into a Date object
    var date = new Date(dateString);
    // Check if the date object is valid
    if (date instanceof Date && !isNaN(date)) {
      // Get the current date
      var today = new Date();
      // Calculate the expiration date by adding the number of days to the date object
      var expirationDate = new Date(date);
      // Compare the expiration date with the current date
      // Return true if the expiration date is greater than or equal to the current date
      // Return false otherwise
      return expirationDate >= today;
    } else {
      // Return false if the date object is invalid
      return false;
    }
  }

  const IsLoggedIn = async () => {
    try {
      let result = await SecureStore.getItemAsync("userToken");
      if (result) {
        setUserToken(result);
        socket.auth = { token: result }
        socket.connect();
        const config = {
          headers: { Authorization: `Bearer ${result}` },
        }
        await axios.get(BaseUrl + 'api/user', config).then((responce) => {
          setUser(responce.data);
          setisvalidworker(isDateValidAndNotExpired(responce.data.finshdate) && responce.data.ust == "fullWorker")
          setisLoaded(true)
        }).catch((e) => {
          console.log(e);
          setisLoaded(true)
        })
      } else {
        setUserToken(null);
        setisLoaded(true)
      }

    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    IsLoggedIn();

    // async function getToken() {
    //   let token = await registerForPushNotificationsAsync();
    //   setexpoToken(token);
    //   console.log(token);
    // }
    // getToken();
    // Notifications.setNotificationHandler({
    //   handleNotification: async () => ({
    //     shouldShowAlert: true,
    //     shouldPlaySound: true,
    //     shouldSetBadge: true,
    //   }),
    // });
    // const responseListener =
    //   Notifications.addNotificationResponseReceivedListener(
    //     handleNotificationResponse
    //   );


    // return () => {
    //   if (responseListener) {
    //     Notifications.removeNotificationSubscription(responseListener);
    //   }
    // };
  }, []);
  useEffect(() => {
    let chaties;
    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
    socket.on("users", (users) => {
      setChats(Object.values(users));
      chaties = Object.values(users);
      // console.log(users);
    });
    socket.on("private message", ({ message, userId }) => {
      // console.log('Chats', chaties);
      playSound()
      let chati = []
      chaties.forEach(element => {
        if (element?.id == userId) {
          element.message.push(message);
          chati.unshift(element);
        } else
          chati.push(element);
        // console.log(element, user?.id);
      });
      // console.log('Chati', chati)
      setChats(chati);

    });

    socket.on("connect_error", (err) => {
      console.log(`connect_error due to ${err.message}`);
      // handle the error here
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('users');
      socket.off('message');
      socket.off('connect_error');
    };
  }, []);
  return (
    <AuthContext.Provider
      value={{
        login,
        logout,
        isvalidworker,
        Colors,
        setColors,
        setChats,
        Chats,
        isLoaded,
        setisLoaded,
        Dimention,
        // expoToken,
        userToken,
        loginMessage,
        save,
        setUserToken,
        setUser,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};
