import { StyleSheet, Text, View, Image, TextInput } from 'react-native'
import React, { useState } from 'react'
import { Colors, FontWeight } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { CheckBox } from 'react-native-elements';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Formik } from 'formik';
import * as Yup from 'yup';

const mobileOtpSchema = Yup.object().shape({
    mobile: Yup.string()
        .min(10, 'Must be exactly 10 digits')
        .max(10, 'Must be exactly 10 digits')
        .matches(/^[0-9]+$/, 'Must be only digits')
        .required('Mobile is Required'),
    otp: Yup.string()
        .min(6, 'Must be exactly 6 digits')
        .max(6, 'Must be exactly 6 digits')
        .matches(/^[0-9]+$/, 'Must be only digits')
        .required('Otp is Required')
});

const emailPasswordSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required')
});


const Loginscreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [checked, setChecked] = useState(false);
    const [loginMode, setLoginMode] = useState('Mobile')


    return (
        <View style={[Layout.container]}>
            <View style={[{ padding: '6%' }]}>
                <Image
                    style={{ width: 171, height: 133, }}
                    source={Images.logo}
                    resizeMode={'contain'}
                />
                {/* {loginMode === "Mobile" ? (
                    <View>
                        <View style={{ width: '60%', }}>
                            <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Welcome to Exam Factor!</Text>
                        </View>
                        <View style={{ width: '60%', marginTop: "3%" }}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Share your basic details for a personalised experience</Text>
                        </View>
                        
                            
                                <View style={{ marginTop: "6%" }}>
                                    <View>
                                        <TextInput style={[styles.mobileNumber, Layout.fullWidth, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Mobile Number' placeholderTextColor="#94939B" >🇮🇳
                                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.white }]}>  +91</Text>
                                        </TextInput>
                                    </View>
                                    <View style={{ marginTop: '5%' }}>
                                        <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Enter referral code (optional)' placeholderTextColor="#94939B" ></TextInput>
                                    </View>
                                </View>
                    </View>
                ) : (
                    <View>
                        <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Exam Factor!</Text>
                        <View style={{ marginTop: '3%' }}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Login with username & password</Text>
                        </View>
                        <View style={{ marginTop: "6%" }}>
                            <TextInput style={[styles.mobileNumber, Layout.fullWidth, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Username' placeholderTextColor="#94939B" ></TextInput>
                            <View style={{ marginTop: '5%' }}>
                                <TextInput style={[styles.mobileNumber, Layout.justifyContentCenter, Fonts.textCenter, { color: Colors.textGray, textAlign: 'left', paddingLeft: '3%' }]} keyboardType="phone-pad" placeholder='Password' placeholderTextColor="#94939B" ></TextInput>
                            </View>
                        </View>
                        <View style={{ marginTop: '6%' }}>
                            <TouchableOpacity>
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>Forgot password?</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )} */}



                {/* <View style={{ marginTop: '6%' }}>
                    <TouchableOpacity onPress={() => setLoginMode(loginMode === "Mobile" ? 'UserName and Password' : "Mobile")}>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>{loginMode === "Mobile" ? "Login with Username & Password" : "Login with phone number"}</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: '6%' }}>
                    <CheckBox
                        title="Get updates on WhatsApp"
                        checked={checked}
                        onPress={() => setChecked(!checked)}
                        checkedIcon="check-square"
                        uncheckedIcon="square"
                        containerStyle={styles.checkboxContainer}
                    />
                </View>
                <View style={{ marginTop: '15%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white, textAlign: 'center' }]}>By logging in, you agree to <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> T&C</Text>  and <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> Privacy policy</Text></Text>
                </View> */}
                {/* {loginMode === "Mobile" ? (
                    <View>
                        <TouchableOpacity style={[styles.smallBtn, Layout.justifyContentCenter, { height: 48, borderRadius: 12, marginTop: '10%' }]}>
                            <View style={[Layout.display, Layout.row]}>
                                <Text style={[Layout.textAlignCenter, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>LOGIN</Text>
                                <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%' }} />
                            </View>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View>
                        <TouchableOpacity style={[styles.smallBtn, Layout.justifyContentCenter, { height: 48, borderRadius: 12, marginTop: '10%' }]}>
                            <View style={[Layout.display, Layout.row]}>
                                <Text style={[Layout.textAlignCenter, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>LOGIN123</Text>
                                <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%' }} />
                            </View>
                        </TouchableOpacity>
                    </View>
                )} */}





<Formik
          initialValues={{ mobile: '', otp: '' }}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            resetForm({ values: '' });
            navigation.navigate('AuthorizedStack');
          }}
          validationSchema={mobileOtpSchema}>
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            setFieldTouched,
            isValid
          }) => (
            <View style={styles.formContainer}>
              <View style={styles.inputWrapper}>
                <View style={{ display: 'flex', position: 'relative', }}>
                  <TextInput
                    style={[
                      styles.inputStyle,
                      errors.mobile ? styles.inputError : null
                    ]}
                    keyboardType="phone-pad"
                    value={values.mobile}
                    onChangeText={handleChange('mobile')}
                    onBlur={() => setFieldTouched('mobile')}
                  />
                  <TouchableOpacity style={{ position: 'absolute', right: '5%', top: '25%' }}>
                    <Text style={{ textDecorationLine: 'underline', fontSize: 14 }}>Get OTP</Text>
                  </TouchableOpacity>
                </View>
                {errors.mobile && touched.mobile && (
                  <Text
                    style={[
                      Fonts.validationErrorText,
                      { marginTop: '2%' }
                    ]}>
                    {errors.mobile}
                  </Text>
                )}
              </View>
              <Text style={[Fonts.OTPText, { marginBottom: 10 }]}>OTP</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[
                    styles.inputStyle,
                    errors.otp ? styles.inputError : null
                  ]}
                  keyboardType="phone-pad"
                  value={values.otp}
                  onChangeText={handleChange('otp')}
                  onBlur={() => setFieldTouched('otp')}
                />
                {errors.otp && touched.otp && (
                  <Text
                    style={[
                      Fonts.validationErrorText,
                      { marginTop: '2%' }
                    ]}>
                    {errors.otp}
                  </Text>
                )}
              </View>
              <TouchableOpacity
                onPress={handleSubmit}
                style={[styles.submitBtn]}>
                <Text style={[Fonts.submitBtnText, Layout.textAlign]}>
                  Log in
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>


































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















    formContainer: {
        backgroundColor: '#fff',
        padding: 20,
        width: '100%'
      },
      inputWrapper: {
        marginBottom: 15
      },
      inputStyle: {
        borderColor: '#6D7C8D',
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        height: 45
      },
      submitBtn: {
        backgroundColor: '#F26D0C',
        marginTop: '10%',
        borderRadius: 5,
        paddingBottom: '5',
        justifyContent: 'center',
        height: 45
      },
      inputError: {
        borderColor: 'red'
      },
})