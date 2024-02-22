// import {
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   TextInput,
//   TouchableOpacity,
//   LogBox,
//   Alert,
// } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import AntDesign from "react-native-vector-icons/AntDesign";

// import React, { useEffect, useState } from "react";
// import { Colors } from "../../theme/Variables";
// import { PrimaryGradient, ResendOTPBotomSheet } from "../../components";
// import { useTheme } from "../../hooks";
// import { useForm, Controller } from "react-hook-form";
// import { useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//   loginByUsername,
//   getOtpFromPhonenumber,
// } from "../../services/loginService";
// import { getStudentSelectedGoalByToken } from "../../services/studentSelectedGoalService";
// import { useDispatch } from "react-redux";
// import { notifyMessage } from "../../utils/error-toast-API";
// import { showStudentSelectedGoalData } from "../../store/studentSelectedGoalData";

// const LoginScreen = () => {
//   LogBox.ignoreAllLogs();
//   const [loginWithMobile, setLoginWithMobile] = useState(true);
//   const [isChecked, setIsChecked] = useState(true);
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [phoneNumber, setPhoneNumber] = useState();
//   const [resendOtpCount, setResendOtpCount] = useState(0);
//   const [textInputValues, setTextInputValues] = useState({
//     username: "",
//     password: "",
//     referralCode: "",
//     mobileNumber: "",
//   });

//   const dispatch = useDispatch();

//   const navigation = useNavigation();

//   const { Fonts, Images, Layout } = useTheme();

//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const handleCheckboxToggle = () => {
//     setIsChecked((prev) => !prev);
//   };

//   const handleModal = () => {
//     setIsModalVisible((prev) => !prev);
//   };

//   const clearTextInputs = () => {
//     setTextInputValues({
//       username: "",
//       password: "",
//       referralCode: "",
//       mobileNumber: "",
//     });
//   };

//   //Starting resend otp countdown
//   useEffect(() => {
//     if (resendOtpCount != 0) {
//       const interval = setInterval(() => {
//         setResendOtpCount((prevCountdown) => prevCountdown - 1);
//       }, 1000);

//       return () => clearInterval(interval);
//     } else if (resendOtpCount === 0) {
//       return;
//     }
//   }, [resendOtpCount]);

//   const getStudentSelectedGoal = async () => {
//     try {
//       const accessToken = await AsyncStorage.getItem("accessToken");
//       let selectedGoalsByStudent = await getStudentSelectedGoalByToken(
//         accessToken
//       );

//       await AsyncStorage.setItem(
//         "studentId",
//         selectedGoalsByStudent.data.studentId
//       );

//       if (selectedGoalsByStudent.data.selectedGoals.length > 0) {
//         const subjects =
//           selectedGoalsByStudent.data.selectedGoals[0].exams[0].subjects;

//         subjects.sort((a, b) => a.displaySequence - b.displaySequence);

//         dispatch(
//           showStudentSelectedGoalData(selectedGoalsByStudent.data.selectedGoals)
//         );

//         await AsyncStorage.setItem(
//           "selectedGoals",
//           JSON.stringify(selectedGoalsByStudent.data.selectedGoals)
//         );

//         navigation.reset({
//           index: 0,
//           routes: [{ name: "AuthorizecStack" }],
//         });
//       } else {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Category" }],
//         });
//       }
//     } catch (error) {
//       console.log("consolefromCategoryforselectedgoal", error);
//       notifyMessage(error.message);
//     }
//   };

//   //handle login submit with phone number
//   const handleLogin = async (data) => {
//     if (Object.keys(errors).length === 0) {
//       setPhoneNumber(data.mobileNumber);
//       let params = {
//         phoneNumber: data.mobileNumber,
//       };
//       try {
//         let data = await getOtpFromPhonenumber(params);
//         setResendOtpCount(data.data.expires_in);
//         setIsModalVisible((prev) => !prev);
//       } catch (error) {
//         console.log("error from getOTP " + error);
//         if (error?.response?.status === 401 || error.code === "invalid_grant") {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//           setLoading(false);
//           notifyMessage("Login required");
//         } else {
//           notifyMessage("Something went wrong while get OTP");
//           navigation.goBack();
//         }
//       }
//     }
//   };

