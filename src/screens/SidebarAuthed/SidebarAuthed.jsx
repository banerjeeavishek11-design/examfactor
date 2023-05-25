import { StyleSheet, Text, View, Image, } from 'react-native'
import React, { useState } from 'react'
import { DrawerContentScrollView, DrawerItem, } from '@react-navigation/drawer';
import { useTheme } from '../../hooks';


const SidebarUnAuthed = (props) => {
    const { Fonts, Layout, Images, } = useTheme();

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={{ paddingLeft: '5%', paddingRight: '5%' }}>
             <DrawerItem
                label="Category"
                onPress={() => {
                    props.navigation.navigate('Category');
                }}
            />
             <DrawerItem
                label="Dropdown"
                onPress={() => {
                    props.navigation.navigate('Category');
                }}
            />
             <DrawerItem
                label="Demo"
                onPress={() => {
                    props.navigation.navigate('Demo');
                }}
            />
        </DrawerContentScrollView>

    )
}
export default SidebarUnAuthed

const styles = StyleSheet.create({
    loginBtn: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 8,
        alignItems: 'center',
        borderColor: '#31569A',
        height: 42,
    },
    loginButtonText: {
        color: '#31569A',
        lineHeight: 24,
    },
})