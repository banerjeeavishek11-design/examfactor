import { StyleSheet, Image, Text } from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { LandingAssessment, Home, LandingPractice, } from '../../screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    const { Layout, Images, Fonts } = useTheme();
    return (
        <Tab.Navigator initialRouteName="Home"
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                tabBarLabelStyle: { color: 'white', fontSize: 12, fontWeight: 700 },
                tabBarStyle: {
                    backgroundColor: '#1C1827', height: 100, position: 'absolute', left: 0,
                    borderRadius: 0, borderBottomEndRadius: 0, borderBottomStartRadius: 0,
                    borderTopStartRadius: 10, borderTopEndRadius: 10, paddingTop: '1%',
                    paddingBottom: '3%', borderWidth: 1,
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

            <Tab.Screen name="LandingPractice" component={LandingPractice}
                options={{
                    tabBarLabel: ({ focused, color }) => (
                        <Text style={{ color: focused ? 'white' : 'gray' }}>
                            Practice
                        </Text>
                    ),
                    tabBarIcon: ({ color, size, focused }) => (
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
                    )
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





    )
}

export default BottomTabNavigator

const styles = StyleSheet.create({})