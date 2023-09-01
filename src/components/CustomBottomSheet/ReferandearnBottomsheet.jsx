import React, { useState } from "react";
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
import PrimaryGradient from "../LinearGradient/PrimaryGradient";

const ReferandearnBottomsheet = (props) => {
  const { setreferAndEarnBottomsheetVisible, referAndEarnBottomsheetVisible } =
    props;
  const { Layout, Images, Fonts } = useTheme();

  const handleSlideDown = () => {
    setreferAndEarnBottomsheetVisible(false);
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
                  style={{ width: 14, height: 14, marginRight: "5%" }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Coins earned
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    300
                  </Text>
                </View>
              </View>
              <View style={styles.line} />
              <View style={[Layout.display, Layout.row, { marginTop: "10%" }]}>
                <Image
                  style={{ width: 14, height: 14, marginRight: "5%" }}
                  source={Images.homeScreen.referUnion}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    Referrals
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    3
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
                  VIN2424
                </Text>
                <TouchableOpacity>
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      COPY CODE
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ marginTop: "10%", marginBottom: "10%" }}>
              {/* <TouchableOpacity style={[styles.smallBtn, Layout.justifyContentCenter, { height: 48, borderRadius: 12, marginTop: '10%' }]}>
                            <Text style={[Layout.textAlignCenter, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>INVITE</Text>
                        </TouchableOpacity> */}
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
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  bottomSheetContent: {
    height: 450,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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
    borderRadius: 9,
    alignItems: "center",
  },
});

export default ReferandearnBottomsheet;
