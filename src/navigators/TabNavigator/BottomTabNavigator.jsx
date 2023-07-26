// import { StyleSheet, Image, Text, View, Dimensions, ImageBackground } from 'react-native';
// import Svg, { Path } from 'react-native-svg';
// import React, { useRef, useEffect, useState } from 'react';
// import { useTheme } from '../../hooks';
// import { LandingAssessment, Home, LandingPractice, } from '../../screens';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { Bellshape } from '../../components';

// const Tab = createBottomTabNavigator();

// const BottomTabNavigator = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const [curveHeight, setCurveHeight] = useState(57);
//     return (
//         <Tab.Navigator initialRouteName="Home"
//             screenOptions={{
//                 headerShown: false,
//                 tabBarShowLabel: true,
//                 tabBarLabelStyle: { color: 'white', fontSize: 12, fontWeight: 700 },
//                 tabBarStyle: {
//                     backgroundColor: '#1C1827', height: 100, left: 0,
//                     borderRadius: 0, borderBottomEndRadius: 0, borderBottomStartRadius: 0,
//                     borderTopStartRadius: 10, borderTopEndRadius: 10, paddingTop: '1%',
//                     paddingBottom: '3%', borderWidth: 1, position: 'absolute'
//                 },
//                 tabBarInactiveTintColor: '#96A7AF',
//                 tabBarActiveTintColor: '#27D4FA',
//             }}
//         >
//             <Tab.Screen name="Home" component={Home}
//                 options={{
//                     tabBarLabel: ({ focused, color }) => (
//                         <Text style={{ color: focused ? 'white' : 'gray' }}>
//                             Home
//                         </Text>
//                     ),
//                     tabBarIcon: ({ color, size }) => (
//                         <Image
//                             style={[{ width: 24, height: 24, tintColor: color }]}
//                             source={Images.tabBar.home}
//                             resizeMode={'contain'}
//                         />
//                     ),
//                 }}
//             />

//             {/* <Tab.Screen
//                 name="LandingPractice"
//                 component={LandingPractice}
//                 options={{
//                     tabBarLabel: ({ focused, color }) => (
//                         <Text style={{ color: focused ? 'white' : 'gray' }}>
//                             Practice
//                         </Text>
//                     ),
//                     tabBarIcon: ({ color, size, focused }) => (
//                         <Image
//                             style={{
//                                 width: focused ? 55 : 60,
//                                 height: focused ? 55 : 70,
//                             }}
//                             source={
//                                 focused
//                                     ? Images.practiceJourney.practiceActive
//                                     : Images.practiceJourney.practiceInActive
//                             }
//                         />
//                     ),
//                 }}
//             /> */}

//             <Tab.Screen
//                 name="LandingPractice"
//                 component={LandingPractice}
//                 options={{
//                     tabBarLabel: ({ focused, color }) => (
//                         <Text style={{ color: focused ? 'white' : 'gray' }}>
//                             Practice
//                         </Text>
//                     ),
//                     tabBarIcon: ({ color, size, focused }) => (
//                         <View style={{ position: 'absolute', alignItems: 'center', zIndex: 2 }}>

//                             <Image
//                                 style={{
//                                     width: focused ? 55 : 60,
//                                     height: focused ? 55 : 70,
//                                 }}
//                                 source={
//                                     focused
//                                         ? Images.practiceJourney.practiceActive
//                                         : Images.practiceJourney.practiceInActive
//                                 }
//                             />

//                             {/* <View style={{ position: 'absolute', top: -24, alignItems: 'center' }}>
//                                 <Bellshape width={200} height={curveHeight} fillColor={"green"} />
//                             </View> */}
//                         </View>
//                     ),
//                 }}
//             />


//             <Tab.Screen name="LandingAssessment" component={LandingAssessment}
//                 options={{
//                     tabBarLabel: ({ focused, color }) => (
//                         <Text style={{ color: focused ? 'white' : 'gray', }}>
//                             Assessment
//                         </Text>
//                     ),
//                     tabBarIcon: ({ color, size }) => (
//                         <Image
//                             style={[{ width: 24, height: 24, tintColor: color }]}
//                             source={Images.tabBar.assessment}
//                             resizeMode={'contain'}
//                         />
//                     ),
//                 }}
//             />
//         </Tab.Navigator >
//     )
// }

// export default BottomTabNavigator

// const styles = StyleSheet.create({})






/////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { LandingAssessment, Home, LandingPractice, } from '../../screens';
import { Bellshape } from '../../components';
import { useNavigation } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

const S = StyleSheet.create({
    container: { flexDirection: "row", height: 60, position: 'relative', backgroundColor: '#1C1827', },
    tabButton: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: '#1C1827', position: 'relative' },
    tabIcon: { width: 24, height: 24, marginBottom: 4 },
    tabLabel: { fontSize: 12 }
});

