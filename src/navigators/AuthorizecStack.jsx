import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SidebarAuthed, Category, Dropdown, Demo } from '../screens'
import { Dimensions } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';


const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const AuthorizedStack = () => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerPosition: 'right',
                drawerStyle: {
                    width: Dimensions.get('window').width * 0.8,
                    // width: Dimensions.get('window').width
                }
            }}
            drawerContent={(props) => <SidebarAuthed {...props} />}>
            <Stack.Screen name="Category"
                component={Category}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Dropdown"
                component={Dropdown}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Demo"
                component={Demo}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
        </Drawer.Navigator>
    )
}

export default AuthorizedStack

const styles = StyleSheet.create({})