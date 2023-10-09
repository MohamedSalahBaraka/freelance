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
    Pressable,
    Alert,
} from "react-native";
import React, { useContext, useState, useEffect } from "react";
import barakocta from "../../Styles/barakocta";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { BaseUrl, ImageUrl } from "../config";
import Categories from "../componet/Categories";
import { Picker } from "@react-native-picker/picker";
import NoNetwork from "./NoNetwork";
import IsErrorModal from "./IsErrorModal";


export default function EditGig({ navigation, route }) {

    const { Dimention, Colors, userToken, logout, user, save } = useContext(AuthContext);
    const { id } = route.params ? route.params : {};
    const [price, setprice] = useState();
    const [pierod, setpierod] = useState();
    const [details, setdetails] = useState();
    const [title, settitle] = useState();
    const [skils, setskils] = useState();
    const [neighbourhood, setneighbourhood] = useState();
    const [city_id, setcity_id] = useState();
    const [cities, setcities] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetchDataError, setIsFetchDataError] = useState(false);
    const [issendFormError, setIssendFormError] = useState(false);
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
        setIsFetchDataError(false)
        console.log("DISh fetchData");
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        const prepareSkils = (data, userdata) => {
            let datafinal = new Array();
            data.map((result) => {
                let checked = false;
                userdata.forEach(element => {
                    if (result.id == element)
                        checked = true;
                });
                datafinal.push({
                    id: result.id,
                    title: result.name,
                    checked,
                });
            });
            return datafinal;
        };
        axios
            .get(`${BaseUrl}api/bids/edit/${id}`, config)
            .then((response) => {
                console.log(response.data.bid.price);
                setskils(prepareSkils(response.data.skils, response.data.bid.skils));
                setcities(response.data.citis)
                setcity_id(response.data.bid.city_id)
                setprice(`${response.data.bid.price}`)
                setpierod(`${response.data.bid.pierod}`)
                setdetails(response.data.bid.details)
                settitle(response.data.bid.title)
                setneighbourhood(response.data.bid.neighbourhood)
                setIsLoading(false);
            })
            .catch(async (e) => {
                console.log("DISh", e?.response?.data.message);
                console.log("DISh", e?.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
                setIsLoading(false);
                setIsFetchDataError(true);
            });
    };
    useEffect(() => {
        console.log("home");
        fetchData();
    }, []);
    const sendForm = () => {
        if (typeof title == "undefined" || title == "") {
            Alert.alert("خطأ", "عليك اضافة العنوان");
            return;
        }
        if (typeof price == "undefined" || price == "") {
            Alert.alert("خطأ", "عليك اضافة السعر");
            return;
        }
        if (typeof pierod == "undefined" || pierod == "") {
            Alert.alert("خطأ", "عليك اضافة المدة الزمنية");
            return;
        }
        if (typeof details == "undefined" || details == "") {
            Alert.alert("خطأ", "عليك اضافة التفاصيل");
            return;
        }
        if (typeof neighbourhood == "undefined" || neighbourhood == "") {
            Alert.alert("خطأ", "عليك اضافة الحي");
            return;
        }
        if (typeof city_id == "undefined" || city_id == "") {
            Alert.alert("خطأ", "عليك اضافة المدينة");
            return;
        }
        setIsLoading(true);
        setIssendFormError(false)
        let selectedskils = [];
        skils
            .filter((cb) => cb.checked === true)
            .map((cate) => {
                selectedskils.push(cate.id);
            });
        console.log("CheakOut sendForm");
        const config = {
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
        };
        let body = { id, title, price, pierod, details, neighbourhood, city_id, skils: selectedskils };
        axios
            .put(`${BaseUrl}api/bids`, body, config)
            .then((response) => {
                // navigation.navigate("SuccessOrder");
                // getuser();
                Alert.alert('تم', "تم تحديث البيانات بنجاح");
                setIsLoading(false);
                navigation.goBack();
            })
            .catch(async (e) => {
                console.log("CheakOut", e?.response?.data.message);
                console.log("CheakOut", e?.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
                // navigation.navigate("Faild");
                setIsLoading(false);
                setIssendFormError(true)
            });
    };
    const renderCities = cities?.map((item, index) => {
        return (
            <Picker.Item label={item.name} value={item.id} key={item.id} />
        );
    });
    return (
        <SafeAreaView
            style={[barakocta.fFill]}
        >
            <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'flex-end', backgroundColor: 'transparent', }}>
                <Pressable onPress={() => {
                    navigation.goBack()
                }} style={[{ height: "60%", width: '100%', position: 'relative', top: 27, backgroundColor: Colors.black, opacity: 0.15 }]}></Pressable>
                <View style={[{ height: "50%", width: '100%', overflow: 'hidden', backgroundColor: Colors.white, borderTopEndRadius: 50, borderTopStartRadius: 50 }]}>
                    <NoNetwork />
                    <IsErrorModal isModalVisible={isFetchDataError} CallBack={fetchData} />
                    <IsErrorModal isModalVisible={issendFormError} CallBack={sendForm} />

                    <ScrollView style={[barakocta.p3, barakocta.pt4]}>
                        <Text style={[barakocta.tRight, barakocta.mb3, { color: Colors.black, fontFamily: 'Cairo', fontSize: 20 },]}>تعديل بيانات العمل</Text>
                        <Text style={[{ fontFamily: 'Cairo' }]}>العنوان</Text>
                        <TextInput
                            value={title}
                            onChangeText={settitle}
                            style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                        <Text style={[{ fontFamily: 'Cairo' }]}>تفاصيل </Text>
                        <TextInput
                            value={details}
                            onChangeText={setdetails}
                            style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb0,]}
                            multiline={true}
                            numberOfLines={4} />
                        <Text style={[{ fontFamily: 'Cairo' }]}>السعر</Text>
                        <TextInput
                            value={price}
                            keyboardType="numeric"
                            onChangeText={setprice}
                            style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                        <Text style={[{ fontFamily: 'Cairo' }]}>الفترة الزمنية</Text>
                        <TextInput
                            value={pierod}
                            keyboardType="numeric"
                            onChangeText={setpierod}
                            style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                        <Categories categories={skils} setCategories={setskils} search={() => { }} Title='المهارات' />
                        <Text style={[{ fontFamily: 'Cairo' }]}>المدينة</Text>
                        <Picker
                            style={[
                                barakocta.bgLight,
                                barakocta.w75,
                                barakocta.mxAuto,
                                barakocta.br1,
                                barakocta.mb0
                            ]}
                            selectedValue={city_id}
                            onValueChange={(itemValue, itemIndex) => {
                                setcity_id(itemValue);
                            }}
                        >
                            {renderCities}
                        </Picker>
                        <Text style={[{ fontFamily: 'Cairo' }]}>الحي</Text>
                        <TextInput
                            value={neighbourhood}
                            onChangeText={setneighbourhood}
                            style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb0,]} />
                        <TouchableOpacity
                            style={[barakocta.p3, { backgroundColor: Colors.secondary, width: Dimention.height * 0.17, borderRadius: 30 }, barakocta.mxAuto]}
                            onPress={() => {
                                sendForm();
                            }}
                        >
                            <Text style={[barakocta.tCenter, { color: Colors.white, fontFamily: 'Cairo', fontSize: 16 },]}>حفظ</Text>
                        </TouchableOpacity>
                        <View style={{ height: 50 }}></View>
                    </ScrollView>
                    <Loading />
                </View>
            </View>
        </SafeAreaView >
    );
}
