import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image, StatusBar } from 'react-native'
import React from 'react'
import { Colors, FontWeight } from '../../theme/Variables'
import { useTheme } from '../../hooks';
// import Dropdown from '../dropdown/Dropdown';
import { Dropdown } from '../../components'
import { createDrawerNavigator } from '@react-navigation/drawer';
// import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation, DrawerActions } from '@react-navigation/native';
// import LinearGradient from 'react-native-linear-gradient';

const Drawer = createDrawerNavigator();

const Loginscreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();

    // const handleOpenDrawer = () => {
    //     navigation.dispatch(DrawerActions.openDrawer());
    // };

    const goToCategoryScreen = () => {
        navigation.navigate('Category')
    }

    return (
        <View style={[Layout.container]}>
            <StatusBar backgroundColor="#09070E" barStyle="light-content" />
            <View style={[Layout.paddingForFullScreen]}>
                <Image
                    style={{ width: 223, height: 280 }}
                    source={Images.loginScreenImage.logoScreenLogo}
                    resizeMode={'contain'}
                />
                <View style={[styles.welcomeText,]}>
                    <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Welcome to Exam Factor!</Text>
                </View>
                <View style={styles.subText}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Share your basic details for a personalised experience</Text>
                </View>
                <View style={[Layout.row, { marginTop: '30%', width: '100%' }]}>
                    <View style={[styles.countryCode,]}>
                        <Dropdown />
                    </View>
                    <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Mobile Number' placeholderTextColor="#94939B" ></TextInput>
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
    welcomeText: {
        width: '60%',
        // marginTop: '100%',
    },
    subText: {
        width: '85%',
        marginTop: 5
    },
    countryCode: {
        width: '45%',
        // minWidth: '44%',
        // maxWidth: '44%'
    },
    mobileNumber: {
        width: '50%',
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
        marginLeft: '5%'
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