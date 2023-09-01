import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  Dimensions,
} from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { Badge } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { PrimaryGradient } from "../../components";

const data = [
  { id: 1, text: "This assessment consists of 50 questions and 5 sections." },
  {
    id: 2,
    text: "Each of 4 section consists of total of questions reSpectively. ",
  },
  {
    id: 3,
    text: "Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.",
  },
  { id: 4, text: "No Negative marking" },
  { id: 5, text: "All questions are of different type" },
  { id: 6, text: "All answers will be autosaved" },
];

const windowWidth = Dimensions.get("window").width;

const Instructions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [coinCount, setCoinCount] = useState(200);
  const navigation = useNavigation();

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: "flex", flex: 1 }]}>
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
          <Image
            style={{ width: "100%", height: 210, marginTop: "3%" }}
            source={Images.practiceJourney.neoInstructions}
            resizeMode={"contain"}
          />

          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              { color: Colors.white, marginTop: "5%" },
            ]}
          >
            Ch 1: Electric Flux
          </Text>
          <ScrollView>
            <View
              style={[
                Layout.fullWidth,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  padding: 20,
                  paddingTop: 10,
                  borderRadius: 16,
                  marginTop: 10,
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
                Read the instruction carefully before attempting the questions
              </Text>
              <View style={{ marginLeft: "2%" }}>
                {data.map((ele, index) => (
                  <View key={index}>
                    <View
                      style={{ flexDirection: "row", alignItems: "flex-start" }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginRight: "2%" },
                        ]}
                      >
                        {index}.
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white },
                        ]}
                      >
                        {ele.text}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        <View style={[styles.footerContainer]}>
          <TouchableOpacity
            onPress={() => navigation.navigate("DiagnosticAssessment")}
          >
            <PrimaryGradient
              styleProp={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
                { width: windowWidth - 32 },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                START JOURNEY
              </Text>
            </PrimaryGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Instructions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  enrollBtn: {
    // width: '100%',
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: "4%",
    paddingRight: "4%",
    paddingBottom: "3%",
  },
  gradientBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
});
