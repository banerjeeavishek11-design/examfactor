import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState } from "react";
import { Concentrix, Progressbar } from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import Feather from "react-native-vector-icons/Feather";

const SubjectInsights = () => {
  const progressPercentage = 60;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const [buttons, setButtons] = useState([
    { id: 1, text: "Physics", active: true },
    { id: 2, text: "Mathematics", active: false },
    { id: 3, text: "Chemistry", active: false },
    { id: 4, text: "English", active: false },
    { id: 5, text: "Biology", active: false },
  ]);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  const goToNEOInsightsScreen = () => {
    navigation.navigate("NEOInsights");
  };
  const goToAssessmentInsightsScreen = () => {
    navigation.navigate("AssessmentInsights");
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { display: "flex" },
          ]}
        >
          <TouchableOpacity onPress={backToHomeScreen}>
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
                  { color: Colors.streakTextColor, marginLeft: "10%" },
                ]}
              >
                Back
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={[Layout.row]}>
            {buttons.map((button) => (
              <TouchableOpacity
                key={button.id}
                style={[styles.button, button.active && styles.activeButton]}
                onPress={() => {
                  handleButtonPress(button.id);
                  // handleAnotherFunction(button.id);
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
      </View>

      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View
            style={[
              styles.subjectAchiveScoreView,
              Layout.fullWidth,
              { height: "272" },
            ]}
          >
            <View style={{ marginTop: "3%" }}>
              <Concentrix />
            </View>
            <Progressbar percentage={progressPercentage} />
            <TouchableOpacity style={{ top: "-85%" }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor },
                ]}
              >
                IMPROVE YOUR SCORE
              </Text>
            </TouchableOpacity>
          </View>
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
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              NEO INSIGHTS
            </Text>
            <TouchableOpacity onPress={goToNEOInsightsScreen}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor },
                ]}
              >
                SEE DETAILS
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={[
              styles.totalNoOfChaptersCard,
              Layout.fullWidth,
              Layout.autoHeight,
              { backgroundColor: Colors.CardBackgroundColor, padding: "4%" },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                {},
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Number of chapters covered
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                24
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Strong areas
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                18
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Weak areas
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                06
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.timeSpentCard,
              Layout.fullWidth,
              Layout.autoHeight,
              { backgroundColor: Colors.CardBackgroundColor, height: 200 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Time spent
            </Text>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Feather name="arrow-down" color={"#FFAB48"} size={18} />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  {
                    color: Colors.lastWeekProgressBarColor,
                    top: "2",
                    marginLeft: "1%",
                  },
                ]}
              >
                44% down from previous week
              </Text>
            </View>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                This week
              </Text>
              <View style={styles.timeLine1} />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, marginLeft: "3%" },
                ]}
              >
                2h 5m
              </Text>
            </View>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Last week
              </Text>
              <View style={styles.timeLine2} />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, marginLeft: "3%" },
                ]}
              >
                1h 50m
              </Text>
            </View>

            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                Others
              </Text>
              <View style={styles.timeLine3} />
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, marginLeft: "3%" },
                ]}
              >
                2h 15m
              </Text>
            </View>
          </View>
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
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              ASSESSMENT INSIGHTS
            </Text>
            <TouchableOpacity onPress={goToAssessmentInsightsScreen}>
              <Text
                style={[
                  Fonts.fontWeightTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.buttonTextColor },
                ]}
              >
                SEE DETAILS
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={[
              styles.assessmentInsightCard,
              Layout.fullWidth,
              Layout.autoHeight,
              { backgroundColor: Colors.CardBackgroundColor, padding: "4%" },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Number of test taken
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                24
              </Text>
            </View>
            <View style={styles.horizontalLine} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "3%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.tinyOpacity },
                ]}
              >
                Accuracy percentage
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                55%
              </Text>
            </View>
          </View>
          <CommonButton
            title={"See bookmarked questions (18)"}
            // subTitle={ele.subTitle}
            icon={<AntDesign name="arrowright" color={"#27D4FA"} size={20} />}
            titleColor={Colors.white}
            onPress={() => navigation.navigate("BookmarkedQuestions")}
            // subTitleColor={Colors.buttonTextColor}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default SubjectInsights;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 10,
    marginTop: 0,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonTextColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: Colors.buttonTextColor,
  },
  subjectAchiveScoreView: {
    backgroundColor: Colors.commonCardBackgroundColor,
    borderRadius: 12,
    alignItems: "center",
    paddingBottom: "5%",
  },
  totalNoOfChaptersCard: {
    borderRadius: 14,
    paddingBottom: "5%",
    marginTop: "3%",
  },
  horizontalLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#FFFFFF",
    marginTop: "3%",
  },
  timeSpentCard: {
    marginTop: "5%",
    borderRadius: 14,
    padding: "4%",
  },
  timeLine1: {
    width: "50%",
    height: 8,
    backgroundColor: Colors.thisWeekProgressbarColor,
    borderRadius: 6,
    marginLeft: "4%",
  },
  timeLine2: {
    width: "40%",
    height: 8,
    backgroundColor: Colors.lastWeekProgressBarColor,
    borderRadius: 6,
    marginLeft: "4%",
  },
  timeLine3: {
    width: "60%",
    height: 8,
    backgroundColor: Colors.othersProgressbarColor,
    borderRadius: 6,
    marginLeft: "11%",
  },
  assessmentInsightCard: {
    marginTop: "4%",
    borderRadius: 14,
  },
});
