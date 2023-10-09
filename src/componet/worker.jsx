import React, { useContext, useEffect } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from "../context/AuthContext";
import { BaseUrl } from "../config";

export default Worker = ({ navigation, Worker, onPress }) => {
    const { Dimention, Colors, } = useContext(AuthContext);
    const Tag = ({ Title }) => {
        return (
            <View style={[barakocta.px1, { transform: [{ scaleX: -1 }] }, barakocta.fRow, barakocta.jcCenter, barakocta.aiCenter]}>
                <Text style={[barakocta.tRight, { fontFamily: 'Cairo' }, barakocta.colorMuted, barakocta.t3]}>{Title},</Text>
            </View>
        )
    }

    const renderTags = Worker?.skills?.map((element, index) => {
        return <Tag Title={element} key={index} />
    });
    return (
        <View style={[barakocta.w100, barakocta.my2]}>
            <View style={[barakocta.px3, barakocta.mx3, barakocta.py2, barakocta.br3, { borderWidth: 2, borderColor: '#aaa', }]}>
                <View style={[barakocta.bgMuted, { alignSelf: 'flex-start' }, barakocta.jcEnd, barakocta.aiCenter, barakocta.br3, barakocta.p2, barakocta.fRow]}>
                    <Text style={[{ fontFamily: 'Cairo' }, barakocta.t2, barakocta.colorLight]}>{Worker?.city_name} - {Worker?.neighbourhood}</Text>
                    <Ionicons name="md-location-outline" size={24} color={Colors.white} />
                </View>
                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t5]}>{Worker.name}</Text>
                <View style={[barakocta.fRow, barakocta.jcAround]}>
                    <View style={[barakocta.col5, barakocta.aiCenter, barakocta.br3, barakocta.p2, { borderWidth: 1, borderColor: '#aaa' }]}>
                        {Worker.photo ?
                            <Image
                                source={{ uri: BaseUrl + Worker.photo }}
                                resizeMode={"contain"}
                                style={[barakocta.mxAuto, { width: Dimention.width * 0.3, height: Dimention.width * 0.3 }, barakocta.my0, barakocta.p0]} />
                            :
                            <Image
                                source={require('../../assets/OIP.jpeg')}
                                resizeMode={"contain"}
                                style={[barakocta.mxAuto, { width: Dimention.width * 0.3, height: Dimention.width * 0.3 }, barakocta.my0, barakocta.p0]} />
                        }
                    </View>
                    <View style={[barakocta.col5, barakocta.aiEnd, barakocta.br3, barakocta.p2]}>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t4, barakocta.colorMuted]}>رقم الهاتف</Text>
                        <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>{Worker.phone}</Text>
                    </View>

                </View>
                <Text style={[{ fontFamily: 'Cairo' }, barakocta.t3, barakocta.colorMuted]}>المهارات</Text>
                <ScrollView horizontal={true} style={[barakocta.my2, { transform: [{ scaleX: -1 }] }]}>
                    {renderTags}
                </ScrollView>
                <TouchableOpacity
                    onPress={onPress}
                    style={[barakocta.py2, barakocta.px3, barakocta.mx2, barakocta.mt2, barakocta.br4, { backgroundColor: Colors.primary }, { alignSelf: 'center' }]}>
                    <Text style={[barakocta.t3, barakocta.colorLight, { fontFamily: 'Cairo' }]}>ابدأ المحادثة</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}