//   //handle login submit using username and password
//   const handleUsernameLogin = async (data) => {
//     if (Object.keys(errors).length === 0) {
//       let requiredBody = {
//         userName: data.username,
//         password: data.password,
//         mode: "USERNAME_PASSWORD",
//       };
//       try {
//         let data = await loginByUsername(requiredBody);
//         console.log("data from login", data.data);
//         await AsyncStorage.setItem("accessToken", data.data.access_token);
//         await AsyncStorage.setItem("refreshToken", data.data.refresh_token);
//         getStudentSelectedGoal();
//       } catch (error) {
//         console.log("error from loginByUsername " + error);
//         if (error?.response?.status === 401 || error.code === "invalid_grant") {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//           setLoading(false);
//           notifyMessage("Login required");
//         } else {
//           notifyMessage("Something went wrong while user login");
//           navigation.goBack();
//         }
//       }
//     }
//   };

//   return (
//     <View>
//       <Image source={Images.logo} style={styles.logo} />
//       {loginWithMobile ? (
//         <View>
//           <View style={{ width: "70%" }}>
//             <Text
//               style={[
//                 Fonts.fontSizeExtraLarge,
//                 Fonts.fontWeightLarge,
//                 styles.heading,
//               ]}
//             >
//               Welcome to ExamFactor!
//             </Text>
//           </View>
//           <View style={{ width: "55%" }}>
//             <Text
//               style={[
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightSmall,
//                 styles.subheading,
//               ]}
//             >
//               Share your basic details for a personalised experience
//             </Text>
//           </View>
//           {/* <View> */}
//           <Controller
//             name="mobileNumber"
//             control={control}
//             rules={{
//               required: "This feild is required",
//               pattern: {
//                 value:
//                   /^(\+\d{1,2}\s?)?(\d{10}|\d{3}-\d{3}-\d{4}|\(\d{3}\)\s?\d{3}-\d{4}|\d{4}\s\d{6})$/,
//                 message: "Invalid Mobile Number",
//               },
//             }}
//             render={({
//               field: { value, onChange, onBlur },
//               fieldState: { error },
//             }) => (
//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   styles.mobileNumberInput,
//                   {
//                     borderColor: errors.mobileNumber
//                       ? "rgba(255, 0, 0, 0.5)"
//                       : "rgba(255, 255, 255, 0.3)",
//                   },
//                 ]}
//               >
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.alignItemsCenter,
//                     { marginRight: 10 },
//                   ]}
//                 >
//                   <View style={{ borderRadius: 50 }}>
//                     <Text style={styles.flag}>🇮🇳</Text>
//                   </View>
//                   <Text
//                     style={[
//                       Fonts.fontSizeExtraSmall,
//                       Fonts.fontWeightRegular,
//                       { color: Colors.white, marginTop: "5%", opacity: 0.8 },
//                     ]}
//                   >
//                     +91
//                   </Text>
//                 </View>
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: "left",
//                       paddingLeft: "0%",
//                       top: ".6%",
//                     },
//                   ]}
//                   // keyboardType="phone-pad"
//                   keyboardType="numeric"
//                   placeholder="Mobile Number"
//                   placeholderTextColor="#94939B"
//                   onChangeText={(value) => {
//                     onChange(value);
//                     setTextInputValues((prevState) => ({
//                       ...prevState,
//                       mobileNumber: value,
//                     }));
//                   }}
//                   onBlur={onBlur}
//                   value={textInputValues.mobileNumber}
//                 />
//               </View>
//             )}
//           />
//           {errors.mobileNumber && (
//             <Text
//               style={{
//                 position: "absolute",
//                 flex: 1,
//                 color: "red",
//                 // marginTop: "2%",
//                 // marginLeft: "1%",
//                 left: 32,
//                 top: 477,
//                 opacity: 0.5,
//               }}
//             >
//               {errors.mobileNumber.message || null}
//             </Text>
//           )}
//           <Controller
//             control={control}
//             render={({ field: { onChange, onBlur, value } }) => (
//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   styles.referralCodeInput,
//                   { top: errors.mobileNumber ? 500 : 485 },
//                 ]}
//               >
//                 <TextInput
//                   style={[
//                     Layout.fullWidth,
//                     Layout.justifyContentCenter,
//                     Fonts.textCenter,
//                     Fonts.fontSizeExtraSmall,
//                     {
//                       color: Colors.inputFieldTextColor,
//                       textAlign: "left",
//                       paddingLeft: "0%",
//                       top: ".6%",
//                     },
//                   ]}
//                   placeholder="Enter referral code (optional)"
//                   placeholderTextColor="#94939B"
//                   onChangeText={(value) => {
//                     onChange(value);
//                     setTextInputValues((prevState) => ({
//                       ...prevState,
//                       referralCode: value,
//                     }));
//                   }}
//                   onBlur={onBlur}
//                   value={textInputValues.referralCode}
//                 />
//               </View>
//             )}
//             name="referralCode"
//           />
//           {/* </View> */}

