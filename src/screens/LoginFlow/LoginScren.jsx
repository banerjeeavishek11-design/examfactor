import { StyleSheet, Text, View, Image, Button } from "react-native";
import React, { useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import AntDesign from "react-native-vector-icons/AntDesign";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { TextInput } from "react-native-gesture-handler";
import { authorize } from "react-native-app-auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useForm, Controller } from "react-hook-form";
import { useSelector,useDispatch } from "react-redux";
// import { ReferandearnBottomsheet, ResendOTPBotomSheet } from '../../components';
import { getStudentSelectedGoalByToken } from "../../services/studentSelectedGoalService";
import { showStudentSelectedGoalData } from "../../store/studentSelectedGoalData";

const Loginscreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const [isChecked, setIsChecked] = useState(false);
  const [loginMode, setLoginMode] = useState("Mobile");
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [resendOTPBottomSheetVisible, setResendOTPBottomSheetVisible] =
    React.useState(false);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({});

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  const config = {
    issuer: "http://43.204.250.113:8080/realms/exam-factor",
    clientId: "ef-mobile-client",
    redirectUrl: "com.examfactor://home",
    scopes: ["openid", "profile"],
    dangerouslyAllowInsecureHttpRequests: true,
  };

  const loginSubmit = async (data) => {
    if (loginMode === "Mobile") {
      console.log({
        mobileNumber: data.mobileNumber,
        referralCode: data.referralCode ? data.referralCode : "",
      });
    } else {
      console.log({ username: data.username, password: data.password });
    }
    try {
      const result = await authorize(config);
      await AsyncStorage.setItem("accessToken", result.accessToken)
        .then(() => {
          console.log("Login token stored successfully.", result.accessToken);
          if (selectedGoals.length > 0 && selectedGoals[0].categoryId) {
            navigation.reset({
              index: 0,
              routes: [{ name: "AuthorizecStack" }],
            });
          } else {
            // navigation.reset({
            //   index: 0,
            //   routes: [{ name: "Category" }],
            // });
            getStudentSelectedGoal();
          }
        })
        .catch((error) => {
          console.log("Error storing login token: ", error);
        });
    } catch (error) {
      console.log("Authorization error:", error);
    } finally {
      console.log("Authorization process completed");
    }
  };

  const getStudentSelectedGoal = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      let selectedGoalsByStudent = await getStudentSelectedGoalByToken(accessToken);
      console.log("selectedGoalsByStudentddsd", selectedGoalsByStudent.data);
      if (selectedGoalsByStudent.data.selectedGoals.length > 0) {
        dispatch(
          showStudentSelectedGoalData(selectedGoalsByStudent.data.selectedGoals)
        );
        await AsyncStorage.setItem(
          "selectedGoals",
          JSON.stringify(selectedGoalsByStudent.data.selectedGoals)
        );
        navigation.navigate("AuthorizecStack");
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: "Category" }],
        });
      }
    } catch (error) {
      console.log("consolefromCategoryforselectedgoal", error);
    }
  };




  return (
    <View style={[Layout.container, { justifyContent: "flex-end" }]}>
      {/* <ScrollView contentContainerStyle={{ flexGrow: 2, justifyContent: 'space-between',flex:1 }}> */}
      <View style={[{ padding: "6%", paddingTop: "4%" }]}>
        <ScrollView>
          <Image
            style={{ width: 171, height: 133 }}
            source={Images.logo}
            resizeMode={"contain"}
          />
          <View style={{ width: "70%" }}>
            <Text
              style={[
                Fonts.fontSizeExtraLarge,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Welcome to Exam Factor!
            </Text>
          </View>
          {loginMode === "Mobile" ? (
            <View style={{ width: "70%" }}>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.shareText },
                ]}
              >
                Share your basic details for a personalised experience
              </Text>
            </View>
          ) : (
            <View style={{ marginTop: "3%" }}>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.textGray },
                ]}
              >
                Login with username & password
              </Text>
            </View>
          )}

          {loginMode === "Mobile" ? (
            <View style={{ marginTop: "4%" }}>
              <Controller
                control={control}
                rules={{
                  required: true,
                  pattern: /^[0-9]{10}$/, // Regular expression pattern for 10-digit numeric mobile number
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10 },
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
                      <Text style={styles.flag}>🇮🇳</Text>
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightRegular,
                          { color: Colors.white, marginTop: "5%" },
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
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      // keyboardType="phone-pad"
                      keyboardType="numeric"
                      placeholder="Mobile Number"
                      placeholderTextColor="#94939B"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      // value={value}
                    />
                  </View>
                )}
                name="mobileNumber"
              />
              {/* {errors.mobileNumber && <Text style={{ color: 'red', marginTop: '2%', marginLeft: '1%' }}>This is required.</Text>} */}
              {errors.mobileNumber &&
                errors.mobileNumber.type === "required" && (
                  <Text
                    style={{ color: "red", marginTop: "2%", marginLeft: "1%" }}
                  >
                    This is required.
                  </Text>
                )}
              {errors.mobileNumber &&
                errors.mobileNumber.type === "pattern" && (
                  <Text
                    style={{ color: "red", marginTop: "2%", marginLeft: "1%" }}
                  >
                    Invalid mobile number. Please enter a 10-digit numeric
                    mobile number.
                  </Text>
                )}
              {/* Referral Code */}
              <Controller
                control={control}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10, marginTop: "5%" },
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
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      placeholder="Enter referral code (optional)"
                      placeholderTextColor="#94939B"
                      onChangeText={onChange}
                      onBlur={onBlur}
                    />
                  </View>
                )}
                name="referralCode"
              />
            </View>
          ) : (
            <View style={{ marginTop: "4%" }}>
              {/* Username */}
              <Controller
                control={control}
                rules={{
                  required: true,
                  pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, // Regular expression pattern for username (alphanumeric characters and underscore only)
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10 },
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
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      placeholder="Username"
                      placeholderTextColor="#94939B"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      // value={value}
                    />
                  </View>
                )}
                name="username"
              />
              {/* {errors.username && <Text style={{ color: 'red', marginTop: '2%', marginLeft: '1%' }}>This is required.</Text>} */}
              {errors.username && errors.username.type === "required" && (
                <Text
                  style={{ color: "red", marginTop: "2%", marginLeft: "1%" }}
                >
                  This is required.
                </Text>
              )}
              {errors.username && errors.username.type === "pattern" && (
                <Text
                  style={{ color: "red", marginTop: "2%", marginLeft: "1%" }}
                >
                  Invalid username. Only alphanumeric characters and underscores
                  are allowed.
                </Text>
              )}

              {/* Password */}
              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10, marginTop: "5%" },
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
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      placeholder="Password"
                      placeholderTextColor="#94939B"
                      secureTextEntry={true}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      // value={value}
                    />
                  </View>
                )}
                name="password"
              />
              {errors.password && (
                <Text
                  style={{ color: "red", marginTop: "2%", marginLeft: "1%" }}
                >
                  This is required.
                </Text>
              )}
            </View>
          )}
          <View style={{ marginTop: "5%" }}>
            {loginMode === "UserName and Password" ? (
              <TouchableOpacity onPress={() => navigation.navigate("Forgot")}>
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
            ) : null}
          </View>

          <View style={{ marginTop: "1%" }}>
            <TouchableOpacity
              onPress={() =>
                setLoginMode(
                  loginMode === "Mobile" ? "UserName and Password" : "Mobile"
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
                {loginMode === "Mobile"
                  ? "Login with Username & Password"
                  : "Login with phone number"}
              </Text>
            </TouchableOpacity>
          </View>
          <View>
            <View>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "6%" },
                ]}
              >
                <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
                  <View
                    style={[
                      styles.checkbox,
                      isChecked && styles.checkboxChecked,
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
            </View>

            {/* <View style={{ marginTop: "10%" }}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, textAlign: "center" },
                ]}
              >
                By logging in, you agree to{" "}
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  {" "}
                  T&C
                </Text>{" "}
                and{" "}
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  {" "}
                  Privacy policy
                </Text>
              </Text>
            </View> */}
          </View>
          <View
            style={[Layout.row, { marginTop: "10%", justifyContent: "center" }]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white, textAlign: "center", marginRight: "2%" },
              ]}
            >
              By logging in, you agree to
            </Text>
            <TouchableOpacity style={{ marginLeft: "2%" }}>
              <Text
                style={[Fonts.fontSizeTiny, { color: Colors.buttonTextColor }]}
              >
                T&C
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                Fonts.fontSizeTiny,
                { color: Colors.white, marginRight: "2%" },
              ]}
            >
              and
            </Text>
            <TouchableOpacity>
              <Text
                style={[Fonts.fontSizeTiny, { color: Colors.buttonTextColor }]}
              >
                Privacy policy
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ justifyContent: "flex-end" }}>
            <TouchableOpacity
              style={[
                styles.smallBtn,
                Layout.justifyContentCenter,
                { height: 48, borderRadius: 12, marginTop: "4%" },
              ]}
              onPress={handleSubmit(loginSubmit)}
              // onPress={() => {
              //     handleSubmit(loginSubmit)
              //     if (loginMode === "Mobile") {
              //         setreferAndEarnBottomsheetVisible(true)
              //     }
              // }}
            >
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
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
                  style={{ marginLeft: "2%" }}
                />
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
      {/* </ScrollView> */}
      {/* <ReferandearnBottomsheet setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible} referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible} />
            <ResendOTPBotomSheet setResendOTPBottomSheetVisible={setResendOTPBottomSheetVisible} resendOTPBottomSheetVisible={resendOTPBottomSheetVisible} /> */}
    </View>
  );
};

