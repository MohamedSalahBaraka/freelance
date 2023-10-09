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
import { Ionicons } from '@expo/vector-icons';
import barakocta from "../../Styles/barakocta";
import axios from "axios";
import { BaseUrl } from "../config";
import { AuthContext } from "../context/AuthContext";
import Proposal from "../componet/Proposal";

export default function GigScreen({ navigation, route }) {

    const { Dimention, Colors, user, userToken, setChats, Chats } = useContext(AuthContext);
    const { Gig } = route.params ? route.params : {};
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
    const Tag = ({ Title }) => {
        return (
            <View style={[barakocta.px1, { transform: [{ scaleX: -1 }] }, barakocta.fRow, barakocta.jcCenter, barakocta.aiCenter]}>
                <Text style={[barakocta.tRight, { fontFamily: 'Cairo' }, barakocta.colorMuted, barakocta.t3]}>{Title},</Text>
            </View>
        )
    }
    const renderTags = Gig?.skills?.map((element, index) => {
        return <Tag Title={element} key={index} />
    });

    const renderPropsosals = Gig.proposals?.map((element, index) => {
        return (
            <Proposal proposal={element} navigation={navigation} key={index} onPress={() => {
                startChat(element.user_id);
            }} />
        )
    })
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
    const markAsdone = () => {
        setIsLoading(true);
        console.log("markAsdone fetchData");
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        axios
            .get(`${BaseUrl}api/markBidAsDone/${Gig.id}`, config)
            .then((response) => {
                Gig.done = 1;
            })
            .catch(async (e) => {
                setIsLoading(false);
                console.log("markAsdone", e?.response?.data.message);
                console.log("markAsdone", e?.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
            });
    }
    const deleteGIGById = () => {
        // Use axios.delete() to send a delete request
        return axios.delete(BaseUrl + "api/bids" + `/${Gig.id}`, {
            headers: {
                "Authorization": "Bearer " + userToken,
            },
            timeout: 5000 // 5 seconds
        });
    };
    const showConfirmDialog = () => {
        return Alert.alert(
            "هل انت متأكد؟",
            "هل انت متاكد من حذف العمل",
            [
                // The "Yes" button
                {
                    text: "حذف",
                    onPress: () => {
                        deleteGIGById()
                            .then(response => {
                                // Do something with the response
                                console.log(response.data);
                                Alert.alert('تم', "تم تحديث الحذف");
                                navigation.goBack();
                            })
                            .catch(error => {
                                // Handle the error
                                console.error(error);
                            });
                    },
                },
                // The "No" button
                // Does nothing but dismiss the dialog when tapped
                {
                    text: "تراجع",
                },
            ]
        );
    };
    return (
        <SafeAreaView
            style={[barakocta.fFill]}
        >
            <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'flex-end', backgroundColor: 'transparent', }}>
                <Pressable onPress={() => {
                    navigation.goBack()
                }} style={[{ height: "40%", width: '100%', position: 'relative', top: 27, backgroundColor: Colors.black, opacity: 0.15 }]}></Pressable>
                <View style={[{ height: "70%", width: '100%', backgroundColor: Colors.white, borderTopEndRadius: 50, borderTopStartRadius: 50 }, barakocta.pt5, barakocta.px3]}>

                    <ScrollView>
                        <View style={[barakocta.fFill, barakocta.mx3,]}>
                            <View style={[barakocta.bgMuted, { alignSelf: 'flex-start' }, barakocta.jcEnd, barakocta.aiCenter, barakocta.br3, barakocta.p2, barakocta.fRow]}>
                                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorLight]}>{Gig?.city_name} - {Gig?.neighbourhood}</Text>
                                <Ionicons name="md-location-outline" size={24} color={Colors.white} />
                            </View>
                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate('GigScreen', { Gig });
                                }}
                            >
                                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t5]}>{Gig.title}</Text>
                            </TouchableOpacity>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>{Gig?.created_at}</Text>
                            <View style={[barakocta.fRow, barakocta.jcAround]}>
                                <View style={[barakocta.col3, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                                    <View style={[barakocta.fRow]}>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { color: Colors.secondary }]}>ايام</Text>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, { color: Colors.primary }]}>{Gig?.pierod}</Text>
                                    </View>
                                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>مدة التنفيذ</Text>
                                </View>
                                <View style={[barakocta.col3, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                                    <View style={[barakocta.fRow]}>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { color: Colors.secondary }]}>جنيه</Text>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, { color: Colors.primary }]}>{Gig?.price}</Text>
                                    </View>
                                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>الميزانية</Text>
                                </View>
                                <View style={[barakocta.col3, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                                    <View style={[barakocta.fRow]}>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { color: Colors.secondary }]}>عرض</Text>
                                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, { color: Colors.primary }]}>{Gig?.proposals_count}</Text>
                                    </View>
                                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>عدد العروض</Text>
                                </View>
                            </View>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>المهارات المطلوبة</Text>
                            <ScrollView horizontal={true} style={[barakocta.my2, { transform: [{ scaleX: -1 }] }]}>
                                {renderTags}
                            </ScrollView>
                            <Text style={[{ fontFamily: 'Cairo', }, barakocta.tJustify]}>
                                {Gig?.details}.
                            </Text>
                            {user?.id == Gig?.user_id ?
                                <>
                                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t5]}>العروض</Text>
                                    {renderPropsosals}
                                </> : null
                            }

                            <View style={[{ height: 130 }]}></View>
                        </View>
                    </ScrollView>
                    {user?.id == Gig?.user_id ?
                        <View style={[barakocta.py2, barakocta.positionAbsolute, { bottom: 40 }, barakocta.fRow, { alignSelf: 'center' }]}>
                            {Gig.done == 0 &&
                                <>
                                    <TouchableOpacity
                                        onPress={() => {
                                            markAsdone();
                                        }}
                                        style={[barakocta.px3, barakocta.br4, { backgroundColor: Colors.primary }]}>
                                        <Text style={[barakocta.t5, barakocta.colorLight, { fontFamily: 'Cairo' }]}>تعيين كمنتهي</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => {
                                            navigation.navigate('EditGig', { id: Gig.id });
                                        }}
                                        style={[barakocta.px3, barakocta.br4, { backgroundColor: Colors.primary }]}>
                                        <Text style={[barakocta.t5, barakocta.colorLight, { fontFamily: 'Cairo' }]}>عدل</Text>
                                    </TouchableOpacity>
                                </>
                            }
                            <TouchableOpacity
                                onPress={() => {
                                    showConfirmDialog()
                                }}
                                style={[barakocta.px3, barakocta.br4, { backgroundColor: Colors.primary }]}>
                                <Text style={[barakocta.t5, barakocta.colorLight, { fontFamily: 'Cairo' }]}>حذف</Text>
                            </TouchableOpacity>
                        </View>
                        :
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('AddProposal', { bid_id: Gig.id });
                            }}
                            style={[barakocta.py2, barakocta.positionAbsolute, { bottom: 40 }, barakocta.px3, barakocta.br4, { backgroundColor: Colors.primary }, { alignSelf: 'center' }]}>
                            <Text style={[barakocta.t6, barakocta.colorLight, { fontFamily: 'Cairo' }]}>قدم عرضاً</Text>
                        </TouchableOpacity>
                    }


                </View>

                <Loading />
            </View>
        </SafeAreaView >
    );
}
