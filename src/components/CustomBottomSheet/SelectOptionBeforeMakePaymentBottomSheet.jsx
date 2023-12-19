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
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getReferralDetails } from "../../services/studentService";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";
import { ScrollView } from "react-native-gesture-handler";
import MakePaymentBottomSheet from "./MakePaymentBottomSheet";
import WebEngage from "react-native-webengage";

var webengage = new WebEngage();

const SelectOptionBeforeMakePaymentBottomSheet = (props) => {
  const navigation = useNavigation();
  const {
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible,
    selectOptionBeforeMakePaymentBottomSheetVisible,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);

  const buyTestPoints = [
    { id: 1, point: "CUET simulation: NTA-aligned closely." },
    { id: 2, point: "Progressive skill development with comprehensive tests." },
    {
      id: 3,
      point: "Detailed analysis, personalized improvement suggestions.",
    },
    { id: 4, point: "24/7 access for flexible study sessions." },
  ];

  const subscribePoints = [
    { id: 1, point: "100k+ Question bank." },
    { id: 2, point: "Identify weak and strong areas." },
    {
      id: 3,
      point: "Practice at your own pace.",
    },
    { id: 4, point: "Concept-level knowledge journey." },
  ];


  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const handleSlideDown = () => {
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(false);
  };

  const openMakePaymentBottomSheet = () => {
    setmakePaymentBottomSheetVisible(true);
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(false);
    webengage.track("select_plan_button_clicked", {
      select_plan_button_clicked: "clicked",
    });
  };

  const goToTestScreen = () => {
    navigation.navigate("AssessmentTab");
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={selectOptionBeforeMakePaymentBottomSheetVisible}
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

            <View style={[Layout.rowHCenter, { marginTop: "5%" }]}>
              <Image
                style={{ width: 28, height: 28, marginRight: "2%" }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                You have {getCoinFromRedux} coins to redeem
              </Text>
            </View>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                  left: 3,
                  top: 5,
                },
              ]}
            >
              SELECT YOUR PLAN
            </Text>
            <ScrollView
              contentContainerStyle={{ paddingBottom: "15%" }}
              showsVerticalScrollIndicator={false}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, left: 3, top: "5%" },
                ]}
              >
                Buy Tests
              </Text>
              <View
                style={[
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    height: "auto",
                    borderRadius: 16,
                    top: "6%",
                  },
                ]}
              >
                {buyTestPoints.map((ele, i) => (
                  <View key={i} style={[Layout.rowHCenter]}>
                    <Image
                      style={{ width: 12, height: 9, marginRight: "2%" }}
                      source={Images.homeScreen.optiontick}
                      resizeMode={"contain"}
                    />
                    <View style={{ width: "95%" }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, margin: 5 },
                        ]}
                      >
                        {ele.point}
                      </Text>
                    </View>
                  </View>
                ))}
                <TouchableOpacity onPress={() => goToTestScreen()}>
                  <PrimaryGradient
                    styleProp={[
                      styles.smallBtn,
                      Layout.justifyContentCenter,
                      { height: 48, borderRadius: 5, marginTop: "4%" },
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
                        Explore Tests
                      </Text>
                      <AntDesign
                        name="arrowright"
                        size={20}
                        style={{ marginLeft: "10%", top: -1 }}
                      />
                    </View>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, left: 3, top: "9%" },
                ]}
              >
                Subscribe to Practice Tools
              </Text>

              <View
                style={[
                  Layout.paddingForCard,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    height: "auto",
                    borderRadius: 16,
                    top: "10%",
                  },
                ]}
              >
                {subscribePoints.map((ele, i) => (
                  <View key={i} style={[Layout.rowHCenter]}>
                    <Image
                      style={{ width: 12, height: 9, marginRight: "2%" }}
                      source={Images.homeScreen.optiontick}
                      resizeMode={"contain"}
                    />
                    <View style={{ width: "95%" }}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, margin: 5 },
                        ]}
                      >
                        {ele.point}
                      </Text>
                    </View>
                  </View>
                ))}
                <TouchableOpacity onPress={openMakePaymentBottomSheet}>
                  <PrimaryGradient
                    styleProp={[
                      styles.smallBtn,
                      Layout.justifyContentCenter,
                      {
                        height: 48,
                        borderRadius: 5,
                        marginTop: "4%",
                        width: 185,
                      },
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
                        Select Your Plan
                      </Text>
                      <AntDesign
                        name="arrowright"
                        size={20}
                        style={{ marginLeft: "2%", top: -1 }}
                      />
                    </View>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
      <MakePaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={"PRACTICE"}
      />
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
    // minHeight: 750,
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
    borderBottomColor: Colors.textGray,
  },
  smallBtn: {
    width: 185,
    borderRadius: 9,
    paddingLeft: 15,
    paddingRight: 15,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SelectOptionBeforeMakePaymentBottomSheet;
