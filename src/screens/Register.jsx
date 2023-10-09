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
    Alert,
} from "react-native";
import React, { useContext, useState, useEffect } from "react";
import * as Linking from 'expo-linking';
import barakocta from "../../Styles/barakocta";
import * as ImagePicker from 'expo-image-picker';
import { AuthContext } from "../context/AuthContext";
import { Picker } from "@react-native-picker/picker";
import { BaseUrl } from "../config";
import axios from "axios";
import Categories from "../componet/Categories";

export default function Register({ navigation }) {
    const { Dimention, Colors, userToken, expoToken, setUserToken, setUser, save } = useContext(AuthContext);
    const [PhoneError, setPhoneError] = useState();
    const [password, setPassword] = useState();
    const [passwordConfirm, setpasswordConfirm] = useState();
    const [name, setname] = useState();
    const [phone, setphone] = useState();
    const [neighbourhood, setneighbourhood] = useState();
    const [skils, setskils] = useState();
    const [city_id, setcity_id] = useState();
    const [cities, setcities] = useState();
    const [PickedImagePath, setPickedImagePath] = useState();
    const [isLoading, setIsLoading] = useState(false);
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
    const showImagePicker = async () => {
        // Ask the user for the permission to access the media library 
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            alert("You've refused to allow this appp to access your photos!");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync();

        // Explore the result
        console.log(result);

        if (!result.canceled) {
            setPickedImagePath(result.uri);
            console.log(result.uri);
        }
    }
    const openCamera = async () => {
        // Ask the user for the permission to access the camera
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

        if (permissionResult.granted === false) {
            alert("You've refused to allow this appp to access your camera!");
            return;
        }

        const result = await ImagePicker.launchCameraAsync();

        // Explore the result
        console.log(result);

        if (!result.canceled) {
            setPickedImagePath(result.uri);
            console.log(result.uri);
        }
    }
    const register = () => {
        if (typeof password == "undefined" || password == "") {
            Alert.alert("خطأ", "عليك اضافة كلمة اسر");
            return;
        }
        if (typeof name == "undefined" || name == "") {
            Alert.alert("خطأ", "عليك اضافة الأسم");
            return;
        }
        if (typeof phone == "undefined" || phone == "") {
            Alert.alert("خطأ", "عليك اضافة رقم الهاتف");
            return;
        } if (typeof neighbourhood == "undefined" || neighbourhood == "") {
            Alert.alert("خطأ", "عليك اضافة الحي");
            return;
        }
        if (typeof city_id == "undefined" || city_id == "") {
            Alert.alert("خطأ", "عليك اضافة المدينة");
            return;
        }
        let selectedskils = [];
        skils
            .filter((cb) => cb.checked === true)
            .map((cate) => {
                selectedskils.push(cate.id);
            });
        setIsLoading(true);
        if (password == passwordConfirm) {
            let data = new FormData();
            data.append("name", name);
            data.append("phone", phone);
            data.append("password", password);
            data.append("neighbourhood", neighbourhood);
            data.append("city_id", city_id);
            data.append("type", "user");
            data.append("skils", selectedskils);
            if (PickedImagePath != null) {
                console.log(PickedImagePath);
                let myStr = PickedImagePath;
                let strArray = myStr.split("/");
                let fileName = strArray[strArray.length - 1];

                console.log(fileName);
                data.append("photo", {
                    uri: PickedImagePath,
                    name: fileName,
                    type: "image/jpeg",
                });
            }
            const config = {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            };
            axios
                .post(`${BaseUrl}register`, data, config)
                .then((response) => {
                    setUserToken(response.data.token);
                    save("userToken", response.data.token);
                })
                .catch((e) => {
                    console.log(e);
                    console.log(e?.response?.data);
                    setPhoneError(e?.response?.data.errors.phone);
                    setIsLoading(false)
                });
        } else {
            Alert.alert("خطأ", "كلمة السر غير متطابقة مع التأكيد");
            setPassword("");
            setpasswordConfirm("");
            setIsLoading(false)
        }
    };
    const fetchData = () => {
        setIsLoading(true);
        console.log("DISh fetchData");
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        const prepareSkils = (data) => {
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
        axios
            .get(`${BaseUrl}bids/createData`, config)
            .then((response) => {
                setskils(prepareSkils(response.data.skils));
                setcities(response.data.citis)
                setcity_id(response.data.citis[0]?.id)
                setIsLoading(false);
            })
            .catch(async (e) => {
                console.log("DISh", e.response.data.message);
                console.log("DISh", e.response.status);
                if (e.response.status == 401) {
                    await logout();
                    return
                }
            });
    };
    useEffect(() => {
        console.log("home");
        fetchData();
    }, []);
    const renderCities = cities?.map((item, index) => {
        return (
            <Picker.Item label={item.name} value={item.id} key={item.id} />
        );
    });
    return (
        <SafeAreaView
            style={[barakocta.fFill]}
        >
            <ScrollView>
                <View style={[barakocta.jcCenter, { height: Dimention.height * 0.4, borderBottomEndRadius: Dimention.height * 0.1, borderBottomStartRadius: Dimention.height * 0.1, width: '100%', backgroundColor: Colors.primary }]}>

                    {/* <Image
                        source={require('../../assets/Mobile-login-pana.png')}
                        resizeMode={"contain"}
                        style={[barakocta.mxAuto, { width: Dimention.height * 0.3, height: Dimention.height * 0.3 }, barakocta.my0, barakocta.p0]} /> */}
                </View>
                <View style={[{ backgroundColor: Colors.white, borderRadius: 30 }, barakocta.pt3, barakocta.px2, barakocta.positionRelative, barakocta.m4, { top: -100 }]} >
                    {/* <Image
                        source={require('../../assets/icon2.png')}
                        resizeMode={"contain"}
                        style={[barakocta.mxAuto, { width: Dimention.height * 0.17, height: Dimention.height * 0.17 }, barakocta.my0, barakocta.p0]} /> */}
                    <Text style={[barakocta.tCenter, { color: Colors.tertiary, fontFamily: 'ElMessiri', fontSize: 24 },]}>الشعار</Text>
                    <Text style={[barakocta.tStart, { color: Colors.tertiary, fontFamily: 'Cairo', fontSize: 20 },]}>تسجيل حساب جديد</Text>
                    <Text style={[{ fontFamily: 'Cairo' }]}>الاسم</Text>
                    <TextInput
                        value={name}
                        onChangeText={setname}
                        style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                    <Text style={[{ fontFamily: 'Cairo' }]}>رقم الهاتف</Text>
                    <TextInput
                        value={phone}
                        onChangeText={setphone}
                        keyboardType="numeric"
                        style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                    <Text style={[barakocta.colorDanger]}>{PhoneError}</Text>
                    <Text style={[{ fontFamily: 'Cairo' }]}>كلمة السر</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                        style={[{ borderWidth: 1, borderRadius: 5, padding: 5, borderColor: '#999' }, barakocta.w75, barakocta.mb3,]} />
                    <Text style={[{ fontFamily: 'Cairo' }]}>أكد كلمة السر</Text>
                    <TextInput
                        value={passwordConfirm}
                        onChangeText={setpasswordConfirm}
                        secureTextEntry={true}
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
                    {PickedImagePath ?
                        <Image
                            source={{ uri: PickedImagePath }}
                            resizeMode={"contain"}
                            style={[barakocta.mxAuto, { width: Dimention.height * 0.17, height: Dimention.height * 0.17 }, barakocta.my0, barakocta.p0]} />
                        : null}
                    <View style={[barakocta.fRow]}>
                        <TouchableOpacity
                            style={[barakocta.p3, barakocta.my2, { backgroundColor: Colors.primary, width: Dimention.height * 0.17, borderRadius: 30 }, barakocta.mxAuto]}
                            onPress={openCamera}
                        >
                            <Text style={[barakocta.tCenter, { color: Colors.white, fontFamily: 'Cairo', fontSize: 16 },]}>التقاط صورة</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[barakocta.p3, barakocta.my2, { backgroundColor: Colors.primary, width: Dimention.height * 0.17, borderRadius: 30 }, barakocta.mxAuto]}
                            onPress={showImagePicker}
                        >
                            <Text style={[barakocta.tCenter, { color: Colors.white, fontFamily: 'Cairo', fontSize: 16 },]}>رفع صورة</Text>
                        </TouchableOpacity>
                    </View>
                    {/* <View style={[barakocta.fRow, barakocta.my2, barakocta.jcEnd]}>
                        <TouchableOpacity
                            onPress={() => { Linking.openURL('https://habsha.top/page/privacyPolicy'); }}
                        >
                            <Text style={[{ color: '#1850a5', fontFamily: 'Cairo' }]}>بتسجيل حسابك انت توافق على  سياسة الخصوصية</Text>
                        </TouchableOpacity>
                    </View> */}
                    <TouchableOpacity
                        style={[barakocta.p3, { backgroundColor: Colors.secondary, width: Dimention.height * 0.17, borderRadius: 30 }, barakocta.mxAuto]}
                        onPress={() => {
                            register();
                        }}
                    >
                        <Text style={[barakocta.tCenter, { color: Colors.white, fontFamily: 'Cairo', fontSize: 16 },]}>سجل حسابك</Text>
                    </TouchableOpacity>
                    <View style={[barakocta.fRow, barakocta.my2, barakocta.jcEnd]}>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('Login');
                            }}
                        >
                            <Text style={[{ color: '#1850a5', fontFamily: 'Cairo' }]}>سجل دخولك</Text>
                        </TouchableOpacity>
                        <Text style={[{ fontFamily: 'Cairo' }]}> لديك حساب </Text>
                    </View>
                </View>
            </ScrollView>
            <Loading />
        </SafeAreaView >
    );
}