export default Loginscreen;

const styles = StyleSheet.create({
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
  flag: {
    marginRight: 5,
    fontSize: 18,
  },

  checkboxContainer: {
    backgroundColor: "transparent",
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
    alignItems: "center",
    justifyContent: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  checkboxChecked: {
    backgroundColor: Colors.buttonBackgroundColor,
  },
});

// import { StyleSheet, Text, View, Image, Button } from 'react-native';
// import React, { useState } from 'react';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { useNavigation } from '@react-navigation/native';
// import { TextInput } from 'react-native-gesture-handler';
// import { authorize } from 'react-native-app-auth';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useForm, Controller } from "react-hook-form";

// const LoginScren = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const navigation = useNavigation();
//     const [isChecked, setIsChecked] = useState(false);
//     const [loginMode, setLoginMode] = useState('Mobile');
//     const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] = React.useState(false);
//     const [resendOTPBottomSheetVisible, setResendOTPBottomSheetVisible] = React.useState(false)
//     const { control, handleSubmit, reset, formState: { errors } } = useForm({});

//     const handleToggle = () => {
//         setIsChecked(!isChecked);
//     };

//     return (
//         <View style={[Layout.container, { justifyContent: 'flex-end' }]}>
//             {/* <ScrollView> */}
//                 <View style={[{ padding: '6%', paddingTop: '4%', }]}>
//                     <Image
//                         style={{ width: 171, height: 133, }}
//                         source={Images.logo}
//                         resizeMode={'contain'}
//                     />
//                     <View style={{ width: '70%', }}>
//                         <Text style={[Fonts.fontSizeExtraLarge, Fonts.fontWeightLarge, { color: Colors.white, }]}>Welcome to Exam Factor!</Text>
//                     </View>
//                     {loginMode === 'Mobile' ? (
//                         <View style={{ width: '70%', }}>
//                             <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.shareText }]}>Share your basic details for a personalised experience</Text>
//                         </View>
//                     ) : (<View style={{ marginTop: '3%' }}>
//                         <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Login with username & password</Text>
//                     </View>)}
//                     <View style={{ marginTop: '4%' }}>
//                         <Controller
//                             control={control}
//                             rules={{
//                                 required: true,
//                                 // pattern: /^[0-9]{10}$/, Regular expression pattern for 10 - digit numeric mobile number
//                             }}
//                             render={({ field: { onChange, onBlur, value } }) => (
//                                 <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10 }]}>
//                                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginRight: 10, }]}>
//                                         <Text style={styles.flag}>🇮🇳</Text>
//                                         <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightRegular, { color: Colors.white, marginTop: '5%' }]}>+91</Text>
//                                     </View>
//                                     <TextInput
//                                         style={[
//                                             Layout.fullWidth,
//                                             Layout.justifyContentCenter,
//                                             Fonts.textCenter,
//                                             Fonts.fontSizeExtraSmall,
//                                             {
//                                                 color: Colors.inputFieldTextColor,
//                                                 textAlign: 'left',
//                                                 paddingLeft: '0%',
//                                                 top: '.6%'
//                                             },
//                                         ]}
//                                         keyboardType="phone-pad"
//                                         placeholder="Mobile Number"
//                                         placeholderTextColor="#94939B"
//                                         onChangeText={onChange}
//                                         onBlur={onBlur}
//                                         value={value}
//                                     />
//                                 </View>
//                             )}
//                             name="mobileNumber"
//                         />
//                         {/* {errors.mobileNumber && <Text style={{ color: 'red', marginTop: '2%', marginLeft: '1%' }}>This is required.</Text>} */}
//                         {errors.mobileNumber && errors.mobileNumber.type === 'required' && (
//                             <Text style={{ color: 'red', marginTop: '2%', marginLeft: '1%' }}>This is required.</Text>
//                         )}
//                         {errors.mobileNumber && errors.mobileNumber.type === 'pattern' && (
//                             <Text style={{ color: 'red', marginTop: '2%', marginLeft: '1%' }}>Invalid mobile number. Please enter a 10-digit numeric mobile number.</Text>
//                         )}
//                         {/* Referral Code */}
//                         <Controller
//                             control={control}
//                             render={({ field: { onChange, onBlur, value } }) => (
//                                 <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 10, marginTop: '5%' }]}>
//                                     <TextInput
//                                         style={[
//                                             Layout.fullWidth,
//                                             Layout.justifyContentCenter,
//                                             Fonts.textCenter,
//                                             Fonts.fontSizeExtraSmall,
//                                             {
//                                                 color: Colors.inputFieldTextColor,
//                                                 textAlign: 'left',
//                                                 paddingLeft: '0%',
//                                                 top: '.6%'
//                                             },
//                                         ]}
//                                         placeholder="Enter referral code (optional)"
//                                         placeholderTextColor="#94939B"
//                                         onChangeText={onChange}
//                                         onBlur={onBlur}
//                                     />
//                                 </View>
//                             )}
//                             name="referralCode"
//                         />
//                     </View>

//                     <View style={{ marginTop: '6%' }}>
//                         <TouchableOpacity
//                             onPress={() =>
//                                 setLoginMode(
//                                     loginMode === 'Mobile' ? 'UserName and Password' : 'Mobile'
//                                 )
//                             }
//                         >
//                             <Text
//                                 style={[
//                                     Fonts.fontSizeExtraSmall,
//                                     Fonts.fontWeightRegular,
//                                     { color: Colors.buttonTextColor },
//                                 ]}
//                             >
//                                 {loginMode === 'Mobile'
//                                     ? 'Login with Username & Password'
//                                     : 'Login with phone number'}
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                     <View>
//                         <View style={[Layout.row, Layout.alignItemsCenter, { marginTop: '6%' }]}>
//                             <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
//                                 <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
//                                     {isChecked && (
//                                         <Ionicons name="checkmark-outline" size={18} color="black" />
//                                     )}
//                                 </View>
//                             </TouchableOpacity>
//                             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '4%' }]}>Get updates on WhatsApp</Text>
//                         </View>
//                         <View style={{ marginTop: '10%' }}>
//                             <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center' }]}>By logging in, you agree to <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> T&C</Text>  and <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}> Privacy policy</Text></Text>
//                         </View>
//                     </View>

//                     <View>
//                         <TouchableOpacity
//                             style={[
//                                 styles.smallBtn,
//                                 Layout.justifyContentCenter,
//                                 { height: 48, borderRadius: 12, marginTop: '4%' },
//                             ]}
//                         // onPress={handleSubmit(loginSubmit)}

//                         >
//                             <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
//                                 <Text
//                                     style={[
//                                         Layout.textAlignCenter,
//                                         Fonts.fontSizeExtraSmall,
//                                         Fonts.fontWeightLarge,
//                                         { color: Colors.homeScreenSmallBtnText },
//                                     ]}
//                                 >
//                                     LOGIN
//                                 </Text>
//                                 <AntDesign
//                                     name="arrowright"
//                                     size={20}
//                                     style={{ marginLeft: '2%' }}
//                                 />
//                             </View>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             {/* </ScrollView> */}
//         </View>
//     )
// }

// export default LoginScren

// const styles = StyleSheet.create({
//     inputField: {
//         height: 48,
//         borderWidth: 1,
//         borderColor: 'rgba(255, 255, 255, 0.3)',
//         borderRadius: 12,
//     },
//     flag: {
//         marginRight: 5,
//         fontSize: 18,
//     },

//     checkboxContainer: {
//         backgroundColor: 'transparent',
//         borderWidth: 0,
//         paddingHorizontal: 0,
//         paddingVertical: 0,
//         marginLeft: 0,
//     },
//     smallBtn: {
//         height: 32,
//         borderRadius: 9,
//         backgroundColor: Colors.buttonBackgroundColor,
//         paddingLeft: 20,
//         paddingRight: 20,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     checkbox: {
//         width: 22,
//         height: 22,
//         borderRadius: 6,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: Colors.white
//     },
//     checkboxChecked: {
//         backgroundColor: Colors.buttonBackgroundColor,
//     },
// })
