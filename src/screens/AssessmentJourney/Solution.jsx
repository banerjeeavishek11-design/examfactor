import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
// import { TouchableOpacity } from "react-native-gesture-handler";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Entypo from "react-native-vector-icons/Entypo";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Divider } from "react-native-paper";
import {
  QuestionGridBottomSheet,
  BookmarkAndReportBottomSheet,
} from "../../components";

const Solution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);

  const [buttons, setButtons] = useState([
    { id: 1, text: "Correct", active: true },
    { id: 2, text: "Incorrect", active: false },
    { id: 3, text: "Not attempted", active: false },
    { id: 4, text: "Section 3", active: false },
    { id: 5, text: "Section 4", active: false },
  ]);

  const [stepButtons, setStepButtons] = useState([
    { id: 1, text: "Step 1", active: true },
    { id: 2, text: "Step 2", active: false },
    { id: 3, text: "Step 3", active: false },
  ]);

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  const handleStepButtonPress = (id) => {
    setStepButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  return (
    <View style={[Layout.container]}>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
            ]}
          >
            <TouchableOpacity onPress={() => navigation.goBack()}>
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
                    { color: Colors.streakTextColor, marginLeft: "10%" },
                  ]}
                >
                  Solutions
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: "1%" }]}>
              {buttons.map((button, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.button, button.active && styles.activeButton]}
                  onPress={() => {
                    handleButtonPress(button.id);
                  }}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      button.active && styles.activeButtonText,
                    ]}
                  >
                    {button.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View
            style={[
              Layout.row,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              { marginTop: "5%" },
            ]}
          >
            <TouchableOpacity onPress={() => setQuestionGridBottomSheet(true)}>
              <View style={[Layout.row]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: "#27D4FA" },
                  ]}
                >
                  Section 1 - Question 7/50
                </Text>
                <FontAwesome
                  name="angle-down"
                  color={"#27D4FA"}
                  size={20}
                  style={{ marginLeft: "3%", top: "-2%" }}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setbookmarkAndReportBottomSheet(true)}
            >
              <Entypo name="dots-three-vertical" color={"#FFFFFF"} size={20} />
            </TouchableOpacity>
          </View>
          <View style={[Layout.row, { margin: 12, marginLeft: 0 }]}>
            <View
              style={[
                Layout.alignItemsCenter,
                {
                  width: "22%",
                  height: 25,
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  borderRadius: 8,
                  padding: 5,
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                + 2 marks
              </Text>
            </View>
            <View
              style={[
                Layout.alignItemsCenter,
                {
                  width: "22%",
                  height: 25,
                  backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                  borderRadius: 8,
                  padding: 3,
                  marginLeft: "2%",
                },
              ]}
            >
              <Text style={{ color: "white" }}>- 1 marks</Text>
            </View>
          </View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              { color: Colors.white },
            ]}
          >
            A block of mass 2 kg is moving with a speed of 5 m/s on a
            frictionless surface. It collides with a stationary block of mass 3
            kg. After the collision, the two blocks stick together. What is
            their common velocity after the collision?
          </Text>
          <TouchableOpacity>
            <View
              style={[
                Layout.display,
                Layout.fullWidth,
                Layout.row,
                Layout.alignItemsCenter,
                styles.SectionStyle,
                {
                  marginTop: "5%",
                  borderColor: Colors.progressbarBackgroundColor,
                },
              ]}
            >
              <View style={[Layout.row, { width: "89%" }]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, paddingLeft: "5%" },
                  ]}
                >
                  D
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, marginLeft: "3%" },
                  ]}
                >
                  None of the above
                </Text>
              </View>
              {/* <TouchableOpacity >
                                <Image
                                    style={{ width: 22, height: 25, color: Colors.progressbarBackgroundColor }}
                                    source={Images.report.cross}
                                    resizeMode={'contain'}
                                />
                            </TouchableOpacity> */}
            </View>
          </TouchableOpacity>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: "5%",
              },
            ]}
          >
            <Text style={[{ color: Colors.progressbarBackgroundColor }]}>
              Your answer is incorrect
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightTiny,
                {
                  color: Colors.white,
                  textAlign: "left",
                  marginTop: "2%",
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Unit of electric charge in the metre-kilogram-second-ampere
              system, the basis of the SI system of physical units.{" "}
            </Text>
          </View>
          <TouchableOpacity>
            <View
              style={[
                Layout.display,
                Layout.fullWidth,
                Layout.row,
                Layout.alignItemsCenter,
                styles.SectionStyle,
                {
                  marginTop: "5%",
                  borderColor: Colors.memberTookTestTextColor,
                },
              ]}
            >
              <View style={[Layout.row, { width: "89%" }]}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, paddingLeft: "5%" },
                  ]}
                >
                  B
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, marginLeft: "3%" },
                  ]}
                >
                  Electric dipole
                </Text>
              </View>
              {/* <TouchableOpacity>
                                <Image
                                    style={{ width: 22, height: 25, color: Colors.progressbarBackgroundColor }}
                                    source={Images.report.tick}
                                    resizeMode={'contain'}
                                />
                            </TouchableOpacity> */}
            </View>
          </TouchableOpacity>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: "5%",
                opacity: Opacity.opacity,
              },
            ]}
          >
            INSIGHTS
          </Text>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: "5%",
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Difficulty Level
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Easy
              </Text>
            </View>
            <Divider style={{ marginTop: "4%" }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "4%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Total user attempts
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                45
              </Text>
            </View>
            <Divider style={{ marginTop: "4%" }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "4%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Got it right
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                67%
              </Text>
            </View>
            <Divider style={{ marginTop: "4%" }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "4%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Time spent
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                1 min 10 secs
              </Text>
            </View>
          </View>
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: "5%",
                opacity: Opacity.opacity,
              },
            ]}
          >
            SOLUTION
          </Text>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: "3%",
              },
            ]}
          >
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View style={[Layout.row, { marginTop: "1%" }]}>
                {stepButtons.map((button, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.button2,
                      button.active && styles.activeButton,
                    ]}
                    onPress={() => {
                      handleStepButtonPress(button.id);
                    }}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        button.active && styles.activeButtonText,
                      ]}
                    >
                      {button.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white, marginTop: "3%" },
              ]}
            >
              Coulomb, unit of electric charge in the
              metre-kilogram-second-ampere system, the basis of the SI system of
              physical units. It is abbreviated as C. The coulomb is defined as
              the quantity of electricity transported in one second by a current
              of one ampere.
            </Text>
          </View>
        </View>
      </ScrollView>
      <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            styles.footerContainer,
          ]}
        >
          <TouchableOpacity
            style={[
              styles.previousAndNextBtn,
              Layout.alignItemsCenter,
              Layout.row,
              Layout.justifyContentCenter,
              { backgroundColor: Colors.categoryScreenbuttonBackgroundColor },
            ]}
          >
            <AntDesign name="arrowleft" color={"#27D4FA"} size={20} />
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightRegular,
                { color: Colors.buttonTextColor, marginLeft: "6%" },
              ]}
            >
              Previous
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.previousAndNextBtn,
              Layout.alignItemsCenter,
              Layout.row,
              Layout.justifyContentCenter,
              { backgroundColor: Colors.categoryScreenbuttonBackgroundColor },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightRegular,
                { color: Colors.buttonTextColor },
              ]}
            >
              Next
            </Text>
            <AntDesign
              name="arrowright"
              color={"#27D4FA"}
              size={20}
              style={{ marginLeft: "6%" }}
            />
          </TouchableOpacity>
        </View>
      </View>
      {/* <QuestionGridBottomSheet
        questionGridBottomSheet={questionGridBottomSheet}
        setQuestionGridBottomSheet={setQuestionGridBottomSheet}
      /> */}
      {/* <BookmarkAndReportBottomSheet
        bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
        setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
      /> */}
    </View>
  );
};

export default Solution;

const styles = StyleSheet.create({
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
  previousAndNextBtn: {
    width: "49%",
    height: 50,
    borderRadius: 9,
    marginTop: "5%",
    justifyContent: "center",
    alignItems: "center",
  },
  SectionStyle: {
    borderWidth: 1,
    height: 57,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
  },
  button2: {
    height: 42,
    borderRadius: 12,
    backgroundColor: "#22222F",
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: "white",
  },
});
