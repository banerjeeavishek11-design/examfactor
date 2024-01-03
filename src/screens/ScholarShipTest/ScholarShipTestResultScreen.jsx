import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ImageBackground,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../../hooks";
import { useDispatch, useSelector } from "react-redux";
import { Colors, Opacity } from "../../theme/Variables";
import { ScrollView } from "react-native-gesture-handler";
import { Divider } from "react-native-paper";
import {
  SelectOptionBeforeMakePaymentBottomSheet,
  PrimaryGradient,
} from "../../components";
import { getScholarShipTestResult } from "../../services/studentService";
import AsyncStorage from '@react-native-async-storage/async-storage';

const ScholarShipTestResultScreen = () => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [
    selectOptionBeforeMakePaymentBottomSheetVisible,
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible,
  ] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [resultContentShow, setResultContentShow] = useState(false);
  const [scholarShipResult,setScholarShipResult] = useState()
  const [discountPercentage, setDiscountPercentage] = useState(null);

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  const getSubmittedData = useSelector(
    (state) => state.assessmentSubmitData.getAssessmentSubmitData
  );


  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    const timeout = setTimeout(() => {
      setResultContentShow(true);
      clearInterval(interval);
    }, 5000);
   

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (seconds === 5) {
      console.log("Api call");
      getScholarShipTestResultDetailsByStudentId();
    }
  }, [seconds]);

  const getScholarShipTestResultDetailsByStudentId = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const studentId = await AsyncStorage.getItem("studentId");
    let queryParams = {
      studentId: studentId,
      assessmentId: getSubmittedData?.assessmentId,
      result: "assigncoupon"
    };
    getScholarShipTestResult(accessToken, queryParams)
      .then((res) => {
        console.log("res from scholarship result", res.data);
        setScholarShipResult(res.data)
      })
      .catch((error) => {
        console.log("error from scholarship result", error);
      });
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const openCoinRedeptionModal = () => {
    setselectOptionBeforeMakePaymentBottomSheetVisibleVisible(true);
  };


  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
              ]}
            >
              <TouchableOpacity onPress={() => navigation.navigate('HomeTab')}>
                <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { display: "flex" },
                  ]}
                >
                  <Image
                    style={{
                      width: 7,
                      height: 11,
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: "3%" },
                    ]}
                  >
                    Scholarship Result
                  </Text>
                </View>
              </TouchableOpacity>
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  Layout.display,
                ]}
              >
                <TouchableOpacity onPress={goToCoinScreen}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{getCoinFromRedux}</Text>
                  </View>
                  <Image
                    style={styles.icon}
                    source={Images.header.coin}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <ScrollView
            contentContainerStyle={styles.scrollViewContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={[Layout.paddingForFullScreen, { paddingTop: 0 }]}>
              {/* TimerScreen Section */}
              {!resultContentShow && (
                <View
                  style={[
                    Layout.paddingForCard,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      borderRadius: 8,
                      height: 210,
                    },
                  ]}
                >
                  <View
                    style={[
                      Layout.paddingForCard,
                      {
                        backgroundColor: "#09070E",
                        borderRadius: 8,
                        height: 180,
                        width: "100%",
                        paddingTop: 0,
                      },
                    ]}
                  >
                    <View style={[Layout.rowHCenter, { width: "100%" }]}>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[
                            Fonts.fontSizeLarge,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              width: "80%",
                              marginTop: "4%",
                            },
                          ]}
                        >
                          We are evaluating your test
                        </Text>
                      </View>
                      <View>
                        <Image
                          style={{ height: 85, width: 62 }}
                          source={Images.scholarShipTest.trophy}
                          resizeMode="contain"
                        />
                      </View>
                    </View>
                    <View
                      style={[
                        Layout.rowHCenter,
                        { width: "90%", marginLeft: "2%" },
                      ]}
                    >
                      <View style={{ marginLeft: "0%" }}>
                        <View
                          style={[
                            Layout.paddingForCard,
                            {
                              width: 70,
                              height: 55,
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 10,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeExtraLarge,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.buttonBorderColor,
                                textAlign: "center",
                              },
                            ]}
                          >
                            00
                          </Text>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              textAlign: "center",
                              top: 4,
                            },
                          ]}
                        >
                          Hours
                        </Text>
                      </View>

                      <View style={{ marginLeft: "2%" }}>
                        <View
                          style={[
                            Layout.paddingForCard,
                            {
                              width: 70,
                              height: 55,
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 10,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeExtraLarge,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.buttonBorderColor,
                                textAlign: "center",
                              },
                            ]}
                          >
                            00
                          </Text>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              textAlign: "center",
                              top: 4,
                            },
                          ]}
                        >
                          Mins
                        </Text>
                      </View>
                      <View style={{ marginLeft: "2%" }}>
                        <View
                          style={[
                            Layout.paddingForCard,
                            {
                              width: 70,
                              height: 55,
                              backgroundColor: Colors.CardBackgroundColor,
                              borderRadius: 10,
                              alignItems: "center",
                              justifyContent: "center",
                            },
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeExtraLarge,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.buttonBorderColor,
                                textAlign: "center",
                              },
                            ]}
                          >
                            {seconds}
                          </Text>
                        </View>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.white,
                              textAlign: "center",
                              top: 4,
                            },
                          ]}
                        >
                          Secs
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              )}
              {/* Result Section */}
              {resultContentShow && (
                <View>
                  <View
                    style={[
                      Layout.paddingForCard,
                      {
                        backgroundColor: Colors.CardBackgroundColor,
                        borderRadius: 8,
                        height: 180,
                      },
                    ]}
                  >
                    <View
                      style={[
                        Layout.paddingForCard,
                        {
                          backgroundColor: "#09070E",
                          borderRadius: 8,
                          height: 150,
                        },
                      ]}
                    >
                      <View style={[Layout.rowHCenter, { width: "100%" }]}>
                        <View style={{ flex: 1 }}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              { color: Colors.buttonBorderColor },
                            ]}
                          >
                            Congratulations!
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeRegular,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                width: "60%",
                                marginTop: "4%",
                              },
                            ]}
                          >
                            You have won {scholarShipResult?.coupon?.discountValue?.discountValue}% Scholarship
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: "#808080",
                                width: "90%",
                                marginTop: "4%",
                              },
                            ]}
                          >
                            Use this to get started with Online Classroom
                            Program
                          </Text>
                        </View>
                        <View>
                          <Image
                            style={{ height: 85, width: 62 }}
                            source={Images.scholarShipTest.trophy}
                            resizeMode="contain"
                          />
                        </View>
                      </View>
                    </View>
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
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Answered
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {/* {getSubmittedData?.answeredCount || "-"} */}
                        {scholarShipResult?.answeredCount || '-'}
                      </Text>
                    </View>
                    <Divider style={{ marginTop: "2%" }} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                        { marginTop: "2%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Correct
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {scholarShipResult?.correctCount || '-'}
                      </Text>
                    </View>
                    <Divider style={{ marginTop: "2%" }} />
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                        { marginTop: "2%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        Incorrect
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {scholarShipResult?.incorrectCount || '-'}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.backgroundContainerBatch}>
                    <ImageBackground
                      source={Images.scholarShipTest.scholarsshipVector}
                      style={[styles.backgroundImage, Layout.fill]}
                    >
                      <View
                        style={[
                          Layout.rowHCenter,
                          { width: "90%", alignSelf: "center" },
                        ]}
                      >
                        <View style={{ flex: 2 }}>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                marginLeft: "7%",
                                marginTop: "5%",
                                opacity: Opacity.opacity,
                              },
                            ]}
                          >
                            Coupon Code
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightRegular,
                              {
                                color: Colors.white,
                                marginLeft: "7%",
                                marginTop: "4%",
                              },
                            ]}
                          >
                            {scholarShipResult?.coupon?.code || '-'}
                          </Text>
                        </View>
                        <View style={{ marginTop: "7%" }}>
                          <TouchableOpacity onPress={openCoinRedeptionModal}>
                            <PrimaryGradient styleProp={[styles.button]}>
                              <Text
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightLarge,
                                  { color: Colors.homeScreenSmallBtnText },
                                ]}
                              >
                                REDEEM
                              </Text>
                            </PrimaryGradient>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </ImageBackground>
                  </View>
                  <View
                    style={[
                      styles.reedemCard,
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      { backgroundColor: Colors.CardBackgroundColor },
                    ]}
                  >
                    <View
                      style={[
                        styles.backgroundContainerCoin,
                        Layout.top0,
                        Layout.right0,
                      ]}
                    >
                      <ImageBackground
                        source={Images.homeScreen.backgroundCoin}
                        style={[styles.backgroundImage, Layout.fill]}
                      ></ImageBackground>
                    </View>
                    <View style={{ width: "67%" }}>
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                        ]}
                      >
                        <Image
                          style={{
                            width: 32,
                            height: 32,
                            marginRight: "3%",
                            left: -2,
                          }}
                          source={Images.header.coin}
                          resizeMode={"contain"}
                        />
                        <View style={[Layout.rowHCenter, { width: "100%" }]}>
                          <View style={{ width: "80%" }}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { color: Colors.white },
                              ]}
                            >
                              Win more Scholarship
                            </Text>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                { color: Colors.streakTextColor },
                              ]}
                            >
                              You can attempt once again to get more Scholarship
                            </Text>
                          </View>
                          <View style={{ width: "30%" }}>
                            <TouchableOpacity onPress={openCoinRedeptionModal}>
                              <PrimaryGradient
                                styleProp={[styles.attemptedButton]}
                              >
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { color: Colors.homeScreenSmallBtnText },
                                  ]}
                                >
                                  Attempt Now
                                </Text>
                              </PrimaryGradient>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      )}
      <SelectOptionBeforeMakePaymentBottomSheet
        setselectOptionBeforeMakePaymentBottomSheetVisibleVisible={
          setselectOptionBeforeMakePaymentBottomSheetVisibleVisible
        }
        selectOptionBeforeMakePaymentBottomSheetVisible={
          selectOptionBeforeMakePaymentBottomSheetVisible
        }
        keyFeature={"PRACTICE"}
      />
    </View>
  );
};

export default ScholarShipTestResultScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
    width: "100%",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: 38,
    height: 38,
    marginTop: "-10%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "5%",
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: "30%",
  },
  backgroundContainerBatch: {
    height: 92,
    marginTop: "5%",
  },
  backgroundImage: {
    resizeMode: "cover",
  },
  button: {
    padding: 8,
    paddingRight: 14,
    paddingLeft: 14,
    paddingTop: 10,
    borderRadius: 9,
    display: "flex",
    alignItems: "center",
    width: 101,
  },
  attemptedButton: {
    padding: 8,
    paddingRight: 14,
    paddingLeft: 14,
    paddingTop: 10,
    borderRadius: 9,
    display: "flex",
    alignItems: "center",
    width: 125,
  },
  reedemCard: {
    height: "auto",
    borderRadius: 14,
    marginTop: "8%",
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: "absolute",
    width: 80,
    height: 85,
  },
});
