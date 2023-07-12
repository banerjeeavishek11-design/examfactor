import { StyleSheet, Text, View, Image, } from 'react-native';
import React, { useState } from 'react';
import { Colors, FontWeight } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { CheckBox } from 'react-native-elements';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { TextInput } from 'react-native-gesture-handler';
import { authorize } from 'react-native-app-auth';
import AsyncStorage from '@react-native-async-storage/async-storage';


const Loginscreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [isChecked, setIsChecked] = useState(false);
    const [loginMode, setLoginMode] = useState('Mobile');
    const navigation = useNavigation();

    const mobileValidationSchema = Yup.object().shape({
        // mobileNumber: Yup.string().required('Mobile Number is required'),
        // mobileNumber: Yup.string()
        //     .min(10, 'Must be exactly 10 digits')
        //     .max(10, 'Must be exactly 10 digits')
        //     .matches(/^[0-9]+$/, 'Must be only digits')
        //     .required('Mobile is Required'),
        // referralCode: Yup.string(),
    });

    const usernamePasswordValidationSchema = Yup.object().shape({
        // username: Yup.string().required('Username is required'),
        // password: Yup.string().required('Password is required'),
        // username: Yup.string().email('Invalid username').required('Username is required'),
        // password: Yup.string()
        //     .min(6, 'Password must be at least 6 characters')
        //     .required('Password is required')
    });

    const handleToggle = () => {
        setIsChecked(!isChecked);
    };

    const config = {
        issuer: 'http://43.204.250.113:8080/realms/exam-factor',
        clientId: 'ef-mobile-client',
        redirectUrl: 'com.examfactor://home',
        scopes: ['openid', 'profile'],
        dangerouslyAllowInsecureHttpRequests: true
    };

    const handleSubmit = async (values, { resetForm }) => {
        console.log('Form values:', values);
        try {
            const result = await authorize(config);
            // console.log('Authorization result:', result);
            await AsyncStorage.setItem('accessToken', result.accessToken).then(() => {
                // console.log('Login token stored successfully.', result.accessToken);
            }).catch((error) => {
                console.log('Error storing login token: ', error);
            });
            resetForm({ values: '' });
            navigation.navigate('Category');
        } catch (error) {
            console.log('Authorization error:', error);
        } finally {
            console.log('Authorization process completed');
        }
    };

    return (
        <View style={[Layout.container]}>
            <ScrollView>
                <View style={[{ padding: '6%', paddingTop: '4%' }]}>
                    <Image
                        style={{ width: 171, height: 133, }}
                        source={Images.logo}
                        resizeMode={'contain'}
                    />
                    <View style={{ width: '70%', }}>
                        <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Welcome to Exam Factor!</Text>
                    </View>
                    {loginMode === 'Mobile' ? (
                        <View style={{ width: '70%', }}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.shareText }]}>Share your basic details for a personalised experience</Text>
                        </View>
                    ) : (<View style={{ marginTop: '3%' }}>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Login with username & password</Text>
                    </View>)}
                    <Formik
                        initialValues={
                            loginMode === 'Mobile'
                                ? { mobileNumber: '', referralCode: '' }
                                : { username: '', password: '' }
                        }
                        validationSchema={
                            loginMode === 'Mobile'
                                ? mobileValidationSchema
                                : usernamePasswordValidationSchema
                        }
                        onSubmit={handleSubmit}
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                            <View >
                                {loginMode === 'Mobile' ? (
                                    <View style={{ marginTop: '6%' }}>
                                        <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10 }]}>
                                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginRight: 10, }]}>
                                                <Text style={styles.flag}>🇮🇳</Text>
                                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.white, marginTop: '5%' }]}>+91</Text>
                                            </View>
                                            <TextInput
                                                style={[
                                                    Layout.fullWidth,
                                                    Layout.justifyContentCenter,
                                                    Fonts.textCenter,
                                                    Fonts.fontSizeExtraSmall,
                                                    {
                                                        color: Colors.inputFieldTextColor,
                                                        textAlign: 'left',
                                                        paddingLeft: '0%',
                                                        top: '.6%'
                                                    },
                                                ]}
                                                keyboardType="phone-pad"
                                                placeholder="Mobile Number"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('mobileNumber')}
                                                onBlur={handleBlur('mobileNumber')}
                                                value={values.mobileNumber}
                                            />
                                        </View>
                                        {errors.mobileNumber && touched.mobileNumber && (
                                            <Text style={{ color: 'red', marginTop: 8, paddingLeft: 6 }}>{errors.mobileNumber}</Text>
                                        )}
                                        <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, marginTop: '5%' }]}>
                                            <TextInput
                                                style={[
                                                    Layout.fullWidth,
                                                    Layout.justifyContentCenter,
                                                    Fonts.textCenter,
                                                    Fonts.fontSizeExtraSmall,
                                                    {
                                                        color: Colors.inputFieldTextColor,
                                                        textAlign: 'left',
                                                        paddingLeft: '0%',
                                                        top: '.6%'
                                                    },
                                                ]}
                                                keyboardType="phone-pad"
                                                placeholder="Enter referral code (optional)"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('referralCode')}
                                                onBlur={handleBlur('referralCode')}
                                                value={values.referralCode}
                                            />
                                        </View>
                                    </View>

                                ) : (
                                    <View>
                                        <View style={{ marginTop: '6%' }}>
                                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, }]}>
                                                <TextInput
                                                    style={[
                                                        Layout.fullWidth,
                                                        Layout.justifyContentCenter,
                                                        Fonts.textCenter,
                                                        Fonts.fontSizeExtraSmall,
                                                        {
                                                            color: Colors.inputFieldTextColor,
                                                            textAlign: 'left',
                                                            paddingLeft: '0%',
                                                            top: '.6%'
                                                        },
                                                    ]}
                                                    placeholder="Username"
                                                    placeholderTextColor="#94939B"
                                                    onChangeText={handleChange('username')}
                                                    onBlur={handleBlur('username')}
                                                    value={values.username}
                                                />
                                            </View>
                                            {errors.username && touched.username && (
                                                <Text style={{ color: 'red', marginTop: 8, paddingLeft: 6 }}>{errors.username}</Text>
                                            )}
                                            <View style={{ marginTop: '5%' }}>
                                                <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, }]}>
                                                    <TextInput
                                                        style={[
                                                            Layout.fullWidth,
                                                            Layout.justifyContentCenter,
                                                            Fonts.textCenter,
                                                            Fonts.fontSizeExtraSmall,
                                                            {
                                                                color: Colors.inputFieldTextColor,
                                                                textAlign: 'left',
                                                                paddingLeft: '0%',
                                                                top: '.6%'
                                                            },
                                                        ]}
                                                        placeholder="Password"
                                                        placeholderTextColor="#94939B"
                                                        secureTextEntry={true}
                                                        onChangeText={handleChange('password')}
                                                        onBlur={handleBlur('password')}
                                                        value={values.password}
                                                    />
                                                </View>
                                                {errors.password && touched.password && (
                                                    <Text style={{ color: 'red', marginTop: 8, paddingLeft: 6 }}>{errors.password}</Text>
                                                )}
                                            </View>
                                        </View>
                                        <View style={{ marginTop: '6%' }}>
                                            <TouchableOpacity>
                                                <Text
                                                    style={[
                                                        Fonts.fontSizeExtraSmall,
                                                        Fonts.fontWeightRegular,
                                                        { color: Colors.buttonTextColor },
                                                    ]}
                                                >
                                                    Forgot password?
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                )}

                                <View style={{ marginTop: '6%' }}>
                                    <TouchableOpacity
                                        onPress={() =>
                                            setLoginMode(
                                                loginMode === 'Mobile' ? 'UserName and Password' : 'Mobile'
                                            )
                                        }
                                    >
                                        <Text
                                            style={[
                                                Fonts.fontSizeExtraSmall,
                                                Fonts.fontWeightRegular,
                                                { color: Colors.buttonTextColor },
                                            ]}
                                        >
                                            {loginMode === 'Mobile'
                                                ? 'Login with Username & Password'
                                                : 'Login with phone number'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <View>
                                    <View style={[Layout.row, Layout.alignItemsCenter, { marginTop: '6%' }]}>
                                        <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
                                            <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
                                                {isChecked && (
                                                    <Ionicons name="checkmark-outline" size={18} color="black" />
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '4%' }]}>Get updates on WhatsApp</Text>
                                    </View>
                                    <View style={{ marginTop: '10%' }}>

                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>By logging in, you agree to <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> T&C</Text>  and <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> Privacy policy</Text></Text>

                                    </View>
                                </View>
                                <View>
                                    <TouchableOpacity
                                        style={[
                                            styles.smallBtn,
                                            Layout.justifyContentCenter,
                                            { height: 48, borderRadius: 12, marginTop: '4%' },
                                        ]}
                                        onPress={handleSubmit}
                                    >
                                        <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                            <Text
                                                style={[
                                                    Layout.textAlignCenter,
                                                    Fonts.fontSizeExtraSmall,
                                                    Fonts.fontWeightLarge,
                                                    { color: Colors.homeScreenSmallBtnText },
                                                ]}
                                            >
                                                LOGIN
                                            </Text>
                                            <AntDesign
                                                name="arrowright"
                                                size={20}
                                                style={{ marginLeft: '2%' }}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </Formik>
                </View>
            </ScrollView>
        </View>
    );
};

export default Loginscreen;

const styles = StyleSheet.create({
    inputField: {
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
    },
    flag: {
        marginRight: 5,
        fontSize: 18,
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
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.white
    },
    checkboxChecked: {
        backgroundColor: Colors.buttonBackgroundColor,
    },
});
