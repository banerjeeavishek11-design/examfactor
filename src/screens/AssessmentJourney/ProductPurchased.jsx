import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState,useEffect,useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

const Assessments = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const [filterData, setFilterData] = useState([]);
  const getPurchasedProductFromRedux = useSelector(
    (state) => state.purchasedProduct.purchasedProductContainer
  );

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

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
      { subject: "ALL", isChecked: true },
      ...allSubjectList,
    ];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((ele) => (ele.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    // let filterDataWithSubject = allProduct.productLineItems[0]
    // for (let i = 0; i < getProductWithSUbjectId.length; i++) {
    //   for (
    //     let j = 0;
    //     j < getProductWithSUbjectId[i].productLineItems.length;
    //     j++
    //   ) {
    //     let id = getProductWithSUbjectId[i].productLineItems[j].subjects.filter(
    //       (id) => id.id === element.subjectId
    //     );
    //     console.log(id);
    //   }
    // }
    // console.log(getProductWithSUbjectId?.productLineItems);
    // console.log("element", element.subjectId);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  let data = getPurchasedProductFromRedux.map((ele) => ele.prop.product);
  // console.log("data", data);
  const backToLandingAssessmentScreen = () => {
    // navigation.navigate('LandingAssessment')
    navigation.goBack();
  };

  const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
    productId
  ) => {
    navigation.navigate("ProductInfositeAfterEnroll", { productId });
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
                top: -1,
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
              Product Purchased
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
        <ScrollView style={{ marginTop: "3%" }}>
          {data.map((ele, index) => (
            <View
              key={index}
              style={[styles.card, Layout.fullWidth, Layout.paddingForCard]}
            >
              <TouchableOpacity
                onPress={() =>
                  gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
                    ele.id
                  )
                }
              >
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
                      {ele.productName}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.streakTextColor, marginTop: "6%" },
                      ]}
                    >
                      {ele.studentTenure} months
                    </Text>
                  </View>
                  <Image source={{ uri: ele.imageUrl }} style={styles.image} />
                </View>
              </TouchableOpacity>
            </View>
          ))}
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
    minHeight: 100,
    margin: 12,
    marginLeft: 0,
    padding: "6%",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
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
