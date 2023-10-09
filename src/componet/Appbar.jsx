import React, { useContext } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { FontAwesome5 } from '@expo/vector-icons';
import { AuthContext } from "../context/AuthContext";

export default Appbar = ({ navigation }) => {
    const { Dimention, Colors, } = useContext(AuthContext);
    return (
        <View style={[barakocta.bgLight, barakocta.w100, barakocta.pb3, barakocta.aiCenter, barakocta.fRRow, barakocta.jcBetween, barakocta.px3]}>
            <Text style={[barakocta.t5, { fontFamily: 'Alexandria' }]}>LOGO</Text>
            <TouchableOpacity
                onPress={() => {
                    navigation.toggleDrawer();
                    // navigation.navigate('MyModal');
                }}>
                <Image
                    source={require('../../assets/bar.png')}
                    resizeMode={"contain"}
                    style={[barakocta.mxAuto, { width: 30, height: 30 }]} />
            </TouchableOpacity>
        </View>
    )
}