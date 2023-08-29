import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import {
  Header,
  SubjectDetailsCarousel,
  TestimonialsCarousel,
  Blogscarousel,
  Concentrix,
  Progressbar,
  NewStory,
  ReferandearnBottomsheet,
  ChangeYourCategoryBottomSheet,
  PrimaryGradient,
} from "../../components";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import AntDesign from "react-native-vector-icons/AntDesign";
import { offersDetails } from "./OffersCardDetails";
import { useNavigation } from "@react-navigation/native";
import { getCouponDetails } from "../../services/couponService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";

const Home = () => {
  const progressPercentage = 90;
  const scorePercentage = 20;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [selectedImage, setSelectedImage] = useState(null);
  const [rating, setRating] = useState(5);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [couponsDetails, setCouponsDetails] = useState([]);

  const content = [
    {
      id: 1,
      image:
        "https://www.sydney.edu.au/content/dam/corporate/images/faculty-of-science/schools/school-of-chemistry/molecules.jpg",
      type: "image",
    },
    {
      id: 2,
      image:
        "https://t4.ftcdn.net/jpg/05/52/90/05/360_F_552900530_D4WF1c3zGsvIGfLgKaRBrEmbvPlk6O6E.jpg",
      type: "image",
    },
    {
      id: 3,
      image:
        "https://www.shutterstock.com/image-illustration/atom-structure-research-artificial-intelligence-260nw-1875654826.jpg",
      type: "image",
    },
    {
      id: 4,
      image:
        "https://t3.ftcdn.net/jpg/05/64/64/56/360_F_564645692_M04oH6vrCvKclPpl2kSLWbyotulQhewr.jpg",
      type: "image",
    },
    {
      id: 5,
      image:
        "https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg",
      type: "image",
    },
    {
      id: 6,
      image:
        "https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg",
      type: "image",
    },
    {
      id: 7,
      image:
        "https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg",
      type: "image",
    },
    {
      id: 8,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701",
      type: "image",
    },
    {
      id: 9,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701",
      type: "image",
    },
    {
      id: 10,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701",
      type: "image",
    },
  ];
  const allDays = [
    { id: 1, day: "M" },
    { id: 2, day: "T" },
    { id: 3, day: "W" },
    { id: 4, day: "T" },
    { id: 5, day: "F" },
    { id: 6, day: "S" },
    { id: 7, day: "S" },
  ];
  // const goToStoryScreen = (image) => {
  //     setSelectedImage(image);
  //     navigation.navigate('Story', { selectedImage: image });
  // }
  useEffect(() => {
    getCouponDetailsByToken();
  }, []);

  // let obj = {
  //     active: true,
  //     state: "PUBLISHED"
  //   }

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };
  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  const goToCouponsDetailsScreen = (couponCode) => {
    navigation.navigate("CouponsDetails", { couponCode });
  };
  const goToSubjectInsightsScreen = () => {
    navigation.navigate("SubjectInsights");
  };

  const getCouponDetailsByToken = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      let couponDetails = await getCouponDetails(accessToken);
      setCouponsDetails(couponDetails.data.content);
    } catch (error) {
      console.log("consolefromHomeForCoupons", error);
    }
  };

  return (
    <View style={[Layout.container]}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={{ backgroundColor: "#0D0D1B" }}>
        <Header
          goToCoinScreen={goToCoinScreen}
          openCategoryBottomSheet={openCategoryBottomSheet}
        />
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen, { paddingBottom: "5%" }]}>
          <View>
            <NewStory />
          </View>
          <View
            style={[
              styles.memberTookTestCard,
              Layout.fullWidth,
              Layout.autoHeight,
              Layout.paddingForCard,
            ]}
          >
            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
              <Image
                style={{ width: 30, height: 16 }}
                source={Images.homeScreen.group}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightTiny,
                  { color: Colors.memberTookTestTextColor, paddingLeft: "2%" },
                ]}
              >
                150k questions attempted in 30 days
              </Text>
            </View>
          </View>

          <View style={{ marginTop: "5%" }}>
            <SubjectDetailsCarousel />
          </View>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "8%" },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              SUBJECT LEVEL PREPAREDNESS
            </Text>
            <TouchableOpacity onPress={goToSubjectInsightsScreen}>
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor, marginRight: 5 },
                  ]}
                >
                  SEE DETAILS
                </Text>
                <Image
                  style={{ width: 7, height: 11 }}
                  source={Images.assessment.seeAllArrow}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
          {/* <View style={[styles.subjectAchiveScoreView, Layout.fullWidth, { height: 300 }]}>
                        <Text style={[Fonts.fontSizeLarge, Fonts.fontSizeExtraSmall, { color: Colors.white, marginTop: '5%' }]}>Physics</Text>
                        <View style={{ marginTop: '2%' }}>
                            <Concentrix score={scoreCredit} />
                        </View>
                        <Progressbar percentage={progressPercentage} newData="New Data Text" />
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>CHECK YOUR SCORE</Text>
                    </View> */}
          <View
            style={[
              styles.subjectAchiveScoreView,
              Layout.fullWidth,
              { height: 300 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeLarge,
                Fonts.fontSizeExtraSmall,
                { color: Colors.white, marginTop: "5%" },
              ]}
            >
              Physics
            </Text>
            <View style={{ marginTop: "3%" }}>
              <Concentrix scorePercentage={scorePercentage} />
            </View>
            <Progressbar percentage={progressPercentage} />
            {scorePercentage > 0 ? (
              <TouchableOpacity style={{ top: "-12%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  IMPROVE YOUR SCORE
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={{ top: "-12%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor },
                  ]}
                >
                  CHECK YOUR SCORE
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <View
            style={[
              styles.progresJourneyView,
              Layout.justifyContentCenter,
              Layout.fullWidth,
              Layout.paddingForCard,
            ]}
          >
            <View style={styles.calloutArrow2} />
            <View style={styles.calloutArrow} />
            <View style={[Layout.row]}>
              <Image
                style={{ width: 40, height: 40 }}
                source={Images.homeScreen.smile}
                resizeMode={"contain"}
              />
              <View style={{ width: "80%", marginLeft: "4%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  It seems you have made progress. Now, let's embark on a
                  personalized journey to delve deeper
                </Text>
              </View>
            </View>
          </View>

          <View
            style={[
              styles.scholarshipTestcard,
              Layout.fullWidth,
              Layout.autoHeight,
              Layout.paddingForCard,
            ]}
          >
            <View style={styles.backgroundContainerBatch}>
              <ImageBackground
                source={Images.homeScreen.batch}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={styles.getRewardView}>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white },
                ]}
              >
                GET REWARDS
              </Text>
            </View>
            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
              <View style={[{ width: "72%" }]}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, marginTop: "3%" },
                  ]}
                >
                  Scholarship Test
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: "rgba(255, 255, 255, 0.7)", marginTop: "2%" },
                  ]}
                >
                  Take this 10 minute quiz and
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.earnAdisCountCOuponText, marginTop: "1%" },
                  ]}
                >
                  earn a discount coupon
                </Text>
              </View>
              <View style={[{ width: "25%" }]}>
                <TouchableOpacity
                  // style={[styles.button]}
                  onPress={() => navigation.navigate("ApiScreen")}
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      START
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={{ marginTop: "8%" }}>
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
                  <FontAwesome5 name="arrow-right" color={"black"} size={20} />
                </View>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>
                  Invite your friends today!
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View
            style={[
              styles.daystreakView,
              Layout.fullWidth,
              Layout.autoHeight,
              Layout.paddingForCard,
            ]}
          >
            <View style={styles.backgroundContainer}>
              <ImageBackground
                source={Images.homeScreen.backgroundStreak}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={[Layout.row, Layout.alignItemsCenter]}>
              <View>
                <Image
                  style={{ width: 32, height: 40 }}
                  source={Images.homeScreen.streak}
                  resizeMode={"contain"}
                />
              </View>
              <View style={{ marginLeft: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  5 day streak
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.streakTextColor },
                  ]}
                >
                  Longest streak: 12 days
                </Text>
              </View>
            </View>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                { marginTop: "5%" },
              ]}
            >
              {allDays.map((day, index) => (
                <View key={index}>
                  {day.day != "S" ? (
                    <View style={[Layout.alignItemsCenter]}>
                      <View
                        style={[
                          styles.circleIcon1,
                          Layout.justifyContentCenter,
                          Layout.alignItemsCenter,
                        ]}
                      >
                        <AntDesign name="check" color="black" size={18} />
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.dayStreakTextColor, top: 5 },
                        ]}
                      >
                        {day.day}
                      </Text>
                    </View>
                  ) : (
                    <View style={[Layout.alignItemsCenter]}>
                      <View
                        style={[
                          styles.circleIcon2,
                          Layout.justifyContentCenter,
                          Layout.alignItemsCenter,
                        ]}
                      ></View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, top: 5 },
                        ]}
                      >
                        {day.day}
                      </Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginTop: "5%" },
              ]}
            >
              Daily Goal: Practice for 10 mins or attempt 5 questions
            </Text>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { marginTop: "5%" }]}
            >
              <Image
                style={{ width: 20, height: 20, marginRight: "5%" }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Earn 50 coins on 7 day streak
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.planCard,
              Layout.fullWidth,
              Layout.paddingForCard,
              { backgroundColor: Colors.CardBackgroundColor },
            ]}
          >
            <View
              style={[
                styles.backgroundContainerStar,
                Layout.top0,
                Layout.right0,
              ]}
            >
              <ImageBackground
                source={Images.homeScreen.star}
                style={[styles.backgroundImage, Layout.fill]}
              ></ImageBackground>
            </View>
            <View style={{ width: "100%" }}>
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                ]}
              >
                <View style={{ width: "55%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.earnAdisCountCOuponText },
                    ]}
                  >
                    Get unlimited access to practice module
                  </Text>
                  <View
                    style={[
                      Layout.row,
                      Layout.alignItemsCenter,
                      { width: "30%", marginTop: "3%" },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, opacity: Opacity.opacity },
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
                      ₹2,199
                    </Text>
                  </View>
                </View>
                <View style={{ width: "40%", marginTop: "5%" }}>
                  <TouchableOpacity>
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        SELECT PLAN
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: "10%",
                opacity: Opacity.opacity,
              },
            ]}
          >
            OFFERS
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {couponsDetails.map((item, i) => (
              <View style={styles.offersCard} key={i}>
                <TouchableOpacity
                  onPress={() => goToCouponsDetailsScreen(item.code)}
                >
                  <View style={[styles.offersSmallCard, Layout.autoWidth]}>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightLarge,
                        Layout.textAlignCenter,
                        { color: Colors.offersSmallCardTextColor },
                      ]}
                    >
                      {item.couponType}
                    </Text>
                  </View>
                  <LinearGradient
                    start={{ x: 0.0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    colors={["#FF575F", "#D63BB3", "#954BCF"]}
                    style={{ borderRadius: 16 }}
                  >
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        { padding: "4%", marginTop: "3%" },
                      ]}
                    >
                      <Image
                        source={require("../../theme/assets/images/percentage.png")}
                        style={{ width: 20, height: 20, marginLeft: "2%" }}
                      />
                      <View style={{ width: "85%" }}>
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
                            ]}
                          >
                            {item.code}
                          </Text>
                          <Image
                            source={require("../../theme/assets/images/copy.png")}
                            style={{ width: 20, height: 20, marginRight: "2%" }}
                          />
                        </View>
                        <View style={{ width: "85%", marginTop: "2%" }}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
                            ]}
                          >
                            Get {item.discountValue.discountValue}% on total
                            payable bill up to Rs.{" "}
                            {item.discountValue.minimumCartValue}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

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
                  style={{ width: 28, height: 28, marginRight: "6%" }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <View style={{ width: "88%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    You have 2,882 coins
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor },
                    ]}
                  >
                    Redeem your coins to buy assessment tests!
                  </Text>
                </View>
                <View style={{ width: "42%" }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("AssessmentTab")}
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
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: "8%",
                opacity: Opacity.opacity,
              },
            ]}
          >
            TESTIMONIALS
          </Text>
          <View style={{ marginTop: "5%" }}>
            <TestimonialsCarousel rating={rating} />
          </View>

          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "8%" },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              BLOGS
            </Text>
            <TouchableOpacity>
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Text
                  style={[
                    Fonts.fontWeightTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.buttonTextColor, marginRight: 5 },
                  ]}
                >
                  SEE ALL
                </Text>
                <Image
                  style={{ width: 7, height: 11 }}
                  source={Images.assessment.seeAllArrow}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: "5%" }}>
            <Blogscarousel />
          </View>
        </View>
        {/* <View style={{ marginTop: '0%' }}>
                    <TestimonialsCarousel rating={rating} />
                </View> */}
      </ScrollView>
      <ReferandearnBottomsheet
        setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
        referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
      />
      <ChangeYourCategoryBottomSheet
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
        changeYourCategoryBottomsheetVisible={
          changeYourCategoryBottomsheetVisible
        }
        text={"Change your goal"}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  memberTookTestCard: {
    borderColor: Colors.memberTookTestCardBorderColor,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: Colors.memberTookTestCardBackgroundColor,
  },
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    marginTop: "3%",
    alignItems: "center",
    paddingBottom: "4%",
  },
  progresJourneyView: {
    marginTop: "8%",
    borderWidth: 2,
    borderColor: Colors.earnAdisCountCOuponText,
    borderRadius: 16,
    backgroundColor: "rgba(255, 171, 72, 0.2)",
    position: "relative",
  },
  calloutArrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#3E2906",
    borderLeftColor: "transparent",
    position: "absolute",
    top: -10,
    left: "55%",
    transform: [{ translateX: -5 }],
  },
  calloutArrow2: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderTopWidth: 0,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftWidth: 10,
    borderTopColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: Colors.earnAdisCountCOuponText,
    borderLeftColor: "transparent",
    position: "absolute",
    top: -12,
    left: "55%",
    transform: [{ translateX: -5 }],
  },
  calloutText: {
    color: "white",
    fontSize: 16,
  },
  scholarshipTestcard: {
    backgroundColor: Colors.CardBackgroundColor,
    marginTop: "12%",
    borderRadius: 14,
  },
  getRewardView: {
    width: "auto",
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    paddingLeft: "2%",
    paddingRight: "2%",
    paddingTop: "1%",
    paddingBottom: "0%",
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 12,
  },
  button: {
    // backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
  backgroundContainerBatch: {
    position: "absolute",
    top: 0,
    right: 5,
    width: 55,
    height: 92,
  },
  daystreakView: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: "8%",
  },
  backgroundContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 110,
    height: 166,
  },
  backgroundImage: {
    resizeMode: "cover",
  },
  circleIcon1: {
    width: 24,
    height: 24,
    borderRadius: 15,
    backgroundColor: Colors.dayStreakBackgroundColor,
  },
  circleIcon2: {
    width: 24,
    height: 24,
    borderRadius: 15,
    backgroundColor: Colors.white,
  },
  planCard: {
    height: 110,
    borderRadius: 14,
    marginTop: "8%",
    elevation: 5,
    borderBottomWidth: 2,
    borderBottomColor: Colors.mocksSubTitleColor,
    borderLeftWidth: 2,
    borderLeftColor: Colors.mocksSubTitleColor,
  },
  backgroundContainerStar: {
    position: "absolute",
    width: 90,
    height: 88,
  },
  offersCard: {
    width: 270,
    height: "auto",
    borderRadius: 16,
    marginHorizontal: 15,
    marginLeft: 0,
    marginTop: 20,
  },
  offersSmallCard: {
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    padding: "2%",
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: Colors.offersSmallCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 15,
    zIndex: 5,
  },
  reedemCard: {
    height: 85,
    borderRadius: 14,
    marginTop: "8%",
    elevation: 5,
  },
  backgroundContainerCoin: {
    position: "absolute",
    width: 80,
    height: 77,
  },
  storyContainer: {
    width: 50,
    height: 50,
    padding: 5,
    borderRadius: 50,
    borderWidth: 2,
    marginLeft: 8,
  },
  selectedStoryContainer: {
    borderColor: "transparent",
  },
  notSelectedStoryContainer: {
    borderColor: "#FF575F",
  },
  storyImage: {
    width: 36,
    height: 36,
    borderRadius: 50,
    borderColor: "white",
    borderWidth: 1,
  },
});
