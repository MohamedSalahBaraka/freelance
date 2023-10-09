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
import React, { useContext, useState, useEffect } from "react";
import { FontAwesome5 } from '@expo/vector-icons';
import barakocta from "../../Styles/barakocta";
import { AuthContext } from "../context/AuthContext";
import { BaseUrl, ImageUrl } from "../config";
import axios from "axios";
import Search from "../componet/Search";
import Appbar from "../componet/Appbar";
import Categories from "../componet/Categories";
import Gig from "../componet/Gig";
// import 'dotenv/config'

export default function Chats({ navigation }) {
    // const { Dimention, Colors, userToken, setColors, logout } = useContext(AuthContext);
    const { Dimention, Colors, Chats } = useContext(AuthContext);
    useEffect(() => {
        // console.log("home", Chats);
    }, []);
    const Chat = ({ chat }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    navigation.navigate('Chat', { chat });
                }}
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
                <View>
                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t4]}>{chat.name}</Text>
                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { width: Dimention.width * 0.6 }]} numberOfLines={1}>{chat.message.at(-1)?.content}</Text>
                </View>
            </TouchableOpacity>
        )
    }
    const renderChats = Chats?.map((element, index) => {
        return (
            <Chat chat={element} key={index} />
        )
    });
    return (
        <SafeAreaView
            style={[barakocta.fFill, barakocta.bgLight]}
        >
            <ScrollView>
                <View style={[barakocta.fFill, barakocta.p3, barakocta.pt5]}>
                    <Appbar navigation={navigation} />
                    {renderChats}
                </View>
            </ScrollView>
        </SafeAreaView >
    );

}
