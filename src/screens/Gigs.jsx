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
import socket from "../socket";
import NoNetwork from "../modals/NoNetwork";
import IsErrorModal from "../modals/IsErrorModal";
// import 'dotenv/config'

export default function Home({ navigation }) {
    // const { Dimention, Colors, userToken, setColors, logout } = useContext(AuthContext);
    const { Dimention, Colors, userToken, user } = useContext(AuthContext);

    const [keyword, setkeyword] = useState('');
    const [gigs, setgigs] = useState();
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
        console.log("HOME FETCHDATA", user);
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
            .post(`${BaseUrl}api/home`, body, config)
            .then((response) => {
                console.log(response.data);
                setgigs(response.data.bids);
                setskils(prepare(response.data.skils));
                setcities(prepareCity(response.data.cities));
                setIsLoading(false);
            })
            .catch(async (e) => {
                setIsLoading(false);
                setIsFetchDataError(true);
                console.log(e);
                console.log(e.response?.data);
                console.log("HOME", e.response?.data?.message);
                console.log("HOME", e.response?.status);
                if (e.response.status == 401) {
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
            .post(`${BaseUrl}api/home`, bodyParameters, config)
            .then((response) => {
                console.log(response.data);
                setgigs(response.data.bids);
                setIsLoading(false);
            })
            .catch(async (e) => {
                setIsLoading(false);
                setIsSearchError(true);
                console.log(e);
                console.log(e.response?.data);
                console.log("HOME", e.response?.data?.message);
                console.log("HOME", e.response?.status);
                if (e.response.status == 401) {
                    await logout();
                    return
                }
            });
    }
    useEffect(() => {
        console.log("home");
        fetchData();
    }, []);

    const renderGigs = gigs?.map((element, index) => {
        return (
            <Gig Gig={element} navigation={navigation} key={index} />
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
                    {renderGigs}
                </View>
            </ScrollView>
            <Loading />
        </SafeAreaView >
    );

}
