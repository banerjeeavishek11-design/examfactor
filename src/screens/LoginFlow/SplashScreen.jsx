import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Colors, FontWeight } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';



const SplashScreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();


    return (
        <View style={[Layout.container]}>
            <View style={[Layout.display, Layout.rowReverse, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>Skip</Text>
                </TouchableOpacity>
            </View>
            <View style={{ alignItems: 'center', justifyContent: 'center', top: '10%' }}>
                <Image
                    style={{ width: 223, height: 280 }}
                    source={Images.loginScreenImage.splashScreenLogo}
                    resizeMode={'contain'}
                />
                <View style={{ width: '45%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontWeightLarge, { fontSize: 24, color: Colors.white, textAlign: 'center' }]}>The Best Online <Text style={{ textAlign: 'center' }}>Learning App</Text> </Text>
                </View>
                <View style={{ width: '70%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>Lorem ipsum dolor sit amet, consectetur </Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>Lorem ipsum dolor sit amet, consectetur </Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>ncididunt ut labore et dolore </Text>
                </View>
            </View>
        </View>
    )
}

export default SplashScreen;

const styles = StyleSheet.create({})




