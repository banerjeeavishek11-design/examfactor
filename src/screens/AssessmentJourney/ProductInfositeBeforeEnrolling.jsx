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
import { Badge } from "react-native-paper";
import { PrimaryGradient } from "../../components";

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

const htmlstyle = {
  p: { color: "white", },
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
    navigation.navigate("PaynowAfterEnroll", { productId });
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
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
          {productInfo.imageUrl ? (
            <Image
              style={{
                width: "100%",
                height: 140,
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
              Layout.fullWidth,
              Layout.autoHeight,
              {
                backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                padding: 15,
                borderRadius: 12,
              },
            ]}
          >
            <HTMLView
              value={productInfo.tableofContents}
              stylesheet={htmlstyle}
            />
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
                    subTitleColor={Colors.white}
                    subTitleOpacity={Opacity.opacity}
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
        <View style={[Layout.rowCenter]}>
          <Image
            style={{ width: 14, height: 14 }}
            source={Images.header.coin}
            resizeMode={"contain"}
          />
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              { color: Colors.white, marginLeft: "4%" },
            ]}
          >
            {Math.floor(productInfo.totalPrice)}
          </Text>
          <Text
            style={[
              Fonts.fontSizeSmall,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                opacity:Opacity.opacity,
                marginRight: "4%",
                marginLeft: "6%",
              },
            ]}
          >
            or
          </Text>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginRight: "4%",
              },
            ]}
          >
            ₹ {Math.floor(productInfo.totalPrice)}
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
              Enroll Now
            </Text>
          </PrimaryGradient>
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
