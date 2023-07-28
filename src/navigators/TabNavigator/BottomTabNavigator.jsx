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
import { useTheme } from '../../hooks';

const Tab = createBottomTabNavigator();
const S = StyleSheet.create({
    container: { flexDirection: "row", height: 55, backgroundColor: '#1C1827', alignItems: 'center' },
    tabButton: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: '#1C1827', height: 50 },
    activeIcon: { tintColor: 'blue' },
    activeLabel: { color: 'red' },
});


const TabBar = (props) => {
    const { Layout, Images, Fonts } = useTheme();
    return (
        <View style={S.container}>
            <TouchableOpacity style={[Layout.justifyContentCenter, Layout.alignItemsCenter, { width: '30%' }]} onPress={() => props.navigation.jumpTo('HomeTab')}>
                <Image
                    style={[{ width: 24, height: 24, tintColor: props.state.index === 0 ? '#27D4FA' : 'gray' }]}
                    source={Images.tabBar.home}
                    resizeMode={'contain'}
                />
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: props.state.index === 0 ? '#fff' : '#77747D' }]}>
                    Home
                </Text>
            </TouchableOpacity>
            <View style={S.tabButton}>
                <View style={{ width: '40%' }}>
                    <View style={{ top: -14, alignItems: 'center', }}>
                        <Bellshape width={200} height={55} fillColor={"#1C1827"} />
                    </View>
                    <View style={[Layout.alignItemsCenter, {}]}>
                        <TouchableOpacity onPress={() => props.navigation.jumpTo('PracticeTab')} style={{ top: -45 }}>
                            {props.state.index === 2 ? (
                                <Image
                                    style={{ width: 55, height: 55, }}
                                    source={require('../../theme/assets/images/practiceactive.png')}
                                    resizeMode="contain"
                                />
                            ) : (
                                <Image
                                    style={{ width: 55, height: 55, }}
                                    source={require('../../theme/assets/images/practiceinactive.png')}
                                    resizeMode="contain"
                                />
                            )}
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: props.state.index === 2 ? '#fff' : '#77747D' }]}>
                                Practice
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <TouchableOpacity style={[Layout.justifyContentCenter, Layout.alignItemsCenter, , { width: '30%' }]} onPress={() => props.navigation.jumpTo('AssessmentTab')}>
                <Image
                    style={{ width: 24, height: 24, tintColor: props.state.index === 1 ? '#27D4FA' : 'gray' }}
                    source={require('../../theme/assets/images/assessmenttick.png')}
                    resizeMode="contain"
                />
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: props.state.index === 1 ? '#fff' : '#77747D' }]}>
                    Assessment
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const BottomTabNavigator = () => (
    <Tab.Navigator
        screenOptions={{
            headerShown: false,
        }}
        tabBar={props => <TabBar {...props} />}
    >
        <Tab.Screen
            name="HomeTab"
            component={Home}
        />
        <Tab.Screen
            name="AssessmentTab"
            component={LandingAssessment}
        />
        <Tab.Screen
            name="PracticeTab"
            component={LandingPractice}
        />
    </Tab.Navigator>
);

export default BottomTabNavigator;





{/* <View style={S.tabButton} >
                <View style={{  top: -60, alignItems: 'center', }} >
                    <Bellshape width={200} height={60} fillColor={"#1C1827"} />
                    <View style={{ position: 'absolute', alignItems: 'center',marginTop:'40%' }}>
                        <TouchableOpacity onPress={() => props.navigation.jumpTo('PracticeTab')}>
                            <Image
                                style={{ width: 50, height: 50, top: -20 }}
                                source={require('../../theme/assets/images/practiceactive.png')}
                                resizeMode="contain"
                            />
                            <Text style={{ textAlign: 'center', top: -20, color: 'white' }}>Practice</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View> */}