//           <View>
//             <TouchableOpacity
//               onPress={() => {
//                 setLoginWithMobile(false);
//                 clearTextInputs();
//               }}
//             >
//               <Text
//                 style={[
//                   Fonts.fontSizeExtraSmall,
//                   Fonts.fontWeightRegular,
//                   {
//                     color: Colors.buttonTextColor,
//                     top: 553,
//                     left: 30,
//                     position: "absolute",
//                   },
//                 ]}
//               >
//                 Login with Username & Password
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       ) : (
//         <View>
//           <View style={{ width: "70%" }}>
//             <Text
//               style={[
//                 Fonts.fontSizeExtraLarge,
//                 Fonts.fontWeightLarge,
//                 styles.heading,
//               ]}
//               // style={styles.heading}
//             >
//               ExamFactor!
//             </Text>
//           </View>
//           <View style={{ width: "70%" }}>
//             <Text
//               style={[
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightSmall,
//                 {
//                   color: Colors.shareText,
//                   height: 48,
//                   top: 260,
//                   left: 30,
//                   position: "absolute",
//                 },
//               ]}
//             >
//               Login with username & password
//             </Text>
//           </View>
//           <View>
//             <Controller
//               name="username"
//               control={control}
//               rules={{
//                 required: "This feild is required",
//               }}
//               render={({ field: { onChange, onBlur, value } }) => (
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.alignItemsCenter,
//                     styles.mobileNumberInput,
//                     {
//                       paddingHorizontal: 10,
//                       borderColor: errors.username
//                         ? "rgba(255, 0, 0, 0.5)"
//                         : "rgba(255, 255, 255, 0.3)",
//                       top: 389,
//                       left: 35,
//                     },
//                   ]}
//                 >
//                   <TextInput
//                     style={[
//                       Layout.fullWidth,
//                       Layout.justifyContentCenter,
//                       Fonts.textCenter,
//                       Fonts.fontSizeExtraSmall,
//                       {
//                         color: Colors.inputFieldTextColor,
//                         textAlign: "left",
//                         paddingLeft: "0%",
//                         top: ".6%",
//                       },
//                     ]}
//                     placeholder="Username"
//                     placeholderTextColor="#94939B"
//                     onBlur={onBlur}
//                     onChangeText={(value) => {
//                       onChange(value);
//                       setTextInputValues((prevState) => ({
//                         ...prevState,
//                         username: value,
//                       }));
//                     }}
//                     value={textInputValues.username}
//                   />
//                 </View>
//               )}
//             />
//             {errors.username && (
//               <Text
//                 style={{
//                   position: "absolute",
//                   top: 438,
//                   left: 35,
//                   color: "rgba(255,0,0,0.5)",
//                 }}
//               >
//                 {errors.username.message || null}
//               </Text>
//             )}
//             <Controller
//               name="password"
//               control={control}
//               rules={{
//                 required: {
//                   value: true,
//                   message: "this feild is required",
//                 },
//               }}
//               render={({ field: { onChange, onBlur, value } }) => (
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.alignItemsCenter,
//                     styles.mobileNumberInput,
//                     {
//                       paddingHorizontal: 10,
//                       borderColor: errors.password
//                         ? "rgba(255, 0, 0, 0.5)"
//                         : "rgba(255, 255, 255, 0.3)",
//                       top: errors.username ? 465 : 447,
//                       left: 35,
//                     },
//                   ]}
//                 >
//                   <TextInput
//                     style={[
//                       Layout.fullWidth,
//                       Layout.justifyContentCenter,
//                       Fonts.textCenter,
//                       Fonts.fontSizeExtraSmall,
//                       {
//                         color: Colors.inputFieldTextColor,
//                         textAlign: "left",
//                         paddingLeft: "0%",
//                         top: ".6%",
//                       },
//                     ]}
//                     placeholder="Password"
//                     placeholderTextColor="#94939B"
//                     secureTextEntry={true}
//                     onBlur={onBlur}
//                     onChangeText={(value) => {
//                       onChange(value);
//                       setTextInputValues((prevState) => ({
//                         ...prevState,
//                         password: value,
//                       }));
//                     }}
//                     value={textInputValues.password}
//                   />
//                 </View>
//               )}
//             />
//             {errors.password && (
//               <Text
//                 style={{
//                   position: "absolute",
//                   top: 515,
//                   left: 35,
//                   color: "rgba(255,0,0,0.5)",
//                 }}
//               >
//                 {errors.password.message || null}
//               </Text>
//             )}
//           </View>

//           <View>
//             <TouchableOpacity
//               onPress={() => {
//                 setLoginWithMobile(true);
//                 clearTextInputs();
//               }}
//             >
//               <Text
//                 style={[
//                   Fonts.fontSizeExtraSmall,
//                   Fonts.fontWeightRegular,
//                   {
//                     color: Colors.buttonTextColor,
//                     top: 555,
//                     left: 34,
//                     position: "absolute",
//                   },
//                 ]}
//               >
//                 Login with phone number
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       )}

