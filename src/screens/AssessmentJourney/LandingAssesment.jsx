import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Badge, Provider } from "react-native-paper";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import {
  ChangeYourCategoryBottomSheet,
  ReferandearnBottomsheet,
  Header,
} from "../../components";
import { assessmentType } from "./AssessmentType";
import { useNavigation } from "@react-navigation/native";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { getProductsData } from "../../services/productService";
import { showProductsData } from "../../store/productData";
import { getMyPurchasedProducts } from "../../services/studentService";

const LandingAssesment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const getProductDataFromReduxForProduct = useSelector(
    (state) => state.productData.productsDataContainer
  );
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const [isHorizontal, setIsHorizontal] = useState(true);
  const [isHorizontalProduct, setIsHorizontalProduct] = useState(true);
  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);

  useEffect(() => {
    getProductsDataByToken();
    getPurchasedProducts();
  }, []);

  let params = {
    active: true,
    mode: "LMS",
    catagoryCode: selectedGoals[0].categoryName,
    keyFeature: "ASSESSMENT",
    state: "PUBLISHED",
  };

  const handleButtonPress = (id) => {
    console.log(id);
  };

  const goToRecommendeddScreen = () => {
    navigation.navigate("ProductPurchased");
  };
  const goToRecommendedScreen = () => {
    navigation.navigate("Recommended");
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate("ProductInfositeBeforeEnroll", { productId });
  };
  const goToReportScreen = () => {
    navigation.navigate("ReportScreen");
  };

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  const getProductsDataByToken = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      let productData = await getProductsData(accessToken, params);
      let storeProductsDataInRedux = productData.data.content;
      dispatch(showProductsData(storeProductsDataInRedux));
    } catch (error) {
      console.log("consolefrommain", error);
    }
  };

  const getPurchasedProducts = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      let purchasedProduct = await getMyPurchasedProducts(accessToken);
      setStudentPurchasedProduct(purchasedProduct.data);
    } catch (error) {
      console.log("purchasedProduct", error);
    }
  };

  return (
    <Provider>
      <View style={styles.container}>
        <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
        <View style={{ backgroundColor: "#0D0D1B", paddingBottom: "1%" }}>
          <Header
            goToCoinScreen={goToCoinScreen}
            openCategoryBottomSheet={openCategoryBottomSheet}
          />
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { paddingLeft: "2%", marginTop: "0%" }]}>
              {/* {selectedGoals[0].exams[0].subjects.map((ele, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.button]}
                  onPress={() => {
                    handleButtonPress(i);
                  }}
                >
                  <Text style={[styles.buttonText]}>{ele.subject}</Text>
                </TouchableOpacity>
              ))} */}
            </View>
          </ScrollView>
        </View>
        <ScrollView>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: "5%" }]}>
            <View
              style={[Layout.display, Layout.row, Layout.justifyContentBetween]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  Fonts.textUppercase,
                  { color: Colors.textGray },
                ]}
              >
                PRODUCT PURCHASED
              </Text>
              {studentPurchasedProduct.length > 1 ? (
                <TouchableOpacity onPress={goToRecommendeddScreen}>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                    ]}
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
                      style={{ width: 7, height: 11, top: -1 }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              ) : null}
            </View>
            <ScrollView
              horizontal={isHorizontalProduct}
              showsHorizontalScrollIndicator={false}
            >
              {studentPurchasedProduct.map((item, i) => (
                <TouchableOpacity key={i}>
                  <View style={[styles.card, { height: 95 }]}>
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                      ]}
                    >
                      <View style={{ width: "60%" }}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white },
                          ]}
                        >
                          {item.prop.product.productName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor, marginTop: "2%" },
                          ]}
                        >
                          {item.prop.product.studentTenure} months
                        </Text>
                      </View>
                      <Image
                        source={{ uri: item.prop.product.imageUrl }}
                        style={styles.image}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View
              style={[
                Layout.justifyContentCenter,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <TouchableOpacity
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  {
                    height: 67,
                    backgroundColor: Colors.referAndEarnButton,
                    borderRadius: 16,
                  },
                ]}
                onPress={() => setreferAndEarnBottomsheetVisible(true)}
              >
                <View
                  style={[
                    Layout.row,
                    Layout.justifyContentBetween,
                    Layout.alignItemsCenter,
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
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "6%" }}>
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
                    Fonts.textUppercase,
                    { color: Colors.textGray },
                  ]}
                >
                  RECOMMENDED
                </Text>
                <TouchableOpacity onPress={goToRecommendedScreen}>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                    ]}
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
                      style={{ width: 7, height: 11, top: -1 }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              </View>

              {/* <View style={{ flexDirection: "row", marginHorizontal: 0 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {getProductDataFromReduxForProduct.map((item, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        onPress={() =>
                          gotoProductInfositeBeforeEnrollScreen(item.id)
                        }
                      >
                        <View style={[styles.card, { marginRight: 10 }]}>
                          {item.id === "1137011564733198336" ? (
                            <View style={styles.getRewardView}>
                              <Text
                                style={[
                                  Fonts.fontSizeSmall,
                                  Fonts.fontWeightLarge,
                                  Layout.textAlignCenter,
                                  { color: Colors.white },
                                ]}
                              >
                                MOST POPULAR
                              </Text>
                            </View>
                          ) : null}
                          <View
                            style={[
                              Layout.display,
                              Layout.row,
                              Layout.justifyContentBetween,
                            ]}
                          >
                            <View style={{ width: "60%", marginTop: "4%" }}>
                              <Text
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightLarge,
                                  { color: Colors.white },
                                ]}
                              >
                                {item.productName}
                              </Text>
                              <Text
                                style={[
                                  Fonts.fontSizeSmall,
                                  Fonts.fontWeightSmall,
                                  {
                                    color: Colors.streakTextColor,
                                    marginTop: "5%",
                                  },
                                ]}
                              >
                                {item.studentTenure} months
                              </Text>
                              <View
                                style={[
                                  Layout.display,
                                  Layout.row,
                                  Layout.alignItemsCenter,
                                  { marginTop: "0%" },
                                ]}
                              >
                                <View
                                  style={[
                                    Layout.row,
                                    Layout.alignItemsCenter,
                                    { marginTop: "10%" },
                                  ]}
                                >
                                  <Image
                                    style={{
                                      width: 14,
                                      height: 14,
                                      marginRight: "6%",
                                      marginLeft: "4%",
                                    }}
                                    source={Images.header.coin}
                                    resizeMode="contain"
                                  />
                                  <View style={styles.overlay} />
                                  <Text
                                    style={[styles.text, styles.lineThrough]}
                                  >
                                    120
                                  </Text>
                                </View>
                                <Image
                                  style={{
                                    width: 14,
                                    height: 14,
                                    marginRight: "6%",
                                    marginLeft: "4%",
                                    marginTop: "10%",
                                  }}
                                  source={Images.header.coin}
                                  resizeMode={"contain"}
                                />
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    {
                                      color: Colors.coinTextColor,
                                      marginRight: "4%",
                                      marginLeft: "-2%",
                                      marginTop: "10%",
                                    },
                                  ]}
                                >
                                  {Math.floor(item.totalPrice)}
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    {
                                      color: Colors.white,
                                      marginRight: "4%",
                                      marginTop: "10%",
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
                                      marginTop: "10%",
                                    },
                                  ]}
                                >
                                  ₹ {Math.floor(item.totalPrice)}
                                </Text>
                              </View>
                            </View>
                            <Image
                              source={{ uri: item.imageUrl }}
                              style={styles.image}
                            />
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View> */}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {getProductDataFromReduxForProduct.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => gotoProductInfositeBeforeEnrollScreen(item.id)}
                >
                  <View style={[styles.card, Layout.paddingForCard]}>
                    {item.id === "1137011564733198336" ? (
                      <View style={styles.getRewardView}>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightLarge,
                            Layout.textAlignCenter,
                            { color: Colors.white },
                          ]}
                        >
                          MOST POPULAR
                        </Text>
                      </View>
                    ) : null}

                    <View style={[Layout.row]}>
                      <View style={[{ width: "65%" }]}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.white, marginTop: "6%" },
                          ]}
                        >
                          {item.productName}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            {
                              color: Colors.streakTextColor,
                            },
                          ]}
                        >
                          {item.studentTenure} months
                        </Text>
                      </View>
                      <Image
                        source={{ uri: item.imageUrl }}
                        style={styles.image}
                      />
                    </View>

                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.alignItemsCenter,
                        { marginTop: "6%" },
                      ]}
                    >
                      <View style={[Layout.row, Layout.alignItemsCenter]}>
                        <Image
                          style={{
                            width: 14,
                            height: 14,
                            marginRight: "0%",
                            marginLeft: "4%",
                          }}
                          source={Images.header.coin}
                          resizeMode="contain"
                        />
                        <View style={styles.overlay} />
                        <Text style={[styles.text, styles.lineThrough]}>
                          120
                        </Text>
                      </View>
                      <Image
                        style={{
                          width: 14,
                          height: 14,
                          marginRight: "4%",
                          marginLeft: "2%",
                        }}
                        source={Images.header.coin}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          {
                            color: Colors.coinTextColor,
                            marginRight: "2%",
                            marginLeft: "-2%",
                          },
                        ]}
                      >
                        {Math.floor(item.totalPrice)}
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          {
                            color: Colors.white,
                            marginRight: "2%",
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
                            marginRight: "2%",
                          },
                        ]}
                      >
                        ₹ {Math.floor(item.totalPrice)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={{ marginTop: "3%" }}>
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
                    Fonts.textUppercase,
                    { color: Colors.textGray },
                  ]}
                >
                  COMBOS
                </Text>
                <TouchableOpacity onPress={goToReportScreen}>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                    ]}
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
                      style={{ width: 7, height: 11, top: -1 }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {assessmentType.COMBOS.card.map((item) => (
                  <TouchableOpacity key={item.id}>
                    <View style={[styles.card]}>
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                        ]}
                      >
                        <View style={{ width: "60%" }}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white },
                            ]}
                          >
                            {item.content}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.streakTextColor,
                                marginTop: "2%",
                              },
                            ]}
                          >
                            {item.duration}
                          </Text>
                        </View>
                        <Image
                          source={{ uri: item.image }}
                          style={styles.image}
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </ScrollView>
        <ChangeYourCategoryBottomSheet
          setchangeYourCategoryBottomsheetVisible={
            setchangeYourCategoryBottomsheetVisible
          }
          changeYourCategoryBottomsheetVisible={
            changeYourCategoryBottomsheetVisible
          }
        />
        <ReferandearnBottomsheet
          setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
          referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
        />
      </View>
    </Provider>
  );
};
export default LandingAssesment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  examTypeText: {
    fontSize: 22,
    color: "#31569A",
    fontStyle: "normal",
    lineHeight: 33,
    fontWeight: 500,
  },
  viewAllText: {
    fontSize: 14,
    color: "#F26D0C",
    fontStyle: "normal",
    lineHeight: 21,
    fontWeight: 400,
    textDecorationLine: "underline",
  },
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    width: 271,
    borderRadius: 16,
    height: 124,
    margin: 12,
    marginLeft: 0,
    padding: "6%",
  },
  getRewardView: {
    width: "auto",
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    padding: "1%",
    paddingLeft: "1%",
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 12,
  },
  image: {
    width: 69,
    height: 62,
    borderRadius: 12,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontFamily: "Poppins-Regular",
    lineHeight: 27,
    color: "#0A1F44",
  },
  subtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 18,
    color: "#69788C",
    fontStyle: "normal",
    marginLeft: "2%",
  },
  description: {
    fontFamily: "Poppins-Regular",
    marginTop: "0%",
    height: 90,
    width: "60%",
    flexWrap: "wrap",
  },
  verticalwidth: {
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: "3%",
    width: "100%",
    borderColor: "#E2E2E2",
    borderWidth: 1,
    elevation: 2,
  },
  // referAndearnButton: {
  //     width: '95%',
  //     height: 67,
  //     borderRadius: 16,
  //     backgroundColor: '#F0C654',
  //     marginTop: '2%',
  //     marginLeft: '1%',
  //     marginRight: '4%'
  // },
  linearGradient: {
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "Gill Sans",
    textAlign: "center",
    margin: 10,
    color: "#ffffff",
    backgroundColor: "transparent",
  },
  button: {
    height: 52,
    borderRadius: 12,
    backgroundColor: "#22222F",
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    borderWidth: 1,
    borderColor: "#22222F",
  },
  activeButton: {
    borderColor: "#27D4FA",
  },
  buttonText: {
    color: "#94939B",
  },
  activeButtonText: {
    color: "#27D4FA",
  },
  overlay: {
    position: "absolute",
    backgroundColor: "white",
    height: 1,
    width: "85%",
  },
  text: {
    fontSize: 14,
    color: "white",
    marginLeft: "-2%",
    fontWeight: "700",
  },
  lineThrough: {
    // textDecorationLine: 'line-through',
  },
});
