import { StyleSheet, Text, View, Image, TextInput } from 'react-native'
import React, { useState } from 'react'
import { Colors, FontWeight } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { CheckBox } from 'react-native-elements';
import AntDesign from 'react-native-vector-icons/AntDesign';
const Loginscreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [checked, setChecked] = useState(false);
    const [loginMode, setLoginMode] = useState('Mobile')




    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen]}>
                <View style={{ top: '-8%' }}>
                    <Image
                        style={{ width: 223, height: 280, }}
                        source={Images.logo}
                        resizeMode={'contain'}
                    />
                </View>
                {loginMode === "Mobile" ? (
                    <View style={{ width: '60%', top: '-18%' }}>
                        <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Welcome to Exam Factor!</Text>
                    </View>
                ) : (
                    <View style={{ width: '60%', top: '-18%' }}>
                        <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Exam Factor!</Text>
                    </View>
                )}

                <View style={{ width: '60%', top: '-15%' }}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Share your basic details for a personalised experience</Text>
                </View>
                <View style={{ top: '-10%' }}>
                    <View>
                        <TextInput style={[styles.mobileNumber, Layout.fullWidth, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Mobile Number' placeholderTextColor="#94939B" >🇮🇳
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.white }]}>  +91</Text>
                        </TextInput>
                    </View>
                    <View style={{ marginTop: '5%' }}>
                        <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Enter referral code (optional)' placeholderTextColor="#94939B" ></TextInput>
                    </View>
                </View>

                <View style={{ top: '-6%' }}>
                    <TouchableOpacity onPress={() => setLoginMode(loginMode === "Mobile" ? 'UserName and Password' : "Mobile")}>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>{loginMode === "Mobile" ? "Login with Username & Password" : "Login With Mobile"}</Text>
                    </TouchableOpacity>
                </View>




                <View>
                    <CheckBox
                        title="Get updates on WhatsApp"
                        checked={checked}
                        onPress={() => setChecked(!checked)}
                        checkedIcon="check-square"
                        uncheckedIcon="square"
                        containerStyle={styles.checkboxContainer}
                    />
                </View>

                <View style={{ marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white, textAlign: 'center' }]}>By logging in, you agree to <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> T&C</Text>  and <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> Privacy policy</Text></Text>
                </View>
                <View>
                    <TouchableOpacity style={[styles.smallBtn, Layout.justifyContentCenter, { height: 48, borderRadius: 12, marginTop: '10%' }]}>
                        <View style={[Layout.display, Layout.row]}>
                            <Text style={[Layout.textAlignCenter, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>LOGIN</Text>
                            <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%' }} />
                        </View>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}

export default Loginscreen

const styles = StyleSheet.create({
    mobileNumber: {
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
    },
    checkboxContainer: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
        marginLeft: 0,
    },
    smallBtn: {
        height: 32,
        borderRadius: 9,
        backgroundColor: Colors.buttonBackgroundColor,
        paddingLeft: 20,
        paddingRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
})