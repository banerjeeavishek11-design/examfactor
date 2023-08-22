import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabNavigator from './TabNavigator/BottomTabNavigator';
import {  SideBarAuthedScreen,} from '../screens';


const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const AuthorizecStack = () => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerPosition: 'right',
                drawerStyle: {
                    // width: Dimensions.get('window').width * 0.9,
                    width: Dimensions.get('window').width
                }
            }}
            drawerContent={(props) => <SideBarAuthedScreen {...props} />}>
            <Stack.Screen name="BottomTabNavigator"
                component={BottomTabNavigator}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
        </Drawer.Navigator >
    )
}

export default AuthorizecStack

const styles = StyleSheet.create({})