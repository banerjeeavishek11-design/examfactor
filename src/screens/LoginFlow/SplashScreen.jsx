import { StyleSheet, Text, View, Image, Dimensions } from 'react-native'
import React, { useState, useEffect,useRef } from 'react'
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Swiper from 'react-native-swiper'

const SplashScreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const [autoplay, setAutoplay] = useState(true);

    const handleIndexChanged = () => {
        setAutoplay(true);
    };

    const handleSlidePress = () => {
        setAutoplay(false);
    };

    return (
        <View style={[Layout.container]}>
            <View style={[Layout.display, Layout.rowReverse, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>SKIP</Text>
                </TouchableOpacity>
            </View>
            <Swiper
             style={styles.wrapper}
                showsButtons={false}
                autoplay={autoplay}
                autoplayTimeout={10}
                dotColor='gray'
                activeDotColor='#fff'
                dotStyle={styles.dotStyle}
                activeDotStyle={styles.activeDotStyle}
                onIndexChanged={handleIndexChanged}
                onTouchStart={handleSlidePress}
                // showsPagination={true}
            >
                <View style={styles.slide1}>
                    <Image
                        style={{ width: 275, height: 265,bottom:'15%'}}
                        source={Images.loginScreenImage.splashScreenLogo}
                        resizeMode={'contain'}
                    />
                    <View style={{ width: '75%', }}>
                        <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Know yourself!</Text>
                    </View>
                    <View style={{ width: '150%', }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
                    </View>
                </View>
                <View style={styles.slide1}>
                    <Image
                         style={{ width: 275, height: 265,bottom:'15%'}}
                        source={Images.loginScreenImage.splashScreenLogo}
                        resizeMode={'contain'}
                    />
                    <View style={{ width: '55%'}}>
                        <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Welcome To ExamFactor</Text>
                    </View>
                    <View style={{ width: '80%', }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
                    </View>
                </View>
                <View style={styles.slide1}>
                    <Image
                       style={{ width: 275, height: 265,bottom:'15%'}}
                        source={Images.loginScreenImage.splashScreenLogo}
                        resizeMode={'contain'}
                    />
                    <View style={{ width: '55%',}}>
                        <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Best Online Learning App</Text>
                    </View>
                    <View style={{ width: '80%', }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
                    </View>
                </View>
                <View style={styles.slide1}>
                    <Image
                       style={{ width: 275, height: 265,bottom:'15%'}}
                        source={Images.loginScreenImage.splashScreenLogo}
                        resizeMode={'contain'}
                    />
                    <View style={{ width: '55%',}}>
                        <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Grow Your Knowledge</Text>
                    </View>
                    <View style={{ width: '80%', }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
                    </View>
                </View>
            </Swiper>
        </View>
    )
}

export default SplashScreen;

const styles = StyleSheet.create({
    slide1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#09070E'
    },
    activeDotStyle: {
        width: 18,
        height: 8,
        marginBottom:'25%'
    },
    dotStyle: {
        width: 8,
        height: 8,
        marginBottom:'25%'
    },
})

