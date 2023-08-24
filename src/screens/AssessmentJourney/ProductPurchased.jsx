import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const Assessments = ({ navigation }) => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const [buttons, setButtons] = useState([
    { id: 1, text: "All", active: true },
    { id: 2, text: "Bundle", active: false },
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
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={[Layout.row, { marginTop: "2%", marginBottom: "2%" }]}>
            {buttons.map((button) => (
              <TouchableOpacity
                key={button.id}
                style={[styles.button, button.active && styles.activeButton]}
                onPress={() => handleButtonPress(button.id)}
              >
                <Text
                  style={[
                    styles.buttonText,
                    button.active && styles.activeButtonText,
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
          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1%" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://cdn3.vectorstock.com/i/1000x1000/66/77/physics-round-blue-science-and-education-vector-21096677.jpg",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1%" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://t3.ftcdn.net/jpg/05/64/64/56/360_F_564645692_M04oH6vrCvKclPpl2kSLWbyotulQhewr.jpg",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://static.scientificamerican.com/blogs/cache/file/FE946D19-DD8A-4F50-968B5E142460AFCE_source.jpg?w=590&h=800&F34CBDA2-EC01-40A3-93FC20A458CC0C05",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1%" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://epi-rsc.rsc-cdn.org/globalassets/05-journals-books-databases/our-journals/00-journal-pages-heros/Chemical-Science-HERO.jpg?version=9e72b3c3",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1%" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://thumbs.dreamstime.com/b/medical-science-scientific-research-abstract-backdrop-62195483.jpg",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <View style={[styles.card, Layout.fullWidth, { height: "125" }]}>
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
                    2.1 Science - Thermodynamics
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.streakTextColor, marginTop: "2%" },
                    ]}
                  >
                    3 months
                  </Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      { marginTop: "1%" },
                    ]}
                  >
                    <Image
                      style={{ width: 14, height: 14, marginRight: "5%" }}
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
                        },
                      ]}
                    >
                      90
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, marginRight: "4%" },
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
                          marginLeft: "",
                        },
                      ]}
                    >
                      ₹90
                    </Text>
                  </View>
                </View>
                <Image
                  source={{
                    uri: "https://cdn5.vectorstock.com/i/1000x1000/61/89/chemistry-colorful-round-vector-12906189.jpg",
                  }}
                  style={styles.image}
                />
              </View>
            </View>
          </TouchableOpacity>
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
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 16,
    height: 100,
    margin: 12,
    marginLeft: 0,
    padding: "6%",
  },
  image: {
    width: 76,
    height: 66,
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
