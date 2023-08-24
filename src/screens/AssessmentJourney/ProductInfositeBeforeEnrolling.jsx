import { StyleSheet, Text, View, Image, StatusBar } from "react-native";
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
import { Badge, Provider } from "react-native-paper";

const data = [
  { id: 1, text: "Complete CUET Syllabus will be covered." },
  { id: 2, text: "We will cover Physics" },
  { id: 3, text: "Scheduled tests will be held." },
  {
    id: 4,
    text: "The complete course will be accessible to all the students until the CUET 2024 exams.",
  },
];
const buttons = {
  DIAGNOSTIC: {
    name: "DIAGNOSTIC",
    buttonDetails: [
      {
        id: 1,
        title: "Science  -  Thermodynamics",
        subTitle: "20 Questions •  30 mins",
      },
      {
        id: 2,
        title: "Physics  -  Magnetism",
        subTitle: "20 Questions •  30 mins",
      },
    ],
  },
  MOCKS: {
    name: "MOCKS",
    buttonDetails: [
      {
        id: 1,
        title: "Conductors and insulators",
        subTitle: "20 Questions •  30 mins",
      },
      {
        id: 2,
        title: "Electric potential",
        subTitle: "20 Questions •  30 mins",
      },
    ],
  },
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
const htmlContent = `
<ul>
  <li>Complete CUET Syllabus will be covered</li>
  <li>We will cover Physics</li>
  <li>Scheduled tests will be held.</li>
  <li>The complete course will be accessible to all the students until the CUET 2024 exams.</li>
</ul>
`;
const htmlstyle = {
  ul: { marginBottom: 10, color: "white", marginTop: -25 },
  li: { fontSize: 12, fontWeight: "bold", color: "white" },
};

var buttonId;
const ProductInfositeBeforeEnrolling = ({ navigation }) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const route = useRoute();
  const [expanded, setExpanded] = useState(false);
  const [productInfo, setProductInfo] = useState({});
  const [coinCount, setCoinCount] = useState(200);
  const { productId } = route.params;
  const launchDate = moment(productInfo.launchDate).format("LL");

  useEffect(() => {
    getProductById();
  }, []);

  const backToLandingAssessmentScreen = () => {
    navigation.goBack(productId);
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
    } catch (error) {
      console.log("productError", error);
    }
  };

  const goToProductInfositeAfterEnrollScreen = () => {
    navigation.navigate("ProductInfositeAfterEnroll", { productId });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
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
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
          {productInfo.imageUrl ? (
            <Image
              style={{
                width: "100%",
                height: "140",
                borderRadius: 6,
                marginTop: "0%",
              }}
              source={{ uri: productInfo.imageUrl }}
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
              {productInfo.productName}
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
              {productInfo.studentTenure} months Course • English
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
                {productInfo.reviewComment}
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
          <View>
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginTop: "2%" },
              ]}
            >
              {productInfo.summary}
            </Text>
          </View>
          <View
            style={[
              styles.card,
              {
                backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                padding: 15,
                borderRadius: 12,
              },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Highlights
            </Text>
            {/* {data.map((ele) =>
                            <View key={ele.id}>
                                <Text numberOfLines={0} style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall,
                                { color: Colors.white, marginLeft: '2%', marginTop: '2%', textAlign: 'justify' }]}>• {ele.text}</Text>
                            </View>
                        )} */}
            <HTMLView value={htmlContent} stylesheet={htmlstyle} />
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
                  style={{ top: "-1" }}
                />
              </View>
            </View>
          </View>
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              { color: Colors.streakTextColor, marginTop: "1%" },
            ]}
          >
            {productInfo.tableofContents}
          </Text>
          <View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.textGray },
                ]}
              >
                {buttons.DIAGNOSTIC.name}
              </Text>
            </View>
            <View>
              {buttons.DIAGNOSTIC.buttonDetails.map((ele) => (
                <View key={ele.id}>
                  <CommonButton
                    title={ele.title}
                    subTitle={ele.subTitle}
                    icon={
                      <Lock name="lock-outline" color={"#27D4FA"} size={18} />
                    }
                    titleColor={Colors.white}
                    subTitleColor={Colors.buttonTextColor}
                  />
                </View>
              ))}
            </View>
          </View>
          <View style={{ marginTop: "5%" }}>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.textGray },
              ]}
            >
              {buttons.MOCKS.name}
            </Text>
          </View>
          <View>
            {buttons.MOCKS.buttonDetails.map((ele) => (
              <View key={ele.id}>
                <CommonButton
                  title={ele.title}
                  subTitle={ele.subTitle}
                  icon={
                    <Lock name="lock-outline" color={"#27D4FA"} size={18} />
                  }
                  titleColor={Colors.white}
                  subTitleColor={Colors.buttonTextColor}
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
              {buttons.Frequently_Asked_Question.name}
            </Text>
          </View>
          {buttons.Frequently_Asked_Question.buttonDetails.map((ele) => (
            <View
              style={[
                styles.arrowView,
                { backgroundColor: Colors.categoryScreenbuttonBackgroundColor },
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
                    <Downarrow name="angle-down" color={"#27D4FA"} size={20} />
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
          ))}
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
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
          ]}
        >
          <Image
            style={{ width: 28, height: 28 }}
            source={Images.header.coin}
            resizeMode={"contain"}
          />
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              { color: Colors.white, marginLeft: "8%" },
            ]}
          >
            {Math.floor(productInfo.totalPrice)}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.enrollBtn,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
            { backgroundColor: Colors.buttonBackgroundColor },
          ]}
          onPress={() => goToProductInfositeAfterEnrollScreen()}
        >
          <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>
            Enroll Now
          </Text>
        </TouchableOpacity>
      </View>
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
  card: {
    borderRadius: 6,
    width: "100%",
    height: "220",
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
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    padding: "5%",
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
});
