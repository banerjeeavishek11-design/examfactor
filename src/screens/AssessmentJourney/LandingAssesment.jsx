import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Badge, Provider } from "react-native-paper";
import { Colors, Opacity } from "../../theme/Variables";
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
import { showPurchasedProduct } from "../../store/purchasedProduct";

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
  // console.log(selectedGoals[0].exams[0].exam)
  const [isHorizontal, setIsHorizontal] = useState(true);
  const [isHorizontalProduct, setIsHorizontalProduct] = useState(true);
  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [allProduct, setAllProduct] = useState([]);
  const [allRecommendedProduct, setAllRecommendedProduct] = useState([]);
  const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // getProductsDataByToken();
    // getPurchasedProducts();
    showRecommendedProduct();
  }, []);

  // useEffect(() => {
  //   if (isLoading) {
  //     const timer = setTimeout(() => {
  //       setIsLoading(false);
  //     }, 3000); // 3000 milliseconds = 3 seconds

  //     // Clear the timer if the component unmounts
  //     return () => clearTimeout(timer);
  //   }
  //   showRecommendedProduct();
  // }, [isLoading]);


  let params = {
    active: true,
    // mode: "LMS",
    catagoryCode: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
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
  const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
    productId
  ) => {
    navigation.navigate("ProductInfositeAfterEnroll", { productId });
  };
  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate("ProductInfositeBeforeEnroll", { productId });
  };

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  const showRecommendedProduct = () => {
    getAllProduct();
    setIsLoading(false);
    setAllRecommendedProduct(
      allProduct.filter(
        (product) =>
          !studentPurchasedProduct.includes((p) => p.id == product.id)
      )
    );
    dispatch(showProductsData(allRecommendedProduct));
    // console.log("allRecommendedProduct", allRecommendedProduct);
  };

  const getAllProduct = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getProductsData(accessToken, params)
      .then((res) => {
        setAllProduct(res.data.content);
        setIsLoading(false);
      })
      .catch((error) => {
        setAllProduct([]);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        }
      });
    await getMyPurchasedProducts(accessToken)
      .then((res) => {
        setStudentPurchasedProduct(res.data);
        setIsLoading(false);
        dispatch(showPurchasedProduct(res.data));
      })
      .catch((error) => {
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        }
        console.log("purchasedProduct", error);
      });
  };

  // const getProductsDataByToken = async () => {
  //   try {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     let productData = await getProductsData(accessToken, params);
  //     // console.log("productData",productData.data.content)
  //     let storeProductsDataInRedux = productData.data.content;
  //     dispatch(showProductsData(storeProductsDataInRedux));
  //   } catch (error) {
  //     console.log("consolefromproduct", error);
  //   }
  // };

  // const getPurchasedProducts = async () => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   await getMyPurchasedProducts(accessToken)
  //     .then((res) => {
  //       setStudentPurchasedProduct(res.data);
  //     })
  //     .catch((error) => {
  //       console.log("purchasedProduct", error);
  //     });
  // };

  return (
    <Provider>
      <View style={styles.container}>
        <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="white" />
            {/* <Text style={styles.indicatorText}>Loading Product...</Text> */}
          </View>
        ) : (
          <View>
            <View style={{ backgroundColor: "#0D0D1B", paddingBottom: "1%" }}>
              <Header
                goToCoinScreen={goToCoinScreen}
                openCategoryBottomSheet={openCategoryBottomSheet}
              />
              <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}
              >
                <View
                  style={[Layout.row, { paddingLeft: "2%", marginTop: "0%" }]}
                >
                  {selectedGoals[0].exams[0].subjects.map((ele, i) => (
                    <TouchableOpacity
                      key={i}
                      style={[styles.button]}
                      onPress={() => {
                        handleButtonPress(i);
                      }}
                    >
                      <Text style={[styles.buttonText]}>{ele.subject}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
            <ScrollView>
              <View
                style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}
              >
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
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {studentPurchasedProduct.map((item, i) => (
                    <TouchableOpacity
                      key={i}
                      onPress={() =>
                        gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
                          item.productId
                        )
                      }
                      style={[
                        Layout.fullHeight,
                        {
                          backgroundColor: Colors.CardBackgroundColor,
                          height: 94,
                          borderRadius: 14,
                          width: 241,
                          margin: 12,
                          marginTop: 6,
                          marginLeft: 0,
                        },
                      ]}
                    >
                      <View style={[Layout.row]}>
                        <View style={[{ width: "50%" }]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                marginLeft: "8%",
                                marginTop: "8%",
                              },
                            ]}
                          >
                            {item.prop.product.productName}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.streakTextColor,
                                top: 5,
                                marginLeft: "8%",
                              },
                            ]}
                          >
                            {item.prop.product.studentTenure} months
                          </Text>
                        </View>
                        <View
                          style={[
                            Layout.alignItemsEnd,
                            { width: "46%", marginTop: "5%" },
                          ]}
                        >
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
                      <Text
                        style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}
                      >
                        Refer & Earn 100 coins
                      </Text>
                      <FontAwesome5
                        name="arrow-right"
                        color={"black"}
                        size={20}
                      />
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
                          style={{ width: 7, height: 11 }}
                          source={Images.assessment.seeAllArrow}
                          resizeMode="contain"
                        />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {allRecommendedProduct.map((item, index) => (
                    <TouchableOpacity
                      style={{ top: 5 }}
                      key={index}
                      onPress={() =>
                        gotoProductInfositeBeforeEnrollScreen(item.id)
                      }
                    >
                      <View style={[styles.card, Layout.paddingForCard]}>
                        {index === 0 ? (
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
                          <View style={[{ width: "50%" }]}>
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
                                  top: 5,
                                },
                              ]}
                            >
                              {item.studentTenure} months
                            </Text>
                          </View>
                          <View
                            style={[
                              Layout.alignItemsEnd,
                              { width: "50%", marginTop: "3%" },
                            ]}
                          >
                            <Image
                              source={{ uri: item.imageUrl }}
                              style={styles.image}
                            />
                          </View>
                        </View>

                        <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
                          <View style={[Layout.rowHCenter]}>
                            <Image
                              style={{
                                width: 11,
                                height: 11,
                                marginRight: "0%",
                                marginLeft: "4%",
                              }}
                              source={Images.header.coin}
                              resizeMode="contain"
                            />
                            <View style={styles.overlay} />
                            <Text
                              style={[
                                styles.text,
                                { left: 3, color: "#FEE98D" },
                              ]}
                            >
                              120
                            </Text>
                          </View>

                          <View style={[Layout.rowHCenter]}>
                            <Image
                              style={{
                                width: 15,
                                height: 15,
                                left: 10,
                              }}
                              source={Images.header.coin}
                              resizeMode="contain"
                            />
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { left: 15, color: Colors.white },
                              ]}
                            >
                              {Math.floor(item.totalPrice)}
                            </Text>
                          </View>

                          <View style={[Layout.rowHCenter]}>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.white,
                                  opacity: Opacity.opacity,
                                  top: 2,
                                  left: 20,
                                },
                              ]}
                            >
                              or
                            </Text>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { left: 25, color: Colors.white },
                              ]}
                            >
                              ₹{Math.floor(item.totalPrice)}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* <View style={{ marginTop: "3%" }}>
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
                      style={{ width: 7, height: 11 }}
                      source={Images.assessment.seeAllArrow}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {assessmentType.COMBOS.card.map((item) => (
                  <TouchableOpacity key={item.id}>
                    <View style={[styles.card, Layout.paddingForCard, {}]}>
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
            </View> */}
              </View>
            </ScrollView>
          </View>
        )}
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
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  indicatorText: {
    fontSize: 18,
    marginTop: 12,
    color: "white",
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
    width: 241,
    borderRadius: 16,
    height: 124,
    margin: 12,
    marginLeft: 0,
    // padding: "6%",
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
    width: 60,
    height: 60,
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
    height: 42,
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
    fontSize: 11,
    fontWeight: "400",
  },
});
