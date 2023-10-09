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
import { BaseUrl } from "../config";
import axios from "axios";
import Appbar from "../componet/Appbar";
import Proposal from "../componet/Proposal";
import socket from "../socket";
import NoNetwork from "../modals/NoNetwork";
import IsErrorModal from "../modals/IsErrorModal";

export default function MyProposals({ navigation }) {
    // const { Dimention, Colors, userToken, setColors, logout } = useContext(AuthContext);
    const { Dimention, Colors, userToken, user } = useContext(AuthContext);

    const [proposals, setproposals] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetchDataError, setIsFetchDataError] = useState(false);
    const Loading = () => {
        if (isLoading)
            return (
                <>
                    <View style={[barakocta.positionAbsolute, barakocta.w100, barakocta.h100, barakocta.bgMuted, barakocta.opacity75]}></View>
                    <View style={[barakocta.positionAbsolute, barakocta.w100, barakocta.h100, barakocta.jcCenter, barakocta.aiCenter]}>
                        <Text style={[barakocta.colorLight, barakocta.t6, { fontFamily: 'Cairo' }]}>جاري التحميل... </Text>
                    </View>
                </>
            )
    }
    const fetchData = () => {
        setIsLoading(true);
        setIsFetchDataError(false);
        console.log("MyProposals FETCHDATA", user);
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        if (user)
            body = { cityIds: [user.city_id] }
        axios
            .get(`${BaseUrl}api/myProposals`, config)
            .then((response) => {
                console.log(response.data);
                setproposals(response.data);
                setIsLoading(false);
            })
            .catch(async (e) => {
                setIsLoading(false);
                setIsFetchDataError(true);
                console.log(e);
                console.log(e.response?.data);
                console.log("MyProposals", e.response?.data?.message);
                console.log("MyProposals", e.response?.status);
                if (e.response.status == 401) {
                    await logout();
                    return
                }
            });
    };
    useEffect(() => {
        console.log("MyProposals");
        fetchData();
    }, []);
    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            fetchData();
        });

        return unsubscribe;
    }, [navigation]);

    const renderPropsosals = proposals?.map((element, index) => {
        return (
            <Proposal proposal={element} navigation={navigation} key={index} />
        )
    })
    return (
        <SafeAreaView
            style={[barakocta.fFill, barakocta.bgLight]}
        >

            <NoNetwork />
            <IsErrorModal isModalVisible={isFetchDataError} CallBack={fetchData} />
            <IsErrorModal isModalVisible={isSearchError} CallBack={search} />
            <ScrollView>
                <View style={[barakocta.fFill, barakocta.aiCenter, barakocta.pt5]}>
                    <Appbar navigation={navigation} />
                    {renderPropsosals}
                </View>
            </ScrollView>
            <Loading />
        </SafeAreaView >
    );

}
