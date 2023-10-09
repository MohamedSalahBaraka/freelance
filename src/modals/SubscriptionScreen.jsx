// Import React and React Native components
import React, { useState, useEffect, useContext } from 'react';
import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import barakocta from '../../Styles/barakocta';
import { AuthContext } from '../context/AuthContext';
import { ScrollView } from 'react-native-gesture-handler';
import { BaseUrl } from '../config';
import axios from 'axios';

// Define a custom component to render each plan item
const PlanItem = ({ item }) => {
    return (
        <View style={styles.planItem}>
            <Text style={styles.planText}>{item.period}</Text>
            <Text style={styles.planText}>{item.price}</Text>
        </View>
    );
};
const Phone = ({ item }) => {
    return (
        <View style={styles.planItem}>
            <Text style={styles.planText}>{item.number}</Text>
        </View>
    );
};

// Define the main component
export default function SubscriptionScreen({ navigation }) {
    // Define a state variable to store the subscription data
    const [subscription, setSubscription] = useState(null);
    const { Colors, userToken } = useContext(AuthContext);

    // Define a function to fetch the data from the API
    const fetchData = async () => {
        const config = {
            headers: { Authorization: `Bearer ${userToken}` },
        };
        axios
            .get(`${BaseUrl}api/subscription`, config)
            .then((response) => {
                setSubscription(response.data.subscription);
            })
            .catch(async (e) => {
                console.log("DISh", e);
                console.log("DISh", e?.response?.data.message);
                console.log("DISh", e?.response?.status);
                if (e?.response?.status == 401) {
                    await logout();
                    return
                }
            });
    };

    // Use an effect hook to fetch the data when the component mounts
    useEffect(() => {
        fetchData();
    }, []);
    const renderPlansfull = subscription?.full.map((item, index) => {
        return (
            <PlanItem item={item} key={index} />
        )
    });
    const renderPlanssmall = subscription?.small.map((item, index) => {
        return (
            <PlanItem item={item} key={index} />
        )
    });
    const renderPhones = subscription?.phone.map((item, index) => {
        return (
            <Phone item={item} key={index} />
        )
    });
    // Return the JSX elements to render the screen
    return (
        <SafeAreaView
            style={[barakocta.fFill]}
        >
            <View style={{ flex: 1, flexDirection: 'column', justifyContent: 'flex-end', backgroundColor: 'transparent', }}>
                <Pressable onPress={() => {
                    navigation.goBack()
                }} style={[{ height: "40%", width: '100%', position: 'relative', top: 27, backgroundColor: Colors.black, opacity: 0.15 }]}></Pressable>
                <View style={[{ height: "70%", width: '100%', backgroundColor: Colors.white, borderTopEndRadius: 50, borderTopStartRadius: 50 }, barakocta.pt5, barakocta.px3]}>

                    <ScrollView style={styles.container}>
                        {/* Check if the subscription data is available */}
                        {subscription ? (
                            <>
                                {/* Render the small plan section */}
                                <View style={styles.planSection}>
                                    <Text style={styles.planTitle}>اشتراك ظهور البيانات في الصفحة الرئيسية</Text>
                                    {/* Use a FlatList to render the small plan items */}
                                    {renderPlanssmall}
                                </View>
                                {/* Render the full plan section */}
                                <View style={styles.planSection}>
                                    <Text style={styles.planTitle}>اشتراك الكامل</Text>
                                    {/* Use a FlatList to render the full plan items */}
                                    {renderPlansfull}
                                </View>
                                <View style={styles.planSection}>
                                    <Text style={styles.planTitle}>للاشتراك الرجاء التواصل على احد الارقام التالية</Text>
                                    {/* Use a FlatList to render the full plan items */}
                                    {renderPhones}
                                </View>
                                <View style={{ height: 50 }}></View>
                            </>
                        ) : (
                            // Render a loading text if the subscription data is not available yet
                            <Text style={styles.loadingText}>Loading...</Text>
                        )}
                    </ScrollView>
                </View>
            </View>
        </SafeAreaView >
    );
}

// Define some styles for the screen elements
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    planSection: {
        marginVertical: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
    },
    planTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
        color: '#fff',
        backgroundColor: '#333',
    },
    planItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    planText: {
        fontSize: 18,
        color: '#333',
    },
    loadingText: {
        fontSize: 18,
        textAlign: 'center',
        color: '#333',
    },
});
