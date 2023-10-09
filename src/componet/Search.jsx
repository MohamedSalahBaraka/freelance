import React, { useContext } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { FontAwesome5 } from '@expo/vector-icons';
import { AuthContext } from "../context/AuthContext";

export default Search = ({ search, keyword, setKeyword }) => {
    const { Dimention, Colors, } = useContext(AuthContext);
    return (
        <View style={[barakocta.w100, barakocta.pb3, barakocta.aiCenter]}>
            <View style={[{ borderRadius: 30 }, { width: '80%' }, { borderWidth: 1, borderColor: Colors.black, borderStyle: "dashed" }, barakocta.px3, barakocta.fRow]}>
                <TouchableOpacity onPress={search} style={[barakocta.p2]} >
                    <FontAwesome5 name="search" size={20} color={Colors.black} />
                </TouchableOpacity>
                <TextInput
                    value={keyword}
                    onChangeText={setKeyword}
                    style={[barakocta.fFill]} placeholder="إبحث..." />
            </View>
        </View>
    )
}