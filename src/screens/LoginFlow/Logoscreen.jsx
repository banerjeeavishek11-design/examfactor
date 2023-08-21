import { StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect } from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Logoscreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('SplashScreen');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

//   useEffect(() => {
//     checkTokenValidity();
// }, []);

//   const checkTokenValidity = async () => {
//     try {
//         // Check if the accessToken exists in AsyncStorage
//         const accessToken = await AsyncStorage.getItem('accessToken');
        
//         if (accessToken) {
//             // You may need to decode and validate the JWT token here
//             // For example, you can decode the token to get the expiration date
//             // and compare it with the current date to check if it's expired.

//             // If the token is valid, navigate to the home page
//             navigation.navigate('AuthorizecStack');
//         } else {
//             // If there's no accessToken, navigate to the login screen
//             navigation.navigate('Login');
//         }
//     } catch (error) {
//         console.log('Error checking token validity:', error);
//     }
// };


  return (
    <View style={[Layout.container]}>
      <View style={{ alignItems: 'center', justifyContent: 'center', flex:1 }}>
        {/* <Image
          style={{ width: 223, height: 280 }}
          source={Images.loginScreenImage.logoScreenLogo}
          resizeMode={'contain'}
        /> */}
        <Text style={[Fonts.fontSizeExtraRegular,Fonts.fontWeightLarge,Layout.textAlignCenter,{color:Colors.white}]}>Exam Factor</Text>
      </View>

    </View>
  )
}

export default Logoscreen

const styles = StyleSheet.create({})








{/* <Formik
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
        </Formik> */}

// const emailPasswordSchema = Yup.object().shape({
//     email: Yup.string().email('Invalid email').required('Email is required'),
//     password: Yup.string()
//         .min(6, 'Password must be at least 6 characters')
//         .required('Password is required')
// });



// const mobileOtpSchema = Yup.object().shape({
//     mobile: Yup.string()
//         .min(10, 'Must be exactly 10 digits')
//         .max(10, 'Must be exactly 10 digits')
//         .matches(/^[0-9]+$/, 'Must be only digits')
//         .required('Mobile is Required'),
//     otp: Yup.string()
//         .min(6, 'Must be exactly 6 digits')
//         .max(6, 'Must be exactly 6 digits')
//         .matches(/^[0-9]+$/, 'Must be only digits')
//         .required('Otp is Required')
// });




// formContainer: {
//     backgroundColor: '#fff',
//     padding: 20,
//     width: '100%'
// },
// inputWrapper: {
//     marginBottom: 15
// },
// inputStyle: {
//     borderColor: '#6D7C8D',
//     borderWidth: 1,
//     borderRadius: 5,
//     padding: 10,
//     height: 45
// },
// submitBtn: {
//     backgroundColor: '#F26D0C',
//     marginTop: '10%',
//     borderRadius: 5,
//     paddingBottom: '5',
//     justifyContent: 'center',
//     height: 45
// },
// inputError: {
//     borderColor: 'red'
// },


















