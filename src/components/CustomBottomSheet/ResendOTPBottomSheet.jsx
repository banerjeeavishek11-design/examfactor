import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Alert,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { TextInput } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { getOtpVerification } from "../../services/loginService";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ResendOTPBottomSheet = (props) => {
  const {
    setResendOTPBottomSheetVisible,
    resendOTPBottomSheetVisible,
    mobileNumber,
    count,
    disableButton,
    getStudentSelectedGoal,
    // handleOtpValue,
  } = props;
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();
  const pinRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
  const [otpValue, setOTPValue] = useState("");

  useEffect(() => {
    const focusNextInput = (index) => {
      if (
        index < pinRefs.length - 1 &&
        pinRefs[index + 1] &&
        pinRefs[index + 1].current
      ) {
        pinRefs[index + 1].current.focus();
      }
    };
    if (otpValue.length === 1) {
      focusNextInput(0);
    } else if (otpValue.length === 2) {
      focusNextInput(1);
    } else if (otpValue.length === 3) {
      focusNextInput(2);
    } else if (otpValue.length === 4) {
      focusNextInput(3);
    } else if (otpValue.length === 5) {
      focusNextInput(4);
    }
  }, [otpValue]);

  console.log(otpValue);

  const handleSlideDown = () => {
    setResendOTPBottomSheetVisible(false);
  };

  const handleVerify = async () => {
    let requiredBody = {
      userName: mobileNumber,
      otp: otpValue,
      mode: "PHONE",
    };
    try {
      let data = await getOtpVerification(requiredBody);
      console.log(data);
      await AsyncStorage.setItem("accessToken", data.data.access_token);
      await AsyncStorage.setItem("refreshToken", data.data.refresh_token);
      const acc = await AsyncStorage.getItem("accessToken")
      const ref = await AsyncStorage.getItem("refreshToken")
      getStudentSelectedGoal();
    } catch (error) {
      console.log("error from get OTP Verification " + error);
      if (error?.response?.status === 401 || error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "SaptarshiLogin" }],
        });
        AsyncStorage.removeItem("accessToken");
        setLoading(false);
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while OTP Verification");
        navigation.goBack();
      }
    }
    setOTPValue("");
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={resendOTPBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>

            <View style={[Layout.rowCenter, Layout.justifyContentAround]}>
              {pinRefs.map((ref, index) => (
                <View>
                  <View style={styles.textInputView} key={index}>
                    <TextInput
                      ref={ref}
                      keyboardType="phone-pad"
                      maxLength={1}
                      value={otpValue[index] || ""}
                      onChangeText={(text) => {
                        const newOTPValue = [...otpValue];
                        newOTPValue[index] = text;
                        setOTPValue(newOTPValue.join(""));
                      }}
                      style={[
                        Fonts.fontSizeExtraLarge,
                        { color: Colors.white },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>

            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginLeft: "5%", marginTop: "5%" },
              ]}
            >
              Please, enter 6-digit code we sent on {mobileNumber} as SMS
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { width: "98%", marginTop: "5%" },
              ]}
            >
              <TouchableOpacity
                disabled={disableButton}
                style={{ marginLeft: "4%" }}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.buttonBackgroundColor,
                      color: disableButton && "lightblue",
                    },
                  ]}
                >
                  Resend OTP
                </Text>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    in {count} seconds
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    { color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Edit number
                </Text>
              </TouchableOpacity>
            </View>

            {/* <View style={{ marginTop: '10%', marginBottom: '10%' }}>
                            <TouchableOpacity style={[styles.button]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>VERIFY</Text>
                            </TouchableOpacity>
                        </View> */}
            <View style={{ marginTop: "10%", marginBottom: "10%" }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  // otpValue.length === 4
                  //   ? null
                  //   : { backgroundColor: "lightblue" },
                  {
                    backgroundColor:
                      otpValue.length === 6
                        ? Colors.buttonBackgroundColor
                        : "lightblue",
                  },
                ]}
                onPress={() => handleVerify()}
                disabled={otpValue.length !== 6}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  VERIFY
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 370,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
  },
  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 15,
    alignItems: "center",
  },
  textInputView: {
    borderBottomWidth: 1,
    width: 50,
    borderColor: Colors.white,
  },
});

export default ResendOTPBottomSheet;
