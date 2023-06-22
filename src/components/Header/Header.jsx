import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useNavigation, DrawerActions } from '@react-navigation/native';

const Header = ({ goToCoinScreen, openCategoryBottomSheet }) => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();

    const handleOpenDrawer = () => {
        navigation.dispatch(DrawerActions.openDrawer());
    };

    return (
        <View>
            <View style={[Layout.paddingForFullScreen]}>
                <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display,]}>
                    <TouchableOpacity onPress={openCategoryBottomSheet}>
                        <View style={[Layout.row]}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.white }]}>CUET Science</Text>
                            <Image
                                style={{ width: 12, height: 8, marginTop: '6%', marginLeft: '5%' }}
                                source={Images.loginScreenImage.dropdown}
                                resizeMode={'contain'}
                            />
                        </View>
                    </TouchableOpacity>

                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
                        <TouchableOpacity onPress={goToCoinScreen}>
                            <Image
                                style={{ width: 28, height: 28, marginRight: '5%' }}
                                source={Images.header.coin}
                                resizeMode={'contain'}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleOpenDrawer}>
                            <Image
                                style={{ width: 23, height: 23, }}
                                source={Images.header.user}
                                resizeMode={'contain'}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>

    )
}

export default Header

const styles = StyleSheet.create({
    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: '#22222F',
        paddingLeft: 20,
        paddingRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        borderColor: '#27D4FA',
    },
    buttonText: {
        color: '#94939B',
    },
    activeButtonText: {
        color: '#27D4FA',
    },

})