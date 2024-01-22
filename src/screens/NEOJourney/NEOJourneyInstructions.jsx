import {
  StyleSheet,
  Text,
  View,
  // TouchableOpacity,
  Image,
} from "react-native";
import React, { useState } from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { ScrollView } from "react-native-gesture-handler";

const ScholarShipTestInstructionScreen = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { topic, estimatedTime, subjectId, chapterId, unitId } = route.params;

  const coinCount = useSelector((state) => state.coinStore.coinContainer);

  const handleStart = () => {
    navigation.navigate("DiagnosTicsAssessment", {
      subjectId: subjectId,
      chapterId: chapterId,
      unitId: unitId,
    });
  };

  return (
    <View style={styles.container}>
      <View style={[Layout.paddingForFullScreen]}>
        {/* <View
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
                  { display: 'flex' },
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
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '7%' },
                  ]}
                >
                  Back
                </Text>
              </View>
            </TouchableOpacity>
          </View> */}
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
                  { color: Colors.streakTextColor, marginLeft: "6%" },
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
            <TouchableOpacity
              onPress={() => goToCoinScreen(navigation.navigate("Coins"))}
            >
              <View style={[styles.coinContainer]}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{coinCount}</Text>
                </View>
                <Image
                  style={styles.icon}
                  source={Images.header.coin}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Image
              style={{
                width: "100%",
                height: 300,
                top: "3%",
              }}
              source={Images.scholarShipTest.scholarshipInstruction}
              resizeMode={"contain"}
            />
          </View>
          <View style={{ marginTop: "5%" }}>
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Topic: {topic}
              <Text style={{ color: Colors.buttonBackgroundColor }}>
                {/* {subjectName} */}
              </Text>
            </Text>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              GENERAL INSTRUCTIONS
            </Text>
          </View>

          <View
            style={[
              Layout.paddingForCard,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                top: "1%",
                height: "auto",
              },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Read the instruction carefully before attempting the questions.
            </Text>
            <View style={[Layout.rowHCenter, { marginTop: "2%" }]}>
              <Image
                style={{
                  width: 48,
                  height: 48,
                }}
                source={Images.scholarShipTest.estimitedTime}
                resizeMode={"contain"}
              />
              <View style={{ left: "30%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Estimated Time
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  {estimatedTime} minutes
                </Text>
              </View>
            </View>

            <View style={[Layout.rowHCenter, { marginTop: "5%" }]}>
              <Image
                style={{
                  width: 48,
                  height: 48,
                }}
                source={Images.scholarShipTest.type}
                resizeMode={"contain"}
              />
              <View style={{ left: "30%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Type
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
                  ]}
                >
                  {/* {scholarShipInstructionsDetails?.totalNoOfQuestions}{" "} */}
                  Multiple Choice Questions
                </Text>
              </View>
            </View>

            <View style={[Layout.rowHCenter, { marginTop: "5%" }]}>
              <Image
                style={{
                  width: 48,
                  height: 48,
                  bottom: "4%",
                }}
                source={Images.scholarShipTest.description}
                resizeMode={"contain"}
              />
              <View style={{ left: "20%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Description
                </Text>
                <View style={{ width: "90%", marginTop: "2%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightSmall,
                      { color: Colors.white },
                    ]}
                  >
                    Practice your stronger and weaker areas
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      <View style={[styles.footerContainer, Layout.paddingForFullScreen]}>
        <TouchableOpacity
          style={[
            styles.enrollBtn,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
            { backgroundColor: Colors.buttonBackgroundColor },
            // { width: windowWidth - 32 },
          ]}
          onPress={handleStart}
        >
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightLarge,
              { color: Colors.homeScreenSmallBtnText },
            ]}
          >
            Start Practice
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ScholarShipTestInstructionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  icon: {
    width: 38,
    height: 38,
    marginTop: "-12%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "5%",
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: "40%",
  },
  enrollBtn: {
    width: "100%",
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: Colors.screenBackgroundColor,
    // paddingBottom: 3,
  },
});
