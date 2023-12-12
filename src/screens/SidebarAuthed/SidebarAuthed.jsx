import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  PermissionsAndroid,
  Alert,
} from "react-native";
import { Linking } from "react-native";
import React, { useState, useEffect } from "react";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { DrawerActions } from "@react-navigation/native";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import LinearGradient from "react-native-linear-gradient";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import AntDesign from "react-native-vector-icons/AntDesign";
import DownloadIcon from "react-native-vector-icons/Feather";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ReferandearnBottomsheet,
  RateUsBotttomSheet,
  PrimaryGradient,
  CoinRedemptionBottomSheet,
  MakepaymentBottomSheet,
  TermsAndConditions,
} from "../../components";
import { getMyProfile } from "../../services/myProfileService";
import { useSelector } from "react-redux";
import { getProductsData } from "../../services/productService";
import { logout } from "react-native-app-auth";
import { notifyMessage } from "../../utils/error-toast-API";
import { config } from "../../utils/auth.config";
import WebEngage from "react-native-webengage";

var webengage = new WebEngage();

const SidebarUnAuthed = (props) => {
  const { Fonts, Layout, Images } = useTheme();
  const navigation = useNavigation();
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [
    coinRedemptionBottomSheetVisible,
    setCoinRedemptionBottomSheetVisible,
  ] = useState(false);
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
  const [profile, setprofile] = useState();
  const [planOptions, setPlansOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const [modalVisible, setModalVisible] = React.useState(false);

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  const courseDetais = [
    {
      id: 1,
      courseName: "Course 1",
      paymentDetails: "Payment 7,649.00 INR on Oct 5th, 2023",
      invoice:
        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
      id: 2,
      courseName: "Course 2",
      paymentDetails: "Payment 5643.00 INR on Oct 9th, 2023",
      invoice: "https://unec.edu.az/application/uploads/2014/12/pdf-sample.pdf",
    },
  ];

  useEffect(() => {
    getMyProfileDetails();
    loadPlans();
  }, []);

  const closeDrawer = () => {
    navigation.dispatch(DrawerActions.closeDrawer());
  };

  const goToProfileDetailsScreen = () => {
    navigation.navigate("ProfileDetails", { profile });
  };

  const getMyProfileDetails = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getMyProfile(accessToken)
      .then((res) => {
        setprofile(res.data);
        console.log("res.data", res.data);
      })
      .catch((error) => {
        console.log("errorfromprofile", error);
      });
  };

  const loadPlans = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await getProductsData(accessToken, {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature: "PRACTICE",
        state: "PUBLISHED",
        sort: "rowCreatedDate dsc",
      });
      setPlansOptions(
        res.data.content.map((val) => {
          return {
            months: val.studentTenure,
            price: val.totalPriceAfterDiscount,
            summary: val.faqs,
            coupons: val.coupons.sort(
              (a, b) => a.displayOrder - b.displayOrder
            ),
          };
        })
      );
      setLoading(false);
    } catch (error) {
      console.log("product list error", error);
      setLoading(false);
      if (error.response.status === 401 || error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching prices");
        setmakePaymentBottomSheetVisible(false);
      }
    }
  };

  const actualDownload = () => {
    const { dirs } = RNFetchBlob.fs;
    RNFetchBlob.config({
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mediaScannable: true,
        title: `test.pdf`,
        path: `${dirs.DownloadDir}/test.pdf`,
      },
    })
      .fetch("GET", "http://www.africau.edu/images/default/sample.pdf", {})
      .then((res) => {
        console.log("The file saved to ", res.path());
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const downloadInvoice = async () => {
    // console.log('invoice',invoice)
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        actualDownload();
      } else {
        Alert.alert(
          "Permission Denied!",
          "You need to give storage permission to download the file"
        );
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const openMakePaymentBottomSheet = () => {
    setmakePaymentBottomSheetVisible(true);
  };

  const openTermsAndCondition = () => {
    Linking.openURL("https://examfactor.com/terms-and-conditions/");
  };

  const openPrivacyPolicy = () => {
    Linking.openURL("https://examfactor.com/privacy-policy/");
  };

  const logOut = async () => {
    try {
      const idToken = await AsyncStorage.getItem("idToken");
      console.log("idTokenfromlogout", idToken);
      const result = await logout(config, {
        idToken: idToken,
        postLogoutRedirectUrl: "examfactor://home",
      });
      console.log("logout result", result);
      webengage.user.logout();
      await AsyncStorage.removeItem("accessToken");
      await AsyncStorage.removeItem("refreshToken");
      await AsyncStorage.removeItem("idToken");
      await AsyncStorage.removeItem("selectedGoals");
      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    } catch (err) {
      console.log("logout error", err);
      notifyMessage("Something went wrong while logging out");
    }
  };

  return (
    <View style={[Layout.container]}>
      <View>
        <ReferandearnBottomsheet
          setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
          referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
        />
        <RateUsBotttomSheet
          setRateUsBottomsheet={setRateUsBottomsheet}
          rateUsBottomSheet={rateUsBottomSheet}
          type={'PROFILE'}
        />
      </View>
      <View
        style={[
          Layout.row,
          Layout.justifyContentBetween,
          Layout.alignItemsCenter,
          Layout.paddingForFullScreen,
          { paddingBottom: "2%" },
        ]}
      >
        <TouchableOpacity onPress={closeDrawer}>
          <View
            style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
          >
            <Image
              style={{ width: 7, height: 11, top: -1 }}
              source={Images.header.backArrow}
              resizeMode={"contain"}
            />
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.streakTextColor, marginLeft: "8%" },
              ]}
            >
              Profile
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          paddingLeft: "4%",
          paddingRight: "4%",
          paddingTop: "4%",
          paddingBottom: "4%",
        }}
      >
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 75,
            },
          ]}
          onPress={goToProfileDetailsScreen}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            {profile?.fileUrl ? (
              <View
                style={{
                  height: 42,
                  width: 42,
                  borderRadius: 100,
                  // opacity:0.4,
                  backgroundColor: "C0C0C0",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Image
                  style={[{ width: 42, height: 42, borderRadius: 100 }]}
                  source={{ uri: profile?.fileUrl }}
                  resizeMode="cover"
                />
              </View>
            ) : (
              <View
                style={{
                  height: 42,
                  width: 42,
                  borderRadius: 100,
                  backgroundColor: "#3F3D3D",
                  // opacity:0.4,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {/* <AntDesign name="user" size={30} style={{ color: "white" }} /> */}
                <Image
                  style={{ width: 24, height: 22, top: -1 }}
                  source={Images.header.user}
                  resizeMode={"contain"}
                />
              </View>
            )}

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {profile?.fullName}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  {/* +91 9876543210 */}
                  {profile?.email}
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          SUBSCRIPTIONS
        </Text>
        <View
          style={[
            styles.planCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.star}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
            ]}
          >
            <View style={{ width: "50%" }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.earnAdisCountCOuponText},
                ]}
              >
                Get unlimited access to practice module
              </Text>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { width: "50%", marginTop: "3%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  starting{" "}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  {" "}
                  ₹{planOptions[0]?.price}
                </Text>
              </View>
            </View>
            <View style={{ width: "40%", marginTop: "3%" }}>
              <TouchableOpacity onPress={openMakePaymentBottomSheet}>
                <PrimaryGradient styleProp={[styles.button]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    BUY NOW
                  </Text>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          WALLET
        </Text>

        <View
          style={[
            styles.reedemCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor },
          ]}
        >
          <View
            style={[styles.backgroundContainerCoin, Layout.top0, Layout.right0]}
          >
            <ImageBackground
              source={Images.homeScreen.backgroundCoin}
              style={[styles.backgroundImage, Layout.fill]}
            ></ImageBackground>
          </View>
          <View style={{ width: "64%" }}>
            <View
              style={[Layout.display, Layout.row, Layout.justifyContentBetween]}
            >
              <Image
                style={{ width: 28, height: 28, marginRight: "5%" }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <View style={{ width: "95%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  You have {getCoinFromRedux} coins
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor, marginTop: "2%" },
                  ]}
                >
                  Redeem your coins to buy assessment tests!
                </Text>
              </View>
              <View style={{ width: "40%", marginTop: "3%" }}>
                <TouchableOpacity
                  onPress={() => setCoinRedemptionBottomSheetVisible(true)}
                >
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
          </View>
        </View>

        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          BILLING INFORMATION
        </Text>

        <View
          style={[
            styles.reedemCard,
            Layout.fullWidth,
            Layout.paddingForCard,
            { backgroundColor: Colors.CardBackgroundColor, height: "auto" },
          ]}
        >
          {courseDetais.map((ele) => (
            <View key={ele.id}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                    marginTop: "2%",
                  },
                ]}
              >
                {ele.courseName}
              </Text>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                    marginTop: "3%",
                  },
                ]}
              >
                {ele.paymentDetails}
              </Text>
              <View style={{ width: "60%", marginTop: "3%" }}>
                <View style={[Layout.rowHCenter]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonBackgroundColor },
                    ]}
                  >
                    Download Invoice
                  </Text>
                  <TouchableOpacity
                    style={{ marginLeft: "15%" }}
                    // onPress={() => downloadInvoice()}
                  >
                    <AntDesign name="download" color="#7AF4FC" size={22} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.horizontalLine} />
            </View>
          ))}
        </View>

        <Text
          style={[
            Fonts.fontWeightTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white, marginTop: "5%", opacity: Opacity.opacity },
          ]}
        >
          HELP & SUPPORT
        </Text>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() =>
            Linking.openURL(
              "https://exam-factors.surveysparrow.com/s/Survey-2---Bugs-and-Errors/tt-9r4VmeXTPTwiJvpnZL3JGh?"
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.bugsAnderror}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Bugs & Error
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() =>
            Linking.openURL(
              "https://exam-factors.surveysparrow.com/s/Survey-1---User-Testing/tt-vgsciFGwwnenj3fMdoLdNi?"
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.accessibility}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Usability & Accessibility
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() =>
            Linking.openURL(
              "https://conjointly.online/study/503975/wxhtdskdawgbty3aamet"
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.pricing}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Pricing
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() =>
            Linking.openURL(
              "https://conjointly.online/study/503975/wxhtdskdawgbty3aamet"
            )
          }
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.nps}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Net Promoter Score (NPS)
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() => setRateUsBottomsheet(true)}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.ratingUs}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Rate us
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Help us with your feedback
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() => navigation.navigate("SuppportScreen")}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.supportUs}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Support
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  FAQs and contact us
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            Layout.fullWidth,
            Layout.paddingForCard,
            {
              backgroundColor: Colors.CardBackgroundColor,
              borderRadius: 14,
              height: 72,
              marginTop: "3%",
            },
          ]}
          onPress={() => navigation.navigate("AppGuideScreen")}
        >
          <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
            <Image
              style={{ width: 38, height: 38 }}
              source={Images.profile.appGuide}
              resizeMode={"contain"}
            />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                { flex: 1 },
              ]}
            >
              <View style={{ marginLeft: "6%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  App guide
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Your guide through the app
                </Text>
              </View>
              <AntDesign
                name="right"
                size={20}
                style={{ marginLeft: "2%", color: "white" }}
              />
            </View>
          </View>
        </TouchableOpacity>

        <View style={{ marginTop: "3%" }}>
          <TouchableOpacity
            onPress={() => setreferAndEarnBottomsheetVisible(true)}
          >
            <LinearGradient
              start={{ x: 0.0, y: 0.0 }}
              end={{ x: 1.0, y: 0.0 }}
              colors={["#F0C654", "#F3D678", "#D6BDA6"]}
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  borderRadius: 16,
                  height: 67,
                  paddingTop: "2%",
                },
              ]}
            >
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                ]}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  Refer & Earn 100 coins
                </Text>
                <Image
                  style={{ width: 23, height: 12 }}
                  source={Images.homeScreen.referRightArrow}
                  resizeMode={"contain"}
                />
              </View>
              <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>
                Invite your friends today!
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={{ marginTop: "5%" }} onPress={logOut}>
          <Text
            style={[
              Fonts.fontSizeLarge,
              Fonts.fontWeightRegular,
              { color: Colors.buttonTextColor, textAlign: "center" },
            ]}
          >
            LOGOUT
          </Text>
        </TouchableOpacity>
        <View
          style={[
            Layout.rowHCenter,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
          ]}
        >
          <TouchableOpacity
            // onPress={() => setModalVisible(true)}
            onPress={openTermsAndCondition}
            style={[Layout.rowCenter, Layout.justifyContentCenter]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                Layout.textAlignCenter,
                {
                  color: Colors.buttonTextColor,
                  marginTop: "5%",
                  marginRight: "4%",
                },
              ]}
            >
              Terms of use
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={openPrivacyPolicy}
            style={[Layout.rowCenter, Layout.justifyContentCenter]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                Layout.textAlignCenter,
                {
                  color: Colors.buttonTextColor,
                  marginTop: "5%",
                  marginLeft: "4%",
                },
              ]}
            >
              Privacy policy
            </Text>
          </TouchableOpacity>
        </View>
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.textGray, marginTop: "2%" },
          ]}
        >
          APP VERSION 1.0.3{" "}
        </Text>
        <CoinRedemptionBottomSheet
          setCoinRedemptionBottomSheetVisible={
            setCoinRedemptionBottomSheetVisible
          }
          coinRedemptionBottomSheetVisible={coinRedemptionBottomSheetVisible}
        />
        <MakepaymentBottomSheet
          setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
          makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
          keyFeature={"PRACTICE"}
        />
        <TermsAndConditions
          setModalVisible={setModalVisible}
          modalVisible={modalVisible}
        />
      </DrawerContentScrollView>
    </View>
  );
};
export default SidebarUnAuthed;

const styles = StyleSheet.create({
  loginBtn: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 8,
    alignItems: "center",
    borderColor: "#31569A",
    height: 42,
  },
  loginButtonText: {
    color: "#31569A",
    lineHeight: 24,
  },
  planCard: {
    height: 110,
    borderRadius: 14,
    marginTop: "3%",
    elevation: 5,
  },
  backgroundContainerStar: {
    position: "absolute",
    width: 95,
    height: 93,
  },
  backgroundImage: {
    resizeMode: "cover",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
  reedemCard: {
    height: 85,
    borderRadius: 14,
    marginTop: "3%",
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: "absolute",
    width: 80,
    height: 77,
  },
  horizontalLine: {
    borderBottomColor: "#FFFFFF",
    opacity: Opacity.opacity,
    borderBottomWidth: 1,
    marginVertical: 10,
  },
});
