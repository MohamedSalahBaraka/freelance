import React, { useContext } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import barakocta from "../../Styles/barakocta";
import { FontAwesome5 } from '@expo/vector-icons';
import { AuthContext } from "../context/AuthContext";

export default Categories = ({ categories, setCategories, Title, search }) => {
    const { Dimention, Colors, } = useContext(AuthContext);
    const Categorycheck = ({ Title, onPress }) => {
        return (
            <TouchableOpacity onPress={onPress} style={[barakocta.p2, { transform: [{ scaleX: -1 }] }, barakocta.fRow, barakocta.jcCenter, barakocta.aiCenter, barakocta.mx1, { backgroundColor: Colors.secondary, borderRadius: 20 }]}>
                <Text style={[barakocta.tRight, barakocta.mx2, { color: Colors.white, fontFamily: 'Cairo', fontSize: 14, opacity: 0.8 },]}>{Title}</Text>
                <FontAwesome5 name="check" size={24} color={Colors.white} />
            </TouchableOpacity>
        )
    }
    const Category = ({ Title, onPress }) => {
        return (
            <TouchableOpacity onPress={onPress} style={[barakocta.p2, { transform: [{ scaleX: -1 }] }, barakocta.fRow, barakocta.jcCenter, barakocta.aiCenter, barakocta.mx1, { backgroundColor: Colors.primary, borderRadius: 20 }]}>
                <Text style={[barakocta.tRight, barakocta.mx2, { color: Colors.white, fontFamily: 'Cairo', fontSize: 14, opacity: 0.8 },]}>{Title}</Text>
                <FontAwesome5 name="plus" size={24} color={Colors.white} />
            </TouchableOpacity>
        )
    }
    const toggleCategories = (id, index) => {
        const checkboxData = [...categories];
        checkboxData[index].checked = !checkboxData[index].checked;
        setCategories(checkboxData);
    };
    const renderCategorieschecked = categories?.map((cb, index) => {

        if (cb.checked)
            return (
                <Categorycheck Colors={Colors} Title={cb.title} key={index} onPress={() => {
                    toggleCategories(cb.id, index);
                    search();
                }} />
            );
        return null;
    });
    const renderCategories = categories?.map((cb, index) => {
        if (!cb.checked)
            return (
                <Category Colors={Colors} Title={cb.title}
                    key={index} onPress={() => {
                        toggleCategories(cb.id, index);
                        search();
                    }} />
            );
        return null;
    });
    return (
        <View style={[barakocta.jcEnd, barakocta.w100, barakocta.px2]}>
            <Text style={[{ fontFamily: 'Cairo' }, barakocta.t5]}>{Title}</Text>
            <ScrollView horizontal={true} style={[barakocta.my2, { transform: [{ scaleX: -1 }] }]}>
                {renderCategorieschecked}
            </ScrollView>
            <ScrollView horizontal={true} style={[barakocta.mb3, { transform: [{ scaleX: -1 }] }]}>
                {renderCategories}
            </ScrollView>
        </View>
    )
}