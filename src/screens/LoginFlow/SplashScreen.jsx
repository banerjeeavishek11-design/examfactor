import { StyleSheet, Text, View, Image,} from 'react-native'
import React, { useState, useEffect } from 'react'
import { Colors, FontWeight } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
const SplashScreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();

    return (
        <View style={[Layout.container]}>
            <View style={[Layout.display, Layout.rowReverse, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>SKIP</Text>
                </TouchableOpacity>
            </View>
            <View style={{ alignItems: 'center', justifyContent: 'center', top: '10%' }}>
                <Image
                    style={{ width: 223, height: 280 }}
                    source={Images.loginScreenImage.splashScreenLogo}
                    resizeMode={'contain'}
                />
                <View style={{ width: '55%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Know yourself!</Text>
                </View>
                <View style={{ width: '80%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>Unlock Your Potential through </Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>Self-Awareness</Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>Prepare for CUET/CBSE/ICSE </Text>
                </View>
            </View>
        </View>
    )
}

export default SplashScreen;

const styles = StyleSheet.create({})




