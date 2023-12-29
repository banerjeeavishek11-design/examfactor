import React, { useEffect, useState } from "react";
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Clipboard,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getReferralDetails } from "../../services/studentService";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";

const ReferandearnBottomsheet = (props) => {
  const { setreferAndEarnBottomsheetVisible, referAndEarnBottomsheetVisible } =
    props;
  const { Layout, Images, Fonts } = useTheme();
  const [isCodeCopied, setIsCodeCopied] = useState(false);
  const [referralDetails, setReferralDetails] = useState();

  useEffect(() => {
    getReferralDetailsData();
  }, [referAndEarnBottomsheetVisible]);

  const handleSlideDown = () => {
    setIsCodeCopied(false);
    setreferAndEarnBottomsheetVisible(false);
  };

  const handleCopyCode = (code) => {
    Clipboard.setString(code);
    setIsCodeCopied(true);
  };

  const getReferralDetailsData = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getReferralDetails(accessToken)
      .then((res) => {
        setReferralDetails(res.data);
        console.log("resFromReferral", res.data);
      })
      .catch((error) => {
        console.log("errorFromFetchCoinDetails", error);
        if (error.code === "invalid_grant") {
          console.log("errorFromFetchCoinDetails", error);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching coupon details");
        }
      });
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={referAndEarnBottomsheetVisible}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <View style={styles.modalContainer}>
          {/* Content of the bottom sheet */}
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            {/* Add your bottom sheet content here */}
            {/* For example: */}
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Get more out of your friends
              </Text>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                },
              ]}
            >
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{ width: 28, height: 28, marginRight: "4%" }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "82%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    Coins earned
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    {referralDetails?.coinEarned || '-'}
                  </Text>
                </View>
              </View>
              <View style={styles.line} />
              <View style={[Layout.display, Layout.row, { marginTop: "10%" }]}>
                <Image
                  style={{ width: 24, height: 24, marginRight: "5%" }}
                  source={Images.homeScreen.referUnion}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "82%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    Referrals
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    {referralDetails?.referrals || "-"}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.coinScreenCardColor,
                  marginTop: "5%",
                  borderRadius: 14,
                },
              ]}
            >
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  {},
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  {referralDetails?.referralCode}
                </Text>
                <TouchableOpacity
                  onPress={() => handleCopyCode(referralDetails?.referralCode)}
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      {isCodeCopied ? "COPIED" : "COPY CODE"}
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
              {/* {isCodeCopied && (
                // <Text
                //   style={{ color: Colors.buttonBackgroundColor, marginTop: 10 }}
                // >
                //   Code copied!
                // </Text>
                // notifyWarningMessage("Coupon Copied!!!")}
                <Toast config={toastConfig} />
              )} */}
            </View>
            {/* <View style={{ flex: 1, justifyContent: "flex-end" }}>
              <TouchableOpacity>
                <PrimaryGradient styleProp={[styles.button]}>
                  <Text
                    style={[
                      Fonts.fontSizeLarge,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    INVITE
                  </Text>
                </PrimaryGradient>
              </TouchableOpacity>
            </View> */}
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
    minHeight: 350,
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
    top: "65%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.textGray,
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
});

export default ReferandearnBottomsheet;