//       <View>
//         <View
//           style={[
//             Layout.row,
//             Layout.alignItemsCenter,
//             { top: 597, left: 30, position: "absolute" },
//           ]}
//         >
//           <TouchableOpacity
//             onPress={() => handleCheckboxToggle()}
//             activeOpacity={0.8}
//           >
//             <View
//               style={[
//                 styles.checkbox,
//                 isChecked && { backgroundColor: Colors.buttonBackgroundColor },
//               ]}
//             >
//               {isChecked && (
//                 <Ionicons name="checkmark-outline" size={18} color="black" />
//               )}
//             </View>
//           </TouchableOpacity>
//           <Text
//             style={[
//               Fonts.fontSizeTiny,
//               Fonts.fontWeightSmall,
//               { color: Colors.white, marginLeft: "4%" },
//             ]}
//           >
//             Get updates on WhatsApp
//           </Text>
//         </View>
//       </View>

//       <View style={[Layout.row, styles.termsAndConditions]}>
//         <Text
//           style={[
//             Fonts.fontSizeSmall,
//             Fonts.fontWeightSmall,
//             {
//               color: Colors.white,
//               textAlign: "center",
//               marginRight: "2%",
//               opacity: 0.7,
//             },
//           ]}
//         >
//           By logging in, you agree to
//         </Text>
//         <TouchableOpacity
//           style={{ marginRight: "2%" }}
//           // onPress={() => setModalVisible(true)}
//           // onPress={openTermsAndCondition}
//         >
//           <Text
//             style={[
//               Fonts.fontSizeSmall,
//               { color: Colors.buttonTextColor, opacity: 0.7 },
//             ]}
//           >
//             T&C
//           </Text>
//         </TouchableOpacity>
//         <Text
//           style={[
//             Fonts.fontSizeSmall,
//             { color: Colors.white, opacity: 0.7, marginRight: "2%" },
//           ]}
//         >
//           and
//         </Text>
//         <TouchableOpacity
//         // onPress={openPrivacyPolicy}
//         >
//           <Text
//             style={[
//               Fonts.fontSizeSmall,
//               { color: Colors.buttonTextColor, opacity: 0.7 },
//             ]}
//           >
//             Privacy policy
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <View
//         style={{
//           flexDirection: "row",
//           justifyContent: "center",
//           alignContent: "center",
//           top: 714,
//         }}
//       >
//         <TouchableOpacity
//           onPress={
//             loginWithMobile
//               ? handleSubmit(handleLogin)
//               : handleSubmit(handleUsernameLogin)
//           }
//         >
//           <PrimaryGradient
//             styleProp={[
//               styles.loginButton,
//               Layout.justifyContentCenter,
//               { height: 48, borderRadius: 12 },
//             ]}
//           >
//             <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//               <Text
//                 style={[
//                   Fonts.fontSizeRegular,
//                   Fonts.fontWeightLarge,
//                   { color: Colors.homeScreenSmallBtnText },
//                 ]}
//               >
//                 LOGIN
//               </Text>
//               <AntDesign
//                 name="arrowright"
//                 size={20}
//                 style={{ marginLeft: "2%", top: -1 }}
//               />
//             </View>
//           </PrimaryGradient>
//         </TouchableOpacity>
//       </View>
//       <ResendOTPBotomSheet
//         // handleOtpValue={handleOtpValue}
//         getStudentSelectedGoal={getStudentSelectedGoal}
//         disableButton={resendOtpCount === 0 ? false : true}
//         count={resendOtpCount}
//         resendOTPBottomSheetVisible={isModalVisible}
//         mobileNumber={phoneNumber}
//         setResendOTPBottomSheetVisible={handleModal}
//       />
//     </View>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   logo: {
//     width: 110,
//     height: 111.83,
//     top: 100,
//     left: 30,
//     position: "absolute",
//   },
//   heading: {
//     height: 72,
//     color: Colors.white,
//     top: 227,
//     left: 30,
//     position: "absolute",
//     lineHeight: 36,
//   },
//   subheading: {
//     color: Colors.shareText,
//     height: 48,
//     top: 290,
//     left: 30,
//     position: "absolute",
//   },
//   flag: {
//     marginRight: 5,
//     // fontSize: 18,
//     width: 20,
//     height: 16,
//   },
//   mobileNumberInput: {
//     alignItems: "center",
//     position: "absolute",
//     width: 311,
//     height: 48,
//     top: 350,
//     left: 32,
//     color: "rgba(255, 255, 255, 0.3)",
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 10,
//   },
//   referralCodeInput: {
//     position: "absolute",
//     width: 311,
//     height: 48,
//     left: 33,
//     borderWidth: 1,
//     borderColor: "rgba(255, 255, 255, 0.3)",
//     borderRadius: 12,
//     paddingHorizontal: 10,
//   },
//   checkbox: {
//     width: 22,
//     height: 22,
//     borderRadius: 6,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: Colors.white,
//     opacity: 0.8,
//   },
//   termsAndConditions: {
//     position: "absolute",
//     justifyContent: "space-around",
//     top: 680,
//     width: 299,
//     height: 18,
//     left: 38,
//     textAlign: "center",
//   },
//   loginButton: {
//     height: 32,
//     width: 311,
//     borderRadius: 9,
//     paddingLeft: 20,
//     paddingRight: 20,
//     alignItems: "center",
//     justifyContent: "center",
//   },
// });

