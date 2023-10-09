import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    Text,
    TextInput,
    View,
    ScrollView,
    TouchableOpacity,
    Pressable,
    Alert,
} from "react-native";
import React, { useContext, useState, useEffect } from "react";
import barakocta from "../../Styles/barakocta";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { BaseUrl, ImageUrl } from "../config";
import NoNetwork from "./NoNetwork";
import IsErrorModal from "./IsErrorModal";

export default function UpdateInfo({ navigation, route }) {

    const { Dimention, Colors, userToken, logout, user, save } = useContext(AuthContext);
    const { proposal } = route.params ? route.params : {};
    const [price, setprice] = useState(`${proposal?.price}`);
    const [pierod, setpierod] = useState(`${proposal?.pierod}`);
    const [details, setdetails] = useState(proposal?.details);
    const [isLoading, setIsLoading] = useState(false);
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
    const sendForm = () => {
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
        setIsLoading(true);
        setIssendFormError(false);

        const config = {
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
        };
        let body = { id: proposal.id, price, pierod, details };
        console.log(body);
        axios
            .post(`${BaseUrl}api/updateProposal`, body, config)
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
                    <IsErrorModal isModalVisible={issendFormError} CallBack={sendForm} />
                    <ScrollView style={[barakocta.p3, barakocta.pt4]}>
                        <Text style={[barakocta.tRight, barakocta.mb3, { color: Colors.black, fontFamily: 'Cairo', fontSize: 20 },]}>تحديث بيانات العرض</Text>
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
