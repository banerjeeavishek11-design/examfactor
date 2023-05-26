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
        <View style={styles.container}>
            <StatusBar backgroundColor="#09070E" barStyle="light-content" />
            {/* <View style={{ display: 'flex', flexDirection: 'row-reverse' }}>
                <TouchableOpacity onPress={handleOpenDrawer}>
                    <Ionicons name="menu-outline" size={30} color='white' />
                </TouchableOpacity>
            </View> */}
            <View style={{ paddingLeft: '8%', paddingRight: '8%', marginBottom: "30%" }}>
                <View style={[styles.welcomeText,]}>
                    <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, fontFamily: 'Poppins-Thin' }]}>Welcome to Exam Factor!</Text>
                </View>
                <View style={styles.subText}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Top-quality, tech-driven learning resource created by our experts for transformative education.</Text>
                </View>
                <View style={[Layout.row, { marginTop: '30%', width: '100%' }]}>
                    <View style={[styles.countryCode,]}>
                        <Dropdown />
                    </View>
                    <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Mobile Number' placeholderTextColor="#94939B" ></TextInput>
                </View>
                <View style={styles.freeTestButton}>
                    {/* <LinearGradient
                        colors={['#27D4FA', '#7AF4FC']} // Specify your gradient colors here
                        start={{ x: 0, y: 0 }} // Gradient start point (0, 0) is top left
                        end={{ x: 1, y: 0 }} // Gradient end point (1, 0) is top right
                        style={{ borderRadius: 5 }} // Apply any additional styles
                    > */}
                    <TouchableOpacity style={[styles.button, Layout.row]} onPress={goToCategoryScreen}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>TAKE A FREE TEST</Text>
                        <Image
                            style={styles.image}
                            source={Images.loginScreenImage.rightArrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    {/* </LinearGradient> */}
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