import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  LogBox,
  Alert,
  Linking,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import React, { useEffect, useState } from 'react';
import { Colors } from '../../theme/Variables';
import { PrimaryGradient, ResendOTPBotomSheet } from '../../components';
import { useTheme } from '../../hooks';
import { useForm, Controller } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  loginByUsername,
  getOtpFromPhonenumber,
} from '../../services/loginService';
import { getStudentSelectedGoalByToken } from '../../services/studentSelectedGoalService';
import { useDispatch } from 'react-redux';
import { notifyMessage } from '../../utils/error-toast-API';
import { showStudentSelectedGoalData } from '../../store/studentSelectedGoalData';

const LoginScreen = () => {
  const [loginWithMobile, setLoginWithMobile] = useState(true);
  const [isChecked, setIsChecked] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState();
  const [resendOtpCount, setResendOtpCount] = useState(0);
  const [textInputValues, setTextInputValues] = useState({
    username: '',
    password: '',
    referralCode: '',
    mobileNumber: '',
  });

  const dispatch = useDispatch();

  const navigation = useNavigation();

  const { Fonts, Images, Layout } = useTheme();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleCheckboxToggle = () => {
    setIsChecked((prev) => !prev);
  };

  const handleModal = () => {
    setIsModalVisible((prev) => !prev);
  };

  const clearTextInputs = () => {
    setTextInputValues({
      username: '',
      password: '',
      referralCode: '',
      mobileNumber: '',
    });
  };

  //Starting resend otp countdown
  useEffect(() => {
    if (resendOtpCount != 0) {
      const interval = setInterval(() => {
        setResendOtpCount((prevCountdown) => prevCountdown - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else if (resendOtpCount === 0) {
      return;
    }
  }, [resendOtpCount]);

  const getStudentSelectedGoal = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      let selectedGoalsByStudent = await getStudentSelectedGoalByToken(
        accessToken
      );

      await AsyncStorage.setItem(
        'studentId',
        selectedGoalsByStudent.data.studentId
      );

      if (selectedGoalsByStudent.data.selectedGoals.length > 0) {
        const subjects =
          selectedGoalsByStudent.data.selectedGoals[0].exams[0].subjects;

        subjects.sort((a, b) => a.displaySequence - b.displaySequence);

        dispatch(
          showStudentSelectedGoalData(selectedGoalsByStudent.data.selectedGoals)
        );

        await AsyncStorage.setItem(
          'selectedGoals',
          JSON.stringify(selectedGoalsByStudent.data.selectedGoals)
        );

        navigation.reset({
          index: 0,
          routes: [{ name: 'AuthorizecStack' }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Category' }],
        });
      }
    } catch (error) {
      console.log('consolefromCategoryforselectedgoal', error);
      notifyMessage(error.message);
    }
  };

  //handle login submit with phone number
  const handleLogin = async (data) => {
    if (Object.keys(errors).length === 0) {
      setPhoneNumber(data.mobileNumber);
      let params = {
        phoneNumber: data.mobileNumber,
      };
      try {
        let data = await getOtpFromPhonenumber(params);
        setResendOtpCount(data.data.expires_in);
        setIsModalVisible((prev) => !prev);
      } catch (error) {
        console.log('error from getOTP ' + error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          setLoading(false);
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while get OTP');
          navigation.goBack();
        }
      }
    }
  };

  //handle login submit using username and password
  const handleUsernameLogin = async (data) => {
    if (Object.keys(errors).length === 0) {
      let requiredBody = {
        userName: data.username,
        password: data.password,
        mode: 'USERNAME_PASSWORD',
      };
      try {
        let data = await loginByUsername(requiredBody);
        console.log('data from login', data.data);
        await AsyncStorage.setItem('accessToken', data.data.access_token);
        await AsyncStorage.setItem('refreshToken', data.data.refresh_token);
        getStudentSelectedGoal();
      } catch (error) {
        console.log('error from loginByUsername ' + error);
        if (error?.response?.status === 401 || error.code === 'invalid_grant') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          setLoading(false);
          notifyMessage('Login required');
        } else {
          notifyMessage('Something went wrong while user login');
          navigation.goBack();
        }
      }
    }
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://www.examfactor.com/privacy-policy/');
  };

  const openTermsAndCondition = () => {
    Linking.openURL('https://www.examfactor.com/terms-and-conditions/');
  };

  const handleOutsideTap = () => {
    Keyboard.dismiss();
  };

  return (
    <View style={[Layout.paddingForFullScreen, { marginTop: '10%' }]}>
      <TouchableWithoutFeedback onPress={handleOutsideTap}>
        <View>
          <View>
            <Image source={Images.logo} style={styles.logo} />
          </View>
          {loginWithMobile ? (
            <View>
              <View style={{ width: '80%' }}>
                <Text
                  style={[
                    Fonts.fontSizeExtraLarge,
                    Fonts.fontWeightLarge,
                    styles.heading,
                  ]}
                >
                  Welcome to ExamFactor!
                </Text>
              </View>
              <View style={{ width: '75%' }}>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightSmall,
                    styles.subheading,
                  ]}
                >
                  Share your basic details for a personalised experience
                </Text>
              </View>
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
              >
                <View style={{ marginTop: '3%', marginLeft: '3%' }}>
                  <Controller
                    name='mobileNumber'
                    control={control}
                    rules={{
                      required: 'Phone number is required',
                      pattern: {
                        value:
                          /^(\+\d{1,2}\s?)?(\d{10}|\d{3}-\d{3}-\d{4}|\(\d{3}\)\s?\d{3}-\d{4}|\d{4}\s\d{6})$/,
                        message: 'Please enter 10 digit only',
                      },
                    }}
                    render={({
                      field: { value, onChange, onBlur },
                      fieldState: { error },
                    }) => (
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.alignItemsCenter,
                          styles.mobileNumberInput,
                          {
                            borderColor: errors.mobileNumber
                              ? 'rgba(255, 0, 0, 0.5)'
                              : 'rgba(255, 255, 255, 0.3)',
                          },
                        ]}
                      >
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.alignItemsCenter,
                            { marginRight: 10 },
                          ]}
                        >
                          <View style={{ borderRadius: 50 }}>
                            <Text style={styles.flag}>🇮🇳</Text>
                          </View>
                          <Text
                            style={[
                              Fonts.fontSizeExtraSmall,
                              Fonts.fontWeightRegular,
                              {
                                color: Colors.white,
                                marginTop: '5%',
                                opacity: 0.8,
                                left: 3,
                              },
                            ]}
                          >
                            +91
                          </Text>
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
                              top: '.6%',
                            },
                          ]}
                          autoCorrect={false}
                          autoComplete='tel'
                          keyboardType='numeric'
                          placeholder='Mobile Number'
                          placeholderTextColor='#94939B'
                          textContentType='telephoneNumber'
                          onChangeText={(value) => {
                            onChange(value);
                            setTextInputValues((prevState) => ({
                              ...prevState,
                              mobileNumber: value,
                            }));
                          }}
                          onBlur={onBlur}
                          value={textInputValues.mobileNumber}
                        />
                      </View>
                    )}
                  />
                  {/* {errors.mobileNumber && (
                  <Text
                    style={{
                      flex: 1,
                      color: "red",
                      left: 20,
                      top: 10,
                      opacity: 0.5,
                    }}
                  >
                    {errors.mobileNumber.message || null}
                  </Text>
                )} */}
                  {errors.mobileNumber && (
                    <Text
                      style={{
                        color: 'rgba(255,0,0,0.5)',
                      }}
                    >
                      {errors.mobileNumber.message || null}
                    </Text>
                  )}
                  <Controller
                    name='referralCode'
                    control={control}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.alignItemsCenter,
                          styles.mobileNumberInput,
                          {
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                            // marginTop:'10%'
                          },
                        ]}
                      >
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
                              top: '.6%',
                            },
                          ]}
                          placeholder='Enter referral code (optional)'
                          placeholderTextColor='#94939B'
                          onChangeText={(value) => {
                            onChange(value);
                            setTextInputValues((prevState) => ({
                              ...prevState,
                              referralCode: value,
                            }));
                          }}
                          onBlur={onBlur}
                          value={textInputValues.referralCode}
                        />
                      </View>
                    )}
                  />
                </View>
              </KeyboardAvoidingView>
            </View>
          ) : (
            <>
              <View style={{ width: '60%' }}>
                <Text
                  style={[
                    Fonts.fontSizeExtraLarge,
                    Fonts.fontWeightLarge,
                    styles.heading,
                  ]}
                >
                  ExamFactor!
                </Text>
              </View>
              <View style={{ width: '80%' }}>
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightSmall,
                    styles.subheading,
                  ]}
                >
                  Login with Username & Password
                </Text>
              </View>

              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
              >
                <TouchableWithoutFeedback onPress={handleOutsideTap}>
                  <View style={{ marginTop: '3%', marginLeft: '3%' }}>
                    <Controller
                      name='username'
                      control={control}
                      rules={{
                        required: 'This feild is required',
                      }}
                      render={({ field: { onChange, onBlur, value } }) => (
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.alignItemsCenter,
                            styles.mobileNumberInput,
                            {
                              paddingHorizontal: 10,
                              borderColor: errors.username
                                ? 'rgba(255, 0, 0, 0.5)'
                                : 'rgba(255, 255, 255, 0.3)',
                            },
                          ]}
                        >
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
                                top: '.6%',
                              },
                            ]}
                            placeholder='Username'
                            placeholderTextColor='#94939B'
                            onBlur={onBlur}
                            onChangeText={(value) => {
                              onChange(value);
                              setTextInputValues((prevState) => ({
                                ...prevState,
                                username: value,
                              }));
                            }}
                            value={textInputValues.username}
                          />
                        </View>
                      )}
                    />
                    {errors.username && (
                      <Text
                        style={{
                          color: 'rgba(255,0,0,0.5)',
                        }}
                      >
                        {errors.username.message || null}
                      </Text>
                    )}

                    <Controller
                      name='password'
                      control={control}
                      rules={{
                        required: {
                          value: true,
                          message: 'this feild is required',
                        },
                      }}
                      render={({ field: { onChange, onBlur, value } }) => (
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.alignItemsCenter,
                            styles.mobileNumberInput,
                            {
                              paddingHorizontal: 10,
                              borderColor: errors.username
                                ? 'rgba(255, 0, 0, 0.5)'
                                : 'rgba(255, 255, 255, 0.3)',
                            },
                          ]}
                        >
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
                                top: '.6%',
                              },
                            ]}
                            placeholder='Password'
                            placeholderTextColor='#94939B'
                            secureTextEntry={true}
                            onBlur={onBlur}
                            onChangeText={(value) => {
                              onChange(value);
                              setTextInputValues((prevState) => ({
                                ...prevState,
                                password: value,
                              }));
                            }}
                            value={textInputValues.password}
                          />
                        </View>
                      )}
                    />
                    {errors.password && (
                      <Text
                        style={{
                          color: 'rgba(255,0,0,0.5)',
                        }}
                      >
                        {errors.password.message || null}
                      </Text>
                    )}
                  </View>
                </TouchableWithoutFeedback>
              </KeyboardAvoidingView>
              {/* <View style={{marginTop:'3%',marginLeft:'5%'}}>
            <TouchableOpacity
              onPress={() => {
                setLoginWithMobile(true);
                clearTextInputs();
              }}
            >
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightRegular,
                  {
                    color: Colors.buttonTextColor,
                  },
                ]}
              >
                Login with phone number
              </Text>
            </TouchableOpacity>
          </View> */}
            </>
          )}

          {/* {!loginWithMobile ? (
            <View style={{ marginTop: "6%", marginLeft: "5%" }}>
              <TouchableOpacity>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "400",
                    color: Colors.buttonTextColor,
                  }}
                >
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>
          ) : null} */}

          <View style={{ marginTop: '4%', marginLeft: '5%' }}>
            <TouchableOpacity
              onPress={() => {
                setLoginWithMobile(!loginWithMobile);
                clearTextInputs();
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  color: Colors.buttonTextColor,
                }}
              >
                {loginWithMobile
                  ? 'Login with Username & Password'
                  : 'Login with phone number'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* <View style={{ marginTop: "5%", marginLeft: "5%" }}>
            <View style={[Layout.row, Layout.alignItemsCenter]}>
              <TouchableOpacity
                onPress={() => handleCheckboxToggle()}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.checkbox,
                    isChecked && {
                      backgroundColor: Colors.buttonBackgroundColor,
                    },
                  ]}
                >
                  {isChecked && (
                    <Ionicons
                      name="checkmark-outline"
                      size={18}
                      color="black"
                    />
                  )}
                </View>
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, marginLeft: "4%" },
                ]}
              >
                Get updates on WhatsApp
              </Text>
            </View>
          </View> */}

          <View style={{ marginTop: '15%' }}>
            <View style={[Layout.row, styles.termsAndConditions]}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    textAlign: 'center',
                    marginRight: '2%',
                    opacity: 0.7,
                  },
                ]}
              >
                By logging in, you agree to
              </Text>
              <TouchableOpacity
                style={{ marginRight: '2%' }}
                // onPress={() => setModalVisible(true)}
                onPress={openTermsAndCondition}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    { color: Colors.buttonTextColor, opacity: 0.7 },
                  ]}
                >
                  T&C
                </Text>
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  { color: Colors.white, opacity: 0.7, marginRight: '2%' },
                ]}
              >
                and
              </Text>
              <TouchableOpacity onPress={openPrivacyPolicy}>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    { color: Colors.buttonTextColor, opacity: 0.7 },
                  ]}
                >
                  Privacy policy
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignContent: 'center',
                marginTop: '5%',
              }}
            >
              <TouchableOpacity
                onPress={
                  loginWithMobile
                    ? handleSubmit(handleLogin)
                    : handleSubmit(handleUsernameLogin)
                }
              >
                <PrimaryGradient
                  styleProp={[
                    styles.loginButton,
                    Layout.justifyContentCenter,
                    { height: 48, borderRadius: 12 },
                  ]}
                >
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      LOGIN
                    </Text>
                    <AntDesign
                      name='arrowright'
                      size={20}
                      style={{ marginLeft: '2%', top: -1 }}
                    />
                  </View>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>

          <ResendOTPBotomSheet
            // handleOtpValue={handleOtpValue}
            getStudentSelectedGoal={getStudentSelectedGoal}
            disableButton={resendOtpCount === 0 ? true : false}
            count={resendOtpCount}
            resendOTPBottomSheetVisible={isModalVisible}
            mobileNumber={phoneNumber}
            setResendOTPBottomSheetVisible={handleModal}
          />
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  logo: {
    marginTop: '10%',
    marginLeft: '4%',
  },
  heading: {
    color: Colors.white,
    marginLeft: '5%',
  },
  subheading: {
    color: Colors.shareText,
    marginLeft: '5%',
  },
  mobileNumberInput: {
    width: '100%',
    height: 48,
    color: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    marginTop: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    opacity: 0.8,
  },

  termsAndConditions: {
    marginTop: '5%',
    // marginLeft: "5%",
    marginRight: '4%',
    width: '80%',
    height: 18,
    alignSelf: 'center',
  },

  loginButton: {
    height: 32,
    width: 311,
    borderRadius: 9,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
