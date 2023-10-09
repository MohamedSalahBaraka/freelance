import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    Text,
    TextInput,
    View,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
} from "react-native";
import React, { useContext, useState, useEffect, useRef } from "react";
import barakocta from "../../Styles/barakocta";
import { AuthContext } from "../context/AuthContext";
import { BaseUrl, ImageUrl } from "../config";
import axios from "axios";
import Search from "../componet/Search";
import Appbar from "../componet/Appbar";
import Categories from "../componet/Categories";
import Gig from "../componet/Gig";
import AutoGrowTextInput from "../componet/AutoGrowTextInput";
import { Feather } from '@expo/vector-icons';
import ChatScreen from "../componet/ChatScreen";
import { Audio } from 'expo-av';
import socket from "../socket";
// import 'dotenv/config'

export default function Chat({ navigation, route }) {
    // const { Dimention, Colors, userToken, setColors, logout } = useContext(AuthContext);
    const { Dimention, Colors, setChats, Chats, user } = useContext(AuthContext);

    const [text, setText] = useState();
    const [sound, setSound] = React.useState();
    const { chat } = route.params ? route.params : {};
    useEffect(() => {
        // console.log(chat.message);
        scrollToBottom();
    }, [])
    const scrollViewRef = useRef();

    const scrollToBottom = () => {
        scrollViewRef.current.scrollToEnd({ animated: true });
    };
    async function playSound() {
        // Load the local file
        const { sound } = await Audio.Sound.createAsync(
            require('../../assets/sentmessage.mp3')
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

    // A function that sends a message to another user via a socket connection
    const sendMessage = () => {
        // Return if the text input is empty
        if (text === "") {
            return;
        }

        // Get the current date and time and format them as strings
        const now = new Date();
        const dateString = now.toLocaleDateString();
        const timeString = now.toLocaleTimeString();

        // Play a sound effect
        playSound();

        // Create an object with the message content, date, time, and sender information
        const message = {
            content: text,
            create_at: `${dateString} ${timeString}`,
            isfrom: true,
        };

        // Update the chat array with the new message and move the current chat to the front
        const updatedChats = [];
        Chats.forEach((element) => {
            if (element?.id === chat.id) {
                element.message.push(message);
                updatedChats.unshift(element);
            } else {
                updatedChats.push(element);
            }
        });
        setChats(updatedChats);

        // Clear the text input and scroll to the bottom of the chat window
        setText("");
        scrollToBottom();

        // Emit a "private message" event with the message content and recipient id to the socket server
        socket.emit("private message", { content: text, touser: chat.id });
    };

    return (
        <SafeAreaView
            style={[barakocta.fFill, barakocta.bgLight]}
        >
            <View style={[barakocta.fFill, barakocta.aiCenter, barakocta.pt5]}>
                <View
                    style={[barakocta.fRow, barakocta.p2, { borderBottomWidth: 1, borderStyle: 'dotted' }]}>
                    {chat.photo ?
                        <Image
                            source={{ uri: BaseUrl + chat.photo }}
                            resizeMode={"contain"}
                            style={[{ borderRadius: 35, width: 70, height: 70 }, barakocta.mr2]} />
                        :
                        <Image
                            source={require('../../assets/OIP.jpeg')}
                            resizeMode={"contain"}
                            style={[{ borderRadius: 35, width: 70, height: 70 }, barakocta.mr2]} />
                    }
                    <View style={[barakocta.fFill, barakocta.jcCenter]}>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t4]}>{chat.name}</Text>
                    </View>
                </View>
                <ScrollView ref={scrollViewRef} style={[barakocta.fFill, barakocta.w100]}>
                    <ChatScreen message={chat.message} />
                </ScrollView>
                <View
                    style={[barakocta.fRow, barakocta.p3, barakocta.aiCenter]}
                >
                    <TouchableOpacity
                        onPress={() => {
                            sendMessage();
                        }}
                    >
                        <Feather name="arrow-left" size={30} color="black" />
                    </TouchableOpacity>
                    <AutoGrowTextInput text={text} setText={setText} />
                </View>
            </View>
        </SafeAreaView >
    );

}