const TabBar = () => {
    const navigation = useNavigation();
    return (
        <View style={S.container}>
            <View style={{ width: '30%', justifyContent: 'center', alignItems: 'center' }}>
                <Image
                    style={{ width: 24, height: 24, }}
                    source={require('../../theme/assets/images/home.png')}
                    resizeMode="contain"
                />
                <Text style={{ textAlign: 'center' }}>Home</Text>
            </View>

            <View
                style={S.tabButton}
            >
                <TouchableOpacity style={{ position: 'absolute', top: -60, alignItems: 'center' }} onPress={() => navigation.navigate('LandingPractice')}>
                    <Bellshape width={200} height={60} fillColor={"#1C1827"} />
                    <Image
                        style={{ width: 50, height: 50, top: -20 }}
                        source={require('../../theme/assets/images/practiceactive.png')}
                        resizeMode="contain"
                    />
                    <Text style={{ textAlign: 'center', top: -18 }}>fdfdg</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={{ width: '30%', justifyContent: 'center', alignItems: 'center' }} onPress={() => navigation.navigate('LandingAssessment')}>
                <Image
                    style={{ width: 24, height: 24, }}
                    source={require('../../theme/assets/images/assessmenttick.png')}
                    resizeMode="contain"
                />
                <Text style={{ textAlign: 'center' }}>Assessment</Text>
            </TouchableOpacity>
        </View>
    );
};

const BottomTabNavigator = () => (
    <Tab.Navigator
        screenOptions={{
            headerShown: false,
            activeTintColor: "#000000",
            inactiveTintColor: "#999999",
            tabStyle: { backgroundColor: "black", }
        }}
        tabBar={props => <TabBar {...props} />}
    >
        <Tab.Screen
            name="Home"
            component={Home}
            options={{
                tabBarIcon: ({ color }) => (
                    <Image
                        source={require("../../theme/assets/images/home.png")}
                        style={[S.tabIcon, { tintColor: color }]}
                    />
                )
            }}
        />
        <Tab.Screen
            name="Assessment"
            component={LandingAssessment}
            options={{
                tabBarIcon: ({ color }) => (
                    <Image
                        source={require("../../theme/assets/images/assessmenttick.png")}
                        style={[S.tabIcon, { tintColor: color }]}
                    />
                )
            }}
        />
        <Tab.Screen
            name="Practice"
            component={LandingPractice}
            options={{
                tabBarIcon: ({ color }) => (
                    <Image
                        source={require("../../theme/assets/images/practiceactive.png")}
                        style={[S.tabIcon, { tintColor: color }]}
                    />
                )
            }}
        />
    </Tab.Navigator>
);

export default BottomTabNavigator;


/////////////////////////////////////////////////////////////////////////////////////////////////////



// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { LandingAssessment, Home, LandingPractice } from "../../screens";
// import { Bellshape } from "../../components";

// const Tab = createBottomTabNavigator();

// const S = StyleSheet.create({
//     container: { flexDirection: "row", height: 60, position: 'relative', backgroundColor: '#1C1827', },
//     tabButton: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: '#1C1827', position: 'relative' },
//     tabIcon: { width: 24, height: 24, marginBottom: 4 },
//     tabLabel: { fontSize: 12 }
// });

// const tabItems = [
//     { label: "Home", icon: require('../../theme/assets/images/home.png'), screenName: "Home" },
//     { label: "Practice", icon: require('../../theme/assets/images/practiceactive.png'), screenName: "LandingPractice" },
//     { label: "Assessment", icon: require('../../theme/assets/images/assessmenttick.png'), screenName: "LandingAssessment" }
// ];

// const TabBar = ({ navigation, state }) => {
//     return (
//         <View style={S.container}>
//             {tabItems.map((item, index) => (
//                 <TouchableOpacity
//                     key={index}
//                     style={S.tabButton}
//                     onPress={() => navigation.navigate(item.screenName)}
//                 >
//                     <View style={{ position: 'absolute', alignItems: 'center' }}>
//                         {state.index === index ? (
//                             <Bellshape width={200} height={60} fillColor={"#1C1827"} />
//                         ) : (
//                             <Image
//                                 style={{ width: 50, height: 50, top: -20 }}
//                                 source={item.icon}
//                                 resizeMode="contain"
//                             />
//                         )}
//                         <Text style={{ textAlign: 'center', top: -18, color: state.index === index ? "#fff" : "#999999" }}>
//                             {item.label}
//                         </Text>
//                     </View>
//                 </TouchableOpacity>
//             ))}
//         </View>
//     );
// };

// const BottomTabNavigator = ({ navigation }) => (
//     <Tab.Navigator
//         screenOptions={{
//             headerShown: false,
//             activeTintColor: "#000000",
//             inactiveTintColor: "#999999",
//             tabStyle: { backgroundColor: "black", }
//         }}
//         tabBar={props => <TabBar {...props} navigation={navigation} />}
//     >
//         <Tab.Screen
//             name="Home"
//             component={Home}
//             options={{
//                 tabBarIcon: ({ color }) => (
//                     <Image
//                         source={require("../../theme/assets/images/home.png")}
//                         style={[S.tabIcon, { tintColor: color }]}
//                     />
//                 )
//             }}
//         />
//         <Tab.Screen
//             name="LandingAssessment"
//             component={LandingAssessment}
//             options={{
//                 tabBarIcon: ({ color }) => (
//                     <Image
//                         source={require("../../theme/assets/images/assessmenttick.png")}
//                         style={[S.tabIcon, { tintColor: color }]}
//                     />
//                 )
//             }}
//         />
//         <Tab.Screen
//             name="LandingPractice"
//             component={LandingPractice}
//             options={{
//                 tabBarIcon: ({ color }) => (
//                     <Image
//                         source={require("../../theme/assets/images/practiceactive.png")}
//                         style={[S.tabIcon, { tintColor: color }]}
//                     />
//                 )
//             }}
//         />
//     </Tab.Navigator>
// );

// export default BottomTabNavigator;
