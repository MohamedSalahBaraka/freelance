import React, { useContext } from "react";
import { Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { BaseUrl } from "../config";

export default Proposal = ({ navigation, proposal, onPress }) => {
    const { Dimention, Colors, userToken, user } = useContext(AuthContext);
    const deleteGIGById = () => {
        // Use axios.delete() to send a delete request
        return axios.delete(BaseUrl + "api/bids" + `/${proposal.id}`, {
            headers: {
                "Authorization": "Bearer " + userToken,
            },
            timeout: 5000 // 5 seconds
        });
    };
    const showConfirmDialog = () => {
        return Alert.alert(
            "هل انت متأكد؟",
            "هل انت متاكد من حذف العرض",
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
        <View style={[barakocta.w100, barakocta.my2]}>
            <View style={[barakocta.px3, barakocta.mx3, barakocta.py2, barakocta.br3, { borderWidth: 2, borderColor: '#aaa', }]}>
                {proposal.title && <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>{proposal.title}</Text>}
                {proposal.name &&
                    <View style={[barakocta.fRow, barakocta.jcEnd]}>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>{proposal.name}</Text>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>الاسم: </Text>
                    </View>}
                {proposal.phone &&
                    <View style={[barakocta.fRow, barakocta.jcEnd]}>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>{proposal.phone}</Text>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>رقم الهاتف: </Text>
                    </View>}
                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.tJustify]}>{proposal.details}</Text>
                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>{proposal.created_at}</Text>
                <View style={[barakocta.fRow, barakocta.jcAround]}>
                    <View style={[barakocta.col3, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                        <View style={[barakocta.fRow]}>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { color: Colors.secondary }]}>ايام</Text>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, { color: Colors.primary }]}>{proposal.pierod}</Text>
                        </View>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>مدة التنفيذ</Text>
                    </View>
                    <View style={[barakocta.col3, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                        <View style={[barakocta.fRow]}>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, { color: Colors.secondary }]}>جنيه</Text>
                            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, { color: Colors.primary }]}>{proposal.price}</Text>
                        </View>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorMuted]}>الميزانية</Text>
                    </View>
                </View>
                {user?.id == proposal?.user_id ?
                    <View style={[barakocta.fRow, { alignSelf: 'center' }]}>
                        <TouchableOpacity
                            onPress={() => {
                                navigation.navigate('EditProposal', { proposal });
                            }}
                            style={[barakocta.py2, barakocta.px3, barakocta.mx2, barakocta.mt2, barakocta.br4, { backgroundColor: Colors.primary }, { alignSelf: 'center' }]}>
                            <Text style={[barakocta.t3, barakocta.colorLight, { fontFamily: 'Cairo' }]}>عدل</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => {
                                showConfirmDialog();
                            }}
                            style={[barakocta.py2, barakocta.px3, barakocta.mx2, barakocta.mt2, barakocta.br4, { backgroundColor: Colors.primary }, { alignSelf: 'center' }]}>
                            <Text style={[barakocta.t3, barakocta.colorLight, { fontFamily: 'Cairo' }]}>حذف</Text>
                        </TouchableOpacity>
                    </View> :
                    <TouchableOpacity
                        onPress={onPress}
                        style={[barakocta.py2, barakocta.px3, barakocta.mx2, barakocta.mt2, barakocta.br4, { backgroundColor: Colors.primary }, { alignSelf: 'center' }]}>
                        <Text style={[barakocta.t3, barakocta.colorLight, { fontFamily: 'Cairo' }]}>ابدأ المحادثة</Text>
                    </TouchableOpacity>
                }

            </View>
        </View>
    )
}