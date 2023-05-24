import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native'
import React from 'react'
import { Colors, FontWeight } from '../../theme/Variables'
import { useTheme } from '../../hooks';

const Loginscreen = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();


    const goToCategoryScreen = () => {
        navigation.navigate('Category')
    }


    return (
        <View style={styles.container}>
            <View style={{ paddingLeft: '8%', paddingRight: '8%', marginBottom: "30%" }}>
                <View style={[styles.welcomeText,]}>
                    <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white }]}>Welcome to Exam Factor!</Text>
                </View>
                <View style={styles.subText}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Top-quality, tech-driven learning resource created by our experts for transformative education.</Text>
                </View>
                <View style={[Layout.row, { marginTop: '30%', width: '100%' }]}>
                    <View style={[styles.countryCode, Layout.row, Layout.justifyContentBetween]}>
                        <TextInput style={[{ color: Colors.white, }]}>+91</TextInput>
                        <Image
                            style={styles.image1}
                            source={Images.loginScreenImage.dropdown}
                            resizeMode={'contain'}
                        />
                    </View>
                    <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, }]} keyboardType="phone-pad"> Mobile Number </TextInput>
                </View>
                <View style={styles.freeTestButton}>
                    <TouchableOpacity style={[styles.button, Layout.row]} onPress={goToCategoryScreen}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>TAKE A FREE TEST</Text>
                        <Image
                            style={styles.image}
                            source={Images.loginScreenImage.rightArrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    )
}

export default Loginscreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    welcomeText: {
        width: '60%',
        marginTop: '100%',
    },
    subText: {
        width: '85%',
        marginTop: 5
    },
    countryCode: {
        width: '34%',
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
        paddingLeft: '2%',
        paddingRight: '2%'
    },
    mobileNumber: {
        width: '62%',
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
        marginLeft: '4%'
    },
    freeTestButton: {
        marginTop: '8%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        borderRadius: 12,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.buttonBackgroundColor,
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderColor: Colors.buttonBorderColor
    },
    btnText: {
        color: '#31313F',
    },
    image: {
        width: 25,
        height: 12,
        marginLeft: '4%'
    },
    image1: {
        width: 15,
        height: 10,
        marginTop: '20%'
    }



})