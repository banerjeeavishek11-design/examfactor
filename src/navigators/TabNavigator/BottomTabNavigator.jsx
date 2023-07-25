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
//                             {/* 
//                             <View style={{ position: 'absolute', top: -24, alignItems: 'center' }}>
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




import { StyleSheet, Image, Text, View, Dimensions, ImageBackground } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import React, { useRef, useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { LandingAssessment, Home, LandingPractice, } from '../../screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';


const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [curveHeight, setCurveHeight] = useState(57);
    return (
        <ImageBackground
            source={Images.tabBar.tabBarBackground} // Replace with the actual path to your image file
            style={{ flex: 1, resizeMode: 'cover', }}
        >
            <Tab.Navigator initialRouteName="Home"
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: true,
                    tabBarLabelStyle: { color: 'white', fontSize: 12, fontWeight: 700 },
                    tabBarStyle: {
                        backgroundColor: '#1C1827', // Set the background color to transparent
                        height: 100,
                        left: 0,
                        borderRadius: 0,
                        borderBottomEndRadius: 0,
                        borderBottomStartRadius: 0,
                        borderTopStartRadius: 10,
                        borderTopEndRadius: 10,
                        paddingTop: '1%',
                        paddingBottom: '3%',
                        borderWidth: 1,
                        position: 'absolute',
                    },
                    tabBarInactiveTintColor: '#96A7AF',
                    tabBarActiveTintColor: '#27D4FA',
                }}
            >
                <Tab.Screen name="Home" component={Home}
                    options={{
                        tabBarLabel: ({ focused, color }) => (
                            <Text style={{ color: focused ? 'white' : 'gray' }}>
                                Home
                            </Text>
                        ),
                        tabBarIcon: ({ color, size }) => (
                            <Image
                                style={[{ width: 24, height: 24, tintColor: color }]}
                                source={Images.tabBar.home}
                                resizeMode={'contain'}
                            />
                        ),
                    }}
                />
                <Tab.Screen
                    name="LandingPractice"
                    component={LandingPractice}
                    options={{
                        tabBarLabel: ({ focused, color }) => (
                            <Text style={{ color: focused ? 'white' : 'gray' }}>
                                Practice
                            </Text>
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <View style={{ position: 'absolute', alignItems: 'center', zIndex: 2 }}>

                                <Image
                                    style={{
                                        width: focused ? 55 : 60,
                                        height: focused ? 55 : 70,
                                    }}
                                    source={
                                        focused
                                            ? Images.practiceJourney.practiceActive
                                            : Images.practiceJourney.practiceInActive
                                    }
                                />
                            </View>
                        ),
                    }}
                />


                <Tab.Screen name="LandingAssessment" component={LandingAssessment}
                    options={{
                        tabBarLabel: ({ focused, color }) => (
                            <Text style={{ color: focused ? 'white' : 'gray', }}>
                                Assessment
                            </Text>
                        ),
                        tabBarIcon: ({ color, size }) => (
                            <Image
                                style={[{ width: 24, height: 24, tintColor: color }]}
                                source={Images.tabBar.assessment}
                                resizeMode={'contain'}
                            />
                        ),
                    }}
                />
            </Tab.Navigator>
        </ImageBackground>
    )
}

export default BottomTabNavigator

const styles = StyleSheet.create({})



