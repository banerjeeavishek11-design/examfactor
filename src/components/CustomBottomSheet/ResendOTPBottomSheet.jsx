import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { TextInput } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";

const ResendOTPBottomSheet = (props) => {
  const { setResendOTPBottomSheetVisible, resendOTPBottomSheetVisible } = props;
  const navigation = useNavigation();
  const { Layout, Images, Fonts } = useTheme();
  const pinRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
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
    }
  }, [otpValue]);

  console.log(otpValue);

  const handleSlideDown = () => {
    setResendOTPBottomSheetVisible(false);
  };

  const handleVerify = () => {
    // setTimeout(() => {
    //     navigation.navigate('Category');
    // }, 1000)
    navigation.navigate("Category");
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
              Please, enter 4-digit code we sent on 987654351 as SMS
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { width: "98%", marginTop: "5%" },
              ]}
            >
              <TouchableOpacity style={{ marginLeft: "4%" }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    { color: Colors.buttonBackgroundColor },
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
                    in 30 seconds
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
                  otpValue.length === 4
                    ? null
                    : { backgroundColor: "lightblue" },
                ]}
                onPress={handleVerify}
                disabled={otpValue.length !== 4}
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
