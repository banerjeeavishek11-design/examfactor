import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import {
  Concentrix,
  Progressbar,
  SubjectPreparednessCard,
} from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  subjectPreparednessList,
  subjectInsightDetails,
} from "../../services/subjectPreparednessService";
import { bookMarkedQuestionsList } from "../../services/bookmarkService";
import { mySubjectInsightDetails } from "../../services/mySubjectInsightsService";

const SubjectInsights = () => {
  const progressPercentage = 60;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const route = useRoute();
  // const { subjectData } = route.params;
  const [subjectData, setSubjectData] = React.useState([]);
  const [getSubjectDetailsAfterClick, setGetSubjectDetailsAfterClick] =
    useState();
  const [selectedSubject, setSelectedSubject] = useState(subjectData[0]);
  const [selectSubjectInsightDetails, setSelectSubjectInsightDetails] =
    useState();
  const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] =
    useState();
  const [isLoading, setIsLoading] = useState(true);
  const [mySubjectInsight, setMySubjectInsight] = useState();

  useEffect(() => {
    goToSubjectInsightsScreen();
    // getSubjectInsightsDetails();
  }, []);

  useEffect(() => {
    handleButtonPress(subjectData[0]);
  }, [subjectData]);

  const backToHomeScreen = () => {
    navigation.goBack();
  };

  const goToSubjectInsightsScreen = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    await subjectPreparednessList(accessToken)
      .then((res) => {
        let displaySequenceData = res.data.sort(
          (a, b) => a.displaySequence - b.displaySequence
        );
        setSubjectData(displaySequenceData);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(true);
        console.log("SubjectInsightserror", error);
      });
  };

  const handleButtonPress = (subject, index) => {
    setGetSubjectDetailsAfterClick(subject);
    setSelectedSubject(subject);
    getSubjectInsightsDetails(subject?.subjectCode);
    getBookmarkQuestions(subject?.subjectCode);
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  // console.log("selectedSubject", selectedSubject);

  const getSubjectInsightsDetails = async (subjectCode) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await subjectInsightDetails(accessToken, subjectCode)
      .then((res) => {
        // console.log("resfromsubjectinsightdetails", res.data);
        setSelectSubjectInsightDetails(res.data);
      })
      .catch((error) => {
        console.log("SubjectInsightserror", error);
      });
  };

  const formattedAccuracy =
    selectSubjectInsightDetails?.accuracyPercentage.toFixed(2);

  const goToNEOInsightsScreen = () => {
    navigation.navigate("NEOInsights");
  };
  const goToAssessmentInsightsScreen = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken")
    await mySubjectInsightDetails(accessToken, selectedSubject?.subjectCode)
      .then((res) => {
        console.log('cxcxcxc',res.data);
        setMySubjectInsight(res.data);
        navigation.navigate("AssessmentInsights",{mySubjectInsight:res.data});
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  const getBookmarkQuestions = async (subjectCode) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await bookMarkedQuestionsList(accessToken, subjectCode)
      .then((res) => {
        // console.log("datafrombookmarkquestion",res.data.content);
        setAllBookmarkedQuestionsDetails(res.data.content);
      })
      .catch((error) => {
        console.log("errorfrombookmarkquestion", error);
      });
  };

  const goToBookMarkQuestionscreen = () => {
    navigation.navigate("BookmarkedQuestions", {
      allBookmarkedQuestionsDetails,
    });
  };
  // const getBookmarkQuestions = async (subjectCode) => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   await bookMarkedQuestionsList(accessToken,subjectCode)
  //     .then((res) => {
  //       console.log("datafrombookmarkquestion",res.data.content);
  //       setAllBookmarkedQuestionsDetails(res.data.content)
  //         navigation.navigate("BookmarkedQuestions",{allBookmarkedQuestionsDetails})
  //     })
  //     .catch((error) => {
  //       console.log("errorfrombookmarkquestion", error);
  //     });
  // };

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View>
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
                    Back
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: "0%" }]}>
            <ScrollView
              ref={scrollViewRef}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View style={[Layout.row]}>
                {subjectData.map((subject, i) => {
                  const isSelected = subject === selectedSubject;
                  return (
                    <TouchableOpacity
                      key={i}
                      style={[
                        styles.button,
                        isSelected && { borderColor: Colors.buttonBorderColor },
                      ]}
                      onPress={() => {
                        handleButtonPress(subject, i);
                      }}
                    >
                      <Text
                        style={[
                          styles.buttonText,
                          isSelected && { color: Colors.buttonBorderColor },
                        ]}
                      >
                        {subject.subject}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>

          <ScrollView>
            <View style={[Layout.paddingForFullScreen]}>
              {/* <View
            style={[
              styles.subjectAchiveScoreView,
              Layout.fullWidth,
              { height: 300 },
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeLarge,
                Fonts.fontSizeExtraSmall,
                { color: Colors.white, marginTop: "5%" },
              ]}
            >
              {getSubjectDetailsAfterClick?.subject || ""}
            </Text>
            <View style={{ marginTop: "3%" }}>
              <Concentrix
                scorePercentage={
                  getSubjectDetailsAfterClick?.achievableScore || "0"
                }
              />
            </View>
            <Progressbar
              percentage={
                getSubjectDetailsAfterClick?.completionPercentage || "0"
              }
            />
            <TouchableOpacity style={{ top: "-100%" }}>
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
          </View> */}

              <SubjectPreparednessCard item={getSubjectDetailsAfterClick} />

              {/* <View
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
          </View> */}
              {/* <View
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
          </View> */}
              {/* <View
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
                    top: 2,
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
          </View> */}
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
                  TEST INSIGHTS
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
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    padding: "4%",
                  },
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
                    {selectSubjectInsightDetails?.noOfTestsTaken || "-"}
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
                    {formattedAccuracy || "-"}%
                  </Text>
                </View>
              </View>
              <CommonButton
                title={`See bookmarked questions (${allBookmarkedQuestionsDetails?.length})`}
                // subTitle={ele.subTitle}
                icon={
                  <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
                }
                titleColor={Colors.white}
                onPress={goToBookMarkQuestionscreen}
                // subTitleColor={Colors.buttonTextColor}
              />
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default SubjectInsights;

const styles = StyleSheet.create({
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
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
