import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { LandingAssessment, Home, Practice } from '../../screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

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
                    backgroundColor: '#1C1827', height: 80, position: 'absolute', left: 0, bottom: -2,
                    borderRadius: 0, borderBottomEndRadius: 0, borderBottomStartRadius: 0,
                    borderTopStartRadius: 10, borderTopEndRadius: 10, paddingTop: '3%',
                    paddingBottom: '5%', borderWidth: 0, borderTopWidth: 1, borderColor: '#FFFFFF'
                },
                tabBarInactiveTintColor: '#96A7AF',
                tabBarActiveTintColor: '#27D4FA',
            }}
        >
            <Tab.Screen name="Home" component={Home}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        // <MaterialCommunityIcons name="home" color={color} size={size} />
                        <Image
                            style={[{ width: 24, height: 24, tintColor: color }]}
                            source={Images.tabBar.home}
                            resizeMode={'contain'}
                        />
                    ),
                }}
            />
            <Tab.Screen name="Practice" component={Practice}
                options={{
                    tabBarLabel: 'Practice',
                    tabBarIcon: ({ color, size }) => (
                        <AntDesign name="edit" color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen name="LandingAssessment" component={LandingAssessment}
                options={{
                    tabBarLabel: 'Assessment',
                    tabBarIcon: ({ color, size }) => (
                        // <Octicons name="check-circle-fill" color={color} size={size} />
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