import React, { useContext, useEffect } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from "../context/AuthContext";

export default Gig = ({ navigation, Gig }) => {
    const { Dimention, Colors, } = useContext(AuthContext);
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
    return (
        <View style={[barakocta.w100, barakocta.my2]}>
            <View style={[barakocta.px3, barakocta.mx3, barakocta.py2, barakocta.br3, { borderWidth: 2, borderColor: '#aaa', }]}>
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
            </View>
        </View>
    )
}