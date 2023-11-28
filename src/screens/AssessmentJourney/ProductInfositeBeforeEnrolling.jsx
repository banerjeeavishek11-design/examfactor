import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import Downarrow from "react-native-vector-icons/FontAwesome";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import Lock from "react-native-vector-icons/MaterialIcons";
import Star from "react-native-vector-icons/FontAwesome";
import { getProductsByProductId } from "../../services/productService";
import moment from "moment";
import HTMLView from "react-native-htmlview";
import Rightarrow from "react-native-vector-icons/AntDesign";
import { Badge } from "react-native-paper";
import { object } from "yup";
import { PrimaryGradient } from "../../components";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCoupon } from "../../store/coupons";
import { userActivity } from "../../utils/userActivity";

const buttons = {
  Frequently_Asked_Question: {
    name: "Frequently asked questions",
    buttonDetails: [
      {
        id: 1,
        title: "What kind of question will be there?",
        subTitle:
          "The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock & 1 Diagnostic is already Live",
      },
      { id: 2, title: "How long is this course?" },
      { id: 3, title: "Will there be a report after completion?" },
      { id: 4, title: "How long is this course?" },
    ],
  },
};

const htmlstyle = {
  p: { color: "white" },
  div: { color: "white" },
};

var buttonId;
const ProductInfositeBeforeEnrolling = ({ navigation }) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const route = useRoute();
  const [expanded, setExpanded] = useState(false);
  const [productInfo, setProductInfo] = useState([]);
  const [linkedAssessmentData, setLinkedAssessmentData] = useState({});
  const [coinCount, setCoinCount] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [tabButtons, setTabButtons] = useState([
    { id: 1, text: "To do", active: true },
    { id: 2, text: "Completed", active: false },
    // { id: 3, text: "In evaluation", active: false },
  ]);

  const { productId } = route.params;
  const launchDate = moment(productInfo?.launchDate).format("LL");

  const dispatch = useDispatch();

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  useEffect(() => {
    getProductById();
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}`;
    userActivity(tabPath);
  }, []);

  const handleClick = (buttonId) => {
    // Update the active state of buttons
    const updatedButtons = tabButtons.map((button) => {
      if (button.id === buttonId) {
        return { ...button, active: true };
      } else {
        return { ...button, active: false };
      }
    });
    setTabButtons(updatedButtons);
  };

  const toggleExpanded = (id) => {
    setExpanded(!expanded);
    buttonId = id;
  };
  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const getProductById = async () => {
    try {
      let getProductData = await getProductsByProductId(productId);
      setProductInfo(getProductData.data);
      setIsLoading(false);
      // console.log("linkedAssessment", productInfo.linkedAssessment);
      // if (productInfo.linkedAssessment && productInfo.linkedAssessment.length) {
      //   productInfo.linkedAssessment = productInfo.linkedAssessment.reduce(
      //     (map, e) => ({
      //       ...map,
      //       [e.assessmentType]: [...(map[e.assessmentType] ?? []), e],
      //     }),
      //     {}
      //   );
      //   setLinkedAssessmentData(productInfo.linkedAssessment);
      //   console.log(linkedAssessmentData, "PRS");
      // }
    } catch (error) {
      console.log("productError", error);
    }
  };

  const goToProductInfositeAfterEnrollScreen = () => {
    dispatch(setSelectedCoupon(null));
    navigation.navigate("PaynowAfterEnroll", { productId });
  };

  // const mockDetails = useSelector(
  //   (state) => state.purchasedProduct.purchasedProductContainer
  // );
  // console.log("mockDetails", mockDetails);

  // let allIndiaMockData = productInfo?.linkedAssessment?.filter(
  //   (ele) => ele.assessmentType === "ALL_INDIA_MOCK"
  // );
  // console.log("allIndiaMockData", productInfo);

  // const filteredInprogressAssessments = allIndiaMockData?.filter((ele) => {
  //   const assessmentState = mockDetails[0]?.assessmentsState[ele.assessmentId];
  //   return assessmentState && assessmentState.state === "INPROGRESS";
  // });
  // console.log("filteredInprogressAssessments", filteredInprogressAssessments);

  // const filteredCompletedAssessments = allIndiaMockData?.filter((ele) => {
  //   const assessmentState = mockDetails[0]?.assessmentsState[ele.assessmentId];
  //   return assessmentState && assessmentState.state === "COMPLETED";
  // });
  // console.log("filteredCompletedAssessments", filteredCompletedAssessments);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {/* <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
              ]}
            >
              <TouchableOpacity onPress={() => navigation.goBack(productId)}>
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
                      // top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: "7%" },
                    ]}
                  >
                    Back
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
                  <View>
                    <Image
                      style={{ width: 28, height: 28, marginTop: "20%" }}
                      source={Images.header.coin}
                      resizeMode={"contain"}
                    />
                    <Badge
                      style={{
                        position: "absolute",
                        top: -1,
                        height: 17,
                        width: 27,
                        right: 0,
                        backgroundColor: "#E53777",
                        fontSize: 12,
                        fontWeight: "600",
                      }}
                      visible={coinCount > 0}
                      size={17}
                    >
                      {coinCount}
                    </Badge>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View> */}

          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
              ]}
            >
              <TouchableOpacity onPress={() => navigation.goBack(productId)}>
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
                      { color: Colors.streakTextColor, marginLeft: "7%" },
                    ]}
                  >
                    Back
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
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
              {productInfo?.imageUrl ? (
                <Image
                  style={{
                    width: "100%",
                    height: 140,
                    borderRadius: 6,
                    marginTop: "0%",
                  }}
                  source={{ uri: productInfo?.imageUrl }}
                  resizeMode={"cover"}
                />
              ) : null}
              <View style={{ marginTop: 10 }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {productInfo?.productName}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  {productInfo?.studentTenure} months Course • English
                </Text>
                <View style={[Layout.row, Layout.alignItemsCenter]}>
                  <Star name="star" color={"#FFAB48"} size={10} />
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "1%" },
                    ]}
                  >
                    {" "}
                    {productInfo.prodctRating} •
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: "#FFAB48", marginTop: "1%" },
                    ]}
                  >
                    {" "}
                    {productInfo.noOfReview} students{" "}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "1%" },
                    ]}
                  >
                    {productInfo.reviewComment || "bought this pack"}
                  </Text>
                </View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    Fonts.poppinsItalic,
                    {
                      color: Colors.white,
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  Launching on {launchDate}
                </Text>
              </View>
              <View style={{ marginTop: "3%" }}>
                {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                  <HTMLView
                    value={productInfo?.summary}
                    stylesheet={htmlstyle}
                  />
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "2%" },
                    ]}
                  >
                    {productInfo?.summary}
                  </Text>
                )}
              </View>
              <View style={{ marginTop: "3%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Description
                </Text>
                {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                  <HTMLView
                    value={productInfo?.productDescription}
                    stylesheet={htmlstyle}
                  />
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "2%" },
                    ]}
                  >
                    {productInfo?.productDescription}
                  </Text>
                )}
              </View>
              <View style={{ marginTop: "5%" }}>
                <TouchableOpacity
                  style={[
                    {
                      width: 166,
                      height: 40,
                      borderColor: Colors.buttonBorderColor,
                      borderWidth: 1,
                      borderRadius: 8,
                      justifyContent: "center",
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonBorderColor, textAlign: "center" },
                    ]}
                  >
                    Download Syllabus
                  </Text>
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.card,
                  Layout.fullWidth,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    padding: 15,
                    borderRadius: 12,
                  },
                ]}
              >
                <View>
                  {/<[a-z][\s\S]*>/i.test(productInfo?.tableofContents) ? (
                    <HTMLView
                      value={productInfo?.tableofContents}
                      stylesheet={htmlstyle}
                    />
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginTop: "2%" },
                      ]}
                    >
                      {productInfo?.tableofContents}
                    </Text>
                  )}
                </View>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { display: "flex", marginTop: "5%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Contents
                </Text>
                <View style={[Layout.row, Layout.justifyContentBetween]}>
                  <View style={{ marginLeft: "2%" }}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      All
                    </Text>
                  </View>
                  <View>
                    <Downarrow
                      name="angle-down"
                      color={"white"}
                      size={20}
                      style={{ top: -1 }}
                    />
                  </View>
                </View>
              </View>
              <View style={{ marginTop: "2%" }}>
                {productInfo?.serviceMapping?.map((ele, i) =>
                  ele.serviceItems.map((item) => (
                    <View key={i}>
                      <View style={[Layout.row, { width: "92%" }]}>
                        <View style={[Layout.rowCenter, { width: "92%" }]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              { color: Colors.streakTextColor },
                            ]}
                          >
                            {item.itemCount}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.streakTextColor,
                                marginLeft: "2%",
                              },
                            ]}
                          >
                            {item.itemCode.replace(/_/g, " ")} •
                          </Text>
                        </View>
                      </View>
                      <View style={{ marginTop: "4%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.textGray },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, " ")}
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>

              <View>
                {productInfo?.linkedAssessment?.map((ele, i) => (
                  <View key={i}>
                    <CommonButton
                      title={ele.assessmentName}
                      subTitle={ele.totalNoOfQuestions}
                      Question={<Text>Questions • </Text>}
                      time={ele.totalTime}
                      icon={
                        <Lock name="lock-outline" color={"#27D4FA"} size={18} />
                      }
                      titleColor={Colors.white}
                      subTitleColor={Colors.white}
                      subTitleOpacity={Opacity.opacity}
                    />
                  </View>
                ))}
              </View>

              <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.textGray },
                  ]}
                >
                  {/* {buttons.Frequently_Asked_Question.name} */}
                  Frequently asked questions
                </Text>
              </View>
              {/* {buttons.Frequently_Asked_Question.buttonDetails.map((ele) => (
                <View
                  style={[
                    styles.arrowView,
                    {
                      backgroundColor:
                        Colors.categoryScreenbuttonBackgroundColor,
                    },
                  ]}
                  key={ele.id}
                >
                  <TouchableOpacity onPress={() => toggleExpanded(ele.id)}>
                    <View style={[Layout.row, Layout.justifyContentBetween]}>
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {ele.title}
                      </Text>
                      {expanded && buttonId === ele.id ? (
                        <Downarrow
                          name="angle-up"
                          color={"#27D4FA"}
                          size={20}
                          style={{ bottom: 3 }}
                        />
                      ) : (
                        <Downarrow
                          name="angle-down"
                          color={"#27D4FA"}
                          size={20}
                        />
                      )}
                    </View>
                    <View>
                      {expanded && buttonId === ele.id ? (
                        <View>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.textGray },
                            ]}
                          >
                            {ele.subTitle}
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                </View>
              ))} */}
              <View
                style={[
                  styles.arrowView,
                  {
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  },
                ]}
              >
                {/<[a-z][\s\S]*>/i.test(productInfo?.tableofContents) ? (
                  <HTMLView
                    value={productInfo?.tableofContents}
                    stylesheet={htmlstyle}
                  />
                ) : (
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "2%" },
                    ]}
                  >
                    {productInfo?.faqs}
                  </Text>
                )}
              </View>
            </View>
          </ScrollView>

          <View
            style={[
              styles.buttomView,
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <View style={[Layout.rowCenter]}>
              <View style={[Layout.rowCenter, { top: 1 }]}>
                <Image
                  style={{ width: 12, height: 12, right: 2 }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                {/* <View style={styles.overlay} /> */}
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: "2%",
                      marginRight: "4%",
                      // textDecorationLine: 'line-through',
                    },
                  ]}
                >
                  {Math.floor(productInfo?.totalPrice)}
                </Text>
              </View>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    opacity: Opacity.opacity,
                    marginRight: "2%",
                    marginLeft: "2%",
                  },
                ]}
              >
                or
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.white,
                    marginRight: "2%",
                  },
                ]}
              >
                ₹ {Math.floor(productInfo?.totalPriceAfterDiscount)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => goToProductInfositeAfterEnrollScreen()}
            >
              <PrimaryGradient
                styleProp={[
                  styles.enrollBtn,
                  Layout.alignItemsCenter,
                  Layout.justifyContentCenter,
                ]}
              >
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
                  ENROL NOW
                </Text>
              </PrimaryGradient>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default ProductInfositeBeforeEnrolling;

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
  card: {
    borderRadius: 6,
    borderWidth: 1,
    elevation: 2,
    marginTop: "3%",
  },
  arrowView: {
    borderRadius: 16,
    overflow: "hidden",
    width: "100%",
    height: "auto",
    borderWidth: 1,
    padding: "4%",
    marginTop: "3%",
  },
  TabButton: {
    height: 42,
    borderRadius: 12,
    paddingLeft: 22,
    paddingRight: 22,
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    marginBottom: 0,
    borderWidth: 1,
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    padding: "5%",
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  enrollBtn: {
    height: 42,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 28,
    height: 28,
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    // top: "-1%",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
  overlay: {
    position: "absolute",
    backgroundColor: "white",
    height: 1,
    width: "80%",
  },
});
