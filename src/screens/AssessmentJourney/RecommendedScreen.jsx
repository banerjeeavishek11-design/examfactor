import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useSelector } from "react-redux";

const Assessments = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const getProductDataFromReduxForProduct = useSelector(
    (state) => state.productData.productsDataContainer
  );
  console.log(getProductDataFromReduxForProduct)
  const [buttons, setButtons] = useState([
    { id: 1, text: "All", active: true },
    { id: 3, text: "Physics", active: false },
    { id: 4, text: "Mathematics", active: false },
    { id: 5, text: "Chemistry", active: false },
  ]);

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  const backToLandingAssessmentScreen = () => {
    // navigation.navigate('LandingAssessment')
    navigation.goBack();
  };
  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate("ProductInfositeBeforeEnroll", { productId });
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
              Recommended
            </Text>
          </View>
        </TouchableOpacity>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={[Layout.row, { marginTop: "2%", marginBottom: "2%" }]}>
            {buttons.map((button) => (
              <TouchableOpacity
                key={button.id}
                style={[
                  styles.button,
                  button.active && { borderColor: Colors.buttonTextColor },
                ]}
                onPress={() => handleButtonPress(button.id)}
              >
                <Text
                  style={[
                    { color: Colors.streakTextColor },
                    button.active && { color: Colors.buttonTextColor },
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                  ]}
                >
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <ScrollView style={{ marginTop: "5%" }}>
          {getProductDataFromReduxForProduct.map((ele, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.card, Layout.fullWidth, Layout.paddingForCard]}
              onPress={() =>
                gotoProductInfositeBeforeEnrollScreen(ele.id)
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
                      { color: Colors.streakTextColor, marginTop: "4%" },
                    ]}
                  >
                    {ele.studentTenure} months
                  </Text>
                  <View style={[Layout.rowHCenter, { marginTop: "6%" }]}>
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
                        style={[styles.text, { left: 3, color: "#FEE98D" }]}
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
                        {Math.floor(ele.totalPrice)}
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
                        ₹{Math.floor(ele.totalPrice)}
                      </Text>
                    </View>
                  </View>
                </View>
                <Image source={{ uri: ele.imageUrl }} style={styles.image} />
              </View>
            </TouchableOpacity>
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
    height: 52,
    borderRadius: 12,
    backgroundColor: Colors.coinScreenCardColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    borderWidth: 1,
    borderColor: Colors.coinScreenCardColor,
  },
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 16,
    height: 124,
    margin: 6,
    marginLeft: 0,
    padding: "6%",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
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
