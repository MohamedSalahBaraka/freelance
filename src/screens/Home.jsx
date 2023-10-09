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
import Worker from "../componet/worker";
import NoNetwork from "../modals/NoNetwork";
import IsErrorModal from "../modals/IsErrorModal";
// import 'dotenv/config'


export default function Home({ navigation }) {
    // const { Dimention, Colors, userToken, setColors, logout } = useContext(AuthContext);
    const { Dimention, Colors, userToken, user, setUser, setChats, logout, Chats } = useContext(AuthContext);

    const [keyword, setkeyword] = useState('');
    const [workers, setworkers] = useState();
    const [skils, setskils] = useState();
    const [cities, setcities] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetchDataError, setIsFetchDataError] = useState(false);
    const [isSearchError, setIsSearchError] = useState(false);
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
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        const prepare = (data) => {
            let datafinal = new Array();
            let checked = false;
            data.map((result) => {
                datafinal.push({
                    id: result.id,
                    title: result.name,
                    checked,
                });
            });
            return datafinal;
        };
        const prepareCity = (data) => {
            let datafinal = new Array();
            data.map((result) => {
                let checked = false;
                if (result.id == user?.city_id)
                    checked = true;
                datafinal.push({
                    id: result.id,
                    title: result.name,
                    checked,
                });
            });
            return datafinal;
        };
        let body = {};
        if (user)
            body = { cityIds: [user.city_id] }
        axios
            .post(`${BaseUrl}api/findworkers`, body, config)
            .then((response) => {
                setIsLoading(false);
                setworkers(response.data.workers);
                setskils(prepare(response.data.skils));
                setcities(prepareCity(response.data.cities));
                setUser(response.data.user)
            })
            .catch(async (e) => {
                setIsLoading(false);
                setIsFetchDataError(true);
                console.log(e);
                console.log(e.response?.data);
                console.log("HOME", e.response?.data?.message);
                console.log("HOME", e.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
            });
    };
    const search = () => {
        setIsLoading(true);
        setIsSearchError(false);
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        let bodyParameters = {};
        let skillIds = [];
        let cityIds = [];
        skils
            .filter((cb) => cb.checked === true)
            .map((cate) => {
                skillIds.push(cate.id);
            });
        cities
            .filter((cb) => cb.checked === true)
            .map((cate) => {
                cityIds.push(cate.id);
            });

        if (skillIds.length != 0) {
            bodyParameters.skillIds = skillIds;
        }
        if (cityIds.length != 0) {
            bodyParameters.cityIds = cityIds;
        }
        if (keyword) {
            bodyParameters.keyword = keyword;
        }
        axios
            .post(`${BaseUrl}api/findworkers`, bodyParameters, config)
            .then((response) => {
                console.log(response.data);
                setworkers(response.data.workers);
                setIsLoading(false);
            })
            .catch(async (e) => {
                setIsLoading(false);
                setIsSearchError(true);
                console.log(e);
                console.log(e.response?.data);
                console.log("HOME", e.response?.data?.message);
                console.log("HOME", e.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
            });
    }
    useEffect(() => {
        // console.log("home");
        fetchData();
    }, []);

    const startChat = (id) => {
        // Iterate over the Chats array and find the matching element by id
        // Use the find method instead of forEach for better performance
        let chat = Chats.find(element => element.id == id);
        // If the chat is found, navigate to it and set chatFound to true
        if (chat) {
            navigation.navigate('Chat', { chat: chat });
        } else {
            setIsLoading(true);
            console.log("startChat fetchData");
            const config = {
                headers: { Authorization: `Bearer ${userToken}` },
            };
            axios
                .get(`${BaseUrl}api/startChat/${id}`, config)
                .then((response) => {
                    let user = response.data.user;
                    setChats([user, ...Chats])
                    setIsLoading(false);
                    navigation.navigate('Chat', { chat: user });
                })
                .catch(async (e) => {
                    setIsLoading(false);
                    console.log(e)
                    console.log("startChat", e?.response?.data.message);
                    console.log("startChat", e?.response?.status);
                    if (e?.response?.status == 401) {
                        await logout();
                        return
                    }
                });
        }
    }
    const renderworkers = workers?.map((element, index) => {
        return (
            <Worker Worker={element} navigation={navigation} key={index} onPress={() => {
                startChat(element.id);
            }} />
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
                    <Search keyword={keyword} setKeyword={setkeyword} search={search} />
                    <Categories categories={skils} search={search} setCategories={setskils} Title="المهارات" />
                    <Categories categories={cities} search={search} setCategories={setcities} Title="المدن" />
                    {renderworkers}
                </View>
            </ScrollView>
            <Loading />
        </SafeAreaView >
    );

}
