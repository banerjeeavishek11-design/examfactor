import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useState, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useSelector } from "react-redux";
import { useRoute } from "@react-navigation/native";

const Assessments = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { item } = route.params || {};
  const scrollViewRef = useRef(null);
  const [filterData, setFilterData] = useState([]);
  const [filteredRecommendedProducts, setFilteredRecommendedProducts] =
    useState({ ...item });

  const getProductDataFromReduxForProduct = useSelector(
    (state) => state.productData.productsDataContainer
  );

  console.log(
    "getProductDataFromReduxForProduct",
    getProductDataFromReduxForProduct
  );

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  // useEffect(() => {
  //   setFilteredRecommendedProducts(getProductDataFromReduxForProduct);
  // }, []);

  console.log("filteredRecommendedProducts", filteredRecommendedProducts);

  useEffect(() => {
    createFilterList();
  }, [selectedGoals]);

  useEffect(() => {}, [filterData]);

  const createFilterList = () => {
    let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
      let obj = { ...ele, isChecked: false };
      return obj;
    });
    let filterTypeList = [
      { subject: "ALL", isChecked: true, subjectId: "ALL" },
      ...allSubjectList,
    ];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((ele) => (ele.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    if (element.subjectId === "ALL") {
      setFilteredRecommendedProducts(item);
    } else {
      const allProductOnSpecificCategory = item?.products;
      const filteredProducts = allProductOnSpecificCategory.filter(
        (product) => {
          return product.productLineItems[0].subjects.some(
            (subject) => subject.id === element.subjectId
          );
        }
      );
      let obj = { tag: item?.tag, products: [...filteredProducts] };
      setFilteredRecommendedProducts(obj);
    }
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const backToLandingAssessmentScreen = () => {
    navigation.goBack();
  };
  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate("ProductInfositeBeforeEnroll", { productId });
  };

  const transFormProductTagName = (originalTagName) => {
    let customName = "";
    if (originalTagName == "AITS") {
      customName = "ALL INDIA TEST SERIES";
    } else if (originalTagName == "MAHAPACK") {
      customName = "MAHAPACK";
    } else if (originalTagName == "STEP_BY_STEP_TEST") {
      customName = "STEP BY STEP TEST";
    }
    return customName;
  };

  return (
    <View style={styles.container}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "30%" }]}>
        <TouchableOpacity onPress={backToLandingAssessmentScreen}>
          <View
            style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
          >
            <Image
              style={{
                width: 7,
                height: 11,
                tintColor: Colors.streakTextColor,
                // top: -1,
              }}
              source={Images.header.backArrow}
              resizeMode={"contain"}
            />
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.streakTextColor, marginLeft: "2%" },
              ]}
            >
              {transFormProductTagName(item?.tag)}
            </Text>
          </View>
        </TouchableOpacity>
        <ScrollView
          ref={scrollViewRef}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          <View
            style={[
              Layout.row,
              {
                marginVertical: "2%",
              },
            ]}
          >
            {filterData.map((ele, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.button,
                  {
                    borderColor: Colors.buttonBorderColor,
                    borderWidth: ele.isChecked == true ? 1 : 0,
                  },
                ]}
                onPress={() => {
                  handleButtonPress(i, ele);
                }}
              >
                <Text
                  style={[
                    ele.isChecked == true
                      ? styles.activeButton
                      : styles.buttonText,
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {ele.subject}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <ScrollView style={{ marginTop: "0%" }}>
          <View style={{}}>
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
                {transFormProductTagName(item?.tag)}
              </Text>
            </View>
            <ScrollView>
              {filteredRecommendedProducts?.products.length > 0 ? (
                <>
                  {filteredRecommendedProducts?.products?.map((ele) => (
                    <TouchableOpacity
                      style={{ top: 2 }}
                      key={ele.id}
                      onPress={() =>
                        gotoProductInfositeBeforeEnrollScreen(ele.id)
                      }
                    >
                      <View
                        style={[
                          styles.card,
                          Layout.paddingForCard,
                          { paddingBottom: "10%" },
                        ]}
                      >
                        <View style={[Layout.row]}>
                          <View style={[{ width: "60%" }]}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { color: Colors.white, marginTop: "3%" },
                              ]}
                              numberOfLines={2}
                              ellipsizeMode="tail"
                            >
                              {ele?.productName}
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
                              {ele?.studentTenure} months
                            </Text>
                          </View>
                          <View
                            style={[
                              Layout.alignItemsEnd,
                              { width: "40%", marginTop: "3%" },
                            ]}
                          >
                            <Image
                              source={{ uri: ele?.imageUrl }}
                              style={styles.image}
                            />
                          </View>
                        </View>

                        <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
                          <View style={[Layout.rowHCenter]}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { left: 0, color: Colors.white },
                              ]}
                            >
                              ₹ {Math.floor(ele?.totalPrice)}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
                </>
              ) : (
                <Text
                  style={{
                    textAlign: "center",
                    marginTop: "50%",
                    fontSize: 18,
                    fontWeight: "700",
                    color: "white",
                  }}
                >
                  Product not found
                </Text>
              )}
            </ScrollView>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default Assessments;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    marginRight: 1,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
    opacity: Opacity.opacity,
  },
  overlay: {
    position: "absolute",
    backgroundColor: "white",
    height: 1,
    width: "85%",
  },
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 16,
    height: 124,
    margin: 6,
    marginLeft: 0,
    padding: "6%",
    paddingTop: "2%",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    resizeMode: "contain",
  },
  content: {
    padding: 20,
  },
  description: {
    fontFamily: "Poppins-Regular",
    marginTop: "1%",
    width: "60%",
    flexWrap: "wrap",
  },
});
