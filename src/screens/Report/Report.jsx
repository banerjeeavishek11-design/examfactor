import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect } from "react";
import { Divider, Badge, Provider, DataTable } from "react-native-paper";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useRoute } from "@react-navigation/native";
import { Reportcharts } from "../../components";
import { formatSecond2 } from "../../utils/date-time-utility";
import TopicWiseTable from "./TopicWiseTable";
import { getViewReportByAssessmentSubmitId } from "../../services/studentService";
import { notifyMessage } from "../../utils/error-toast-API";

const Report = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  // const {timeSpentForEachQuestion } = useRoute().params;
  const { totalTime,getSubmittedData } = useRoute().params || {};
  const [isLoading, setIsLoading] = useState(true);

  const viewReportDetails = useSelector(
    (state) => state.viewReportData.viewReportContainer
  );

  // console.log("view reports data", viewReportDetails);

  const [buttons, setButtons] = useState([
    { id: 1, text: "All", active: true },
    { id: 2, text: "Mathematics", active: false },
  ]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  // const getReportDetails = async () => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   let sumbmitId = getSubmittedData.id;
  //   await getViewReportByAssessmentSubmitId(accessToken, sumbmitId)
  //     .then((res) => {
  //       console.log("report screen", res.data);
  //     })
  //     .catch((error) => {
  //       setIsLoading(false);
  //       Alert.alert(error.message, "showing error");
  //       console.log("errorgetingfromfimishtest", error);
  //       if (error.response.status === 401) {
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: "Login" }],
  //         });
  //         AsyncStorage.removeItem("accessToken");
  //         notifyMessage("Token Expired");
  //       } else {
  //         notifyMessage("Something went wrong while submitting");
  //       }
  //     });
  // };

  const leaderboardData = [
    { name: "Rahul K.", rank: "1" },
    { name: "Sanya M.", rank: "2" },
    { name: "John D.", rank: "3" },
    { name: "Emma W.", rank: "4" },
    { name: "Michael S.", rank: "5" },
    { name: "Michael S.", rank: "6" },
    { name: "Michael S.", rank: "7" },
    { name: "Michael S.", rank: "8" },
    { name: "Michael S.", rank: "9" },
    { name: "Michael S.", rank: "10" },
    { name: "Michael S.", rank: "11" },
    { name: "Michael S.", rank: "12" },
    { name: "Michael S.", rank: "13" },
    { name: "Michael S.", rank: "14" },
    { name: "Michael S.", rank: "15" },
    // Add more data as needed
  ];

  const displayedData = leaderboardData.slice(0, 5); // Get the first 5 items

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  // const goToLeaderBoardScreen = () => {
  //   // navigation.navigate('LeaderboardScreen')
  //   navigation.navigate("LeaderboardScreen", {
  //     leaderboardData: leaderboardData,
  //   });
  // };

  const goToLandingAssessment = () => {
    navigation.goBack();
  };

  const goToChapterwisePreparationScreen = () => {
    navigation.navigate("ChapterwisePreparationScreen");
  };

  const goToSolutionScreen = () => {
    navigation.navigate("SolutionScreen");
  };

  const findTimePercent = (seconds) => {
    return Math.floor((seconds / (totalTime * 60)) * 100);
  };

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
        <ScrollView>
          <View style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}>
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <TouchableOpacity onPress={goToLandingAssessment}>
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
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightLarge,
                {
                  color: Colors.white,
                  marginTop: "2%",
                  opacity: Opacity.opacity,
                },
              ]}
            >
              Report: {viewReportDetails?.assessmentName || "-"}
            </Text>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View style={[Layout.row, { marginTop: "2%" }]}>
                {buttons.map((button) => (
                  <TouchableOpacity
                    key={button.id}
                    style={[
                      styles.button,
                      button.active && styles.activeButton,
                    ]}
                    onPress={() => {
                      handleButtonPress(button.id);
                    }}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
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
                Layout.fullWidth,
                Layout.autoHeight,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                },
              ]}
            >
              <Reportcharts />
              <Divider style={{ marginTop: "0%" }} />
              <View>
                <TouchableOpacity
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                  ]}
                  onPress={goToSolutionScreen}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      {
                        color: Colors.buttonTextColor,
                        paddingLeft: "3%",
                        marginTop: "3%",
                      },
                    ]}
                  >
                    VIEW SOLUTION
                  </Text>
                  <AntDesign
                    name="arrowright"
                    size={20}
                    style={{
                      paddingRight: "3%",
                      color: Colors.buttonBackgroundColor,
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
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
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginRight: "5%",
                    opacity: Opacity.opacity,
                  }}
                  source={Images.report.score}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Score
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {viewReportDetails?.score || "-"} /
                    {viewReportDetails?.fullMark || "-"}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "5%" }} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "5%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.report.accuracy}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Accuracy
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {viewReportDetails?.accuracy || "-"}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "5%" }} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "5%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.report.rank}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Rank
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {"-"}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "5%" }} />

              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "5%" },
                ]}
              >
                <Image
                  style={{
                    width: 20,
                    height: 20,
                    marginRight: "5%",
                    opacity: Opacity.opacity,
                  }}
                  source={Images.report.percentage}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Percentage
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {Math.round(viewReportDetails?.percentage) || "-"}%
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "5%" }} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "5%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.report.percentile}
                  resizeMode={"contain"}
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Percentile
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {viewReportDetails?.percentile || "-"}
                  </Text>
                </View>
              </View>
            </View>
            {/* Score Comparison Section */}
            <View>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  {
                    color: Colors.white,
                    marginTop: "8%",
                    opacity: Opacity.opacity,
                  },
                ]}
              >
                THIS TIME VS LAST TIME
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
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    Score
                  </Text>
                  <View
                    style={{
                      marginVertical: 5,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        This Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <View
                          style={{
                            width: viewReportDetails.percentage + "%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.correctAnswerColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        {viewReportDetails.score}/{viewReportDetails.fullMark}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                        marginTop: 5,
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        Last Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <View
                          style={{
                            width: 0 + "%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor:
                              Colors.progresJourneyCardBorderColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        0/{viewReportDetails.fullMark}
                      </Text>
                    </View>
                  </View>
                </View>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginTop: 20 },
                    ]}
                  >
                    Percentage
                  </Text>
                  <View
                    style={{
                      marginVertical: 5,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        This Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <View
                          style={{
                            width: viewReportDetails.percentage + "%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.correctAnswerColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        {Math.round(viewReportDetails.percentage)}%
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                        marginTop: 5,
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        Last Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <View
                          style={{
                            width: 0 + "%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor:
                              Colors.progresJourneyCardBorderColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        0%
                      </Text>
                    </View>
                  </View>
                </View>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white, marginTop: 20 },
                    ]}
                  >
                    Time Spent
                  </Text>
                  <View
                    style={{
                      marginVertical: 5,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        This Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                          overflow: "hidden",
                        }}
                      >
                        <View
                          style={{
                            width:
                              findTimePercent(viewReportDetails.timeSpent) +
                              "%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor: Colors.correctAnswerColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        {formatSecond2(viewReportDetails.timeSpent)}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        width: "100%",
                        marginTop: 5,
                      }}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            opacity: Opacity.opacity,
                            marginRight: 10,
                          },
                        ]}
                      >
                        Last Time
                      </Text>
                      <View
                        style={{
                          width: "70%",
                          height: 6,
                          borderRadius: 6,
                          backgroundColor: Colors.white,
                        }}
                      >
                        <View
                          style={{
                            width: "0%",
                            height: 6,
                            borderRadius: 6,
                            backgroundColor:
                              Colors.progresJourneyCardBorderColor,
                          }}
                        ></View>
                      </View>
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            marginLeft: 5,
                          },
                        ]}
                      >
                        0s
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* topic wise analysis  */}
            <TopicWiseTable
              assessmentStats={viewReportDetails.assessmentTopicWiseReports}
            />
            <>
              {/* <Text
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
              CHAPTER-WISE REPORT
            </Text> */}
              {/* <View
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
              <View style={[Layout.row]}>
                <AntDesign name="star" color={"#FFAB48"} size={19} />
                <View style={{ width: "80%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginLeft: "4%" },
                    ]}
                  >
                    We have identified{" "}
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.progresJourneyCardBorderColor },
                      ]}
                    >
                      2 Chapters that you should definitely practice
                    </Text>
                  </Text>
                  <TouchableOpacity
                    style={{ marginLeft: "4%", marginTop: "3%" }}
                    onPress={goToChapterwisePreparationScreen}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        { color: Colors.buttonTextColor },
                      ]}
                    >
                      PRACTISE CHAPTER WISE
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View> */}
              {/* <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                { marginTop: "5%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  Fonts.textUppercase,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                LEADERBOARD
              </Text>
              <TouchableOpacity onPress={goToLeaderBoardScreen}>
                <View
                  style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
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
            </View> */}
              {/* <View style={styles.content}>
              <View style={styles.header}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Avishek
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  (your rank) 1
                </Text>
              </View>
              {displayedData.map((item, index) => (
                <View
                  key={index}
                  style={[
                    styles.row,
                    index % 2 === 0 ? styles.evenRow : styles.oddRow,
                    index === displayedData.length - 1 && styles.lastRow,
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.textGray },
                    ]}
                  >
                    {item.name}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.textGray },
                    ]}
                  >
                    {item.rank}
                  </Text>
                </View>
              ))}
            </View> */}
            </>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default Report;

const styles = StyleSheet.create({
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
    color: Colors.streakTextColor,
  },
  activeButtonText: {
    color: "#27D4FA",
  },
  content: {
    borderRadius: 14,
    marginTop: "5%",
  },
  header: {
    backgroundColor: "#2C2C39",
    height: 45,
    borderRadius: 14,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 45,
    paddingHorizontal: 16,
  },
  headerRow: {
    // backgroundColor: '#2C3E50',
    // color: '#FFFFFF',
  },
  evenRow: {
    backgroundColor: "#222230",
  },
  oddRow: {
    backgroundColor: "#2C2C39",
  },
  lastRow: {
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});








// import {
//   StyleSheet,
//   Text,
//   View,
//   ScrollView,
//   Image,
//   ActivityIndicator,
//   Alert
// } from "react-native";
// import { TouchableOpacity } from "react-native-gesture-handler";
// import React, { useState, useEffect } from "react";
// import { Divider, Badge, Provider, DataTable } from "react-native-paper";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import { useSelector } from "react-redux";
// import { useNavigation } from "@react-navigation/native";
// import AntDesign from "react-native-vector-icons/AntDesign";
// import { useRoute } from "@react-navigation/native";
// import { Reportcharts } from "../../components";
// import { formatSecond2 } from "../../utils/date-time-utility";
// import TopicWiseTable from "./TopicWiseTable";
// import { getViewReportByAssessmentSubmitId } from "../../services/studentService";
// import { notifyMessage } from "../../utils/error-toast-API";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const Report = () => {
//   const { Layout, Images, Fonts } = useTheme();
//   const navigation = useNavigation();
//   // const {timeSpentForEachQuestion } = useRoute().params;
//   const { totalTime} = useRoute().params || {};
//   const [isLoading, setIsLoading] = useState(true);
//   const getSubmittedData = useSelector(
//     (state) => state.assessmentSubmitData.getAssessmentSubmitData
//   );
// console.log('getSubmittedData',getSubmittedData)

//   useEffect(() => {
//     getReportDetails();
//   }, []);

//   const [buttons, setButtons] = useState([
//     { id: 1, text: "All", active: true },
//     { id: 2, text: "Mathematics", active: false },
//   ]);

//   const getReportDetails = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     let sumbmitId = getSubmittedData?.id;
//     await getViewReportByAssessmentSubmitId(accessToken, sumbmitId)
//       .then((res) => {
//         console.log("report screen", res.data);
//       })
//       .catch((error) => {
//         setIsLoading(false);
//         Alert.alert(error.message, "showing error");
//         console.log("errorgetingfromfimishtest", error);
//         if (error.response.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//           notifyMessage("Token Expired");
//         } else {
//           notifyMessage("Something went wrong while submitting");
//         }
//       });
//   };

//   return (
//     <View style={[Layout.container]}>
//       {/* {isLoading ? ( */}
//       {/* <View style={styles.loader}>
//           <ActivityIndicator
//             size="large"
//             color={Colors.buttonBackgroundColor}
//           />
//         </View> */}
//       {/* ) : ( */}
//       <ScrollView>
//         <View style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}>
//           <View
//             style={[
//               Layout.display,
//               Layout.row,
//               Layout.justifyContentBetween,
//               Layout.alignItemsCenter,
//             ]}
//           >
//             <TouchableOpacity onPress={() => navigation.goBack()}>
//               <View
//                 style={[
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   { display: "flex" },
//                 ]}
//               >
//                 <Image
//                   style={{
//                     width: 7,
//                     height: 11,
//                     tintColor: Colors.streakTextColor,
//                     top: -1,
//                   }}
//                   source={Images.header.backArrow}
//                   resizeMode={"contain"}
//                 />
//                 <Text
//                   style={[
//                     Fonts.fontSizeExtraSmall,
//                     Fonts.fontWeightLarge,
//                     { color: Colors.streakTextColor, marginLeft: "10%" },
//                   ]}
//                 >
//                   Back
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//           <Text
//             style={[
//               Fonts.fontSizeRegular,
//               Fonts.fontWeightLarge,
//               {
//                 color: Colors.white,
//                 marginTop: "2%",
//                 opacity: Opacity.opacity,
//               },
//             ]}
//           >
//             {/* Report: {viewReportDetails?.assessmentName || "-"} */}
//           </Text>
//           {/* <ScrollView
//               horizontal={true}
//               showsHorizontalScrollIndicator={false}
//             >
//               <View style={[Layout.row, { marginTop: "2%" }]}>
//                 {buttons.map((button) => (
//                   <TouchableOpacity
//                     key={button.id}
//                     style={[
//                       styles.button,
//                       button.active && styles.activeButton,
//                     ]}
//                     onPress={() => {
//                       // handleButtonPress(button.id);
//                     }}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         styles.buttonText,
//                         button.active && styles.activeButtonText,
//                       ]}
//                     >
//                       {button.text}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>
//             </ScrollView> */}
//           {/* <View
//               style={[
//                 Layout.fullWidth,
//                 Layout.autoHeight,
//                 Layout.paddingForCard,
//                 {
//                   backgroundColor: Colors.CardBackgroundColor,
//                   borderRadius: 14,
//                   marginTop: "5%",
//                 },
//               ]}
//             >
//               <Reportcharts />
//               <Divider style={{ marginTop: "0%" }} />
//               <View>
//                 <TouchableOpacity
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.alignItemsCenter,
//                     Layout.justifyContentBetween,
//                   ]}
//                   // onPress={goToSolutionScreen}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightLarge,
//                       {
//                         color: Colors.buttonTextColor,
//                         paddingLeft: "3%",
//                         marginTop: "3%",
//                       },
//                     ]}
//                   >
//                     VIEW SOLUTION
//                   </Text>
//                   <AntDesign
//                     name="arrowright"
//                     size={20}
//                     style={{
//                       paddingRight: "3%",
//                       color: Colors.buttonBackgroundColor,
//                     }}
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View> */}
//           {/* <View
//               style={[
//                 Layout.fullWidth,
//                 Layout.paddingForCard,
//                 Layout.autoHeight,
//                 {
//                   backgroundColor: Colors.CardBackgroundColor,
//                   borderRadius: 14,
//                   marginTop: "5%",
//                 },
//               ]}
//             >
//               <View
//                 style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
//               >
//                 <Image
//                   style={{
//                     width: 20,
//                     height: 20,
//                     marginRight: "5%",
//                     opacity: Opacity.opacity,
//                   }}
//                   source={Images.report.score}
//                   resizeMode={"contain"}
//                 />
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.justifyContentBetween,
//                     { width: "88%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.white, opacity: Opacity.opacity },
//                     ]}
//                   >
//                     Score
//                   </Text>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightTiny,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {viewReportDetails?.score || "-"} /
//                     {viewReportDetails?.fullMark || "-"}
//                   </Text>
//                 </View>
//               </View>
//               <Divider style={{ marginTop: "5%" }} />

//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   { marginTop: "5%" },
//                 ]}
//               >
//                 <Image
//                   style={{ width: 20, height: 20, marginRight: "5%" }}
//                   source={Images.report.accuracy}
//                   resizeMode={"contain"}
//                 />
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.justifyContentBetween,
//                     { width: "88%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.white, opacity: Opacity.opacity },
//                     ]}
//                   >
//                     Accuracy
//                   </Text>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightTiny,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {viewReportDetails?.accuracy || "-"}
//                   </Text>
//                 </View>
//               </View>
//               <Divider style={{ marginTop: "5%" }} />

//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   { marginTop: "5%" },
//                 ]}
//               >
//                 <Image
//                   style={{ width: 20, height: 20, marginRight: "5%" }}
//                   source={Images.report.rank}
//                   resizeMode={"contain"}
//                 />
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.justifyContentBetween,
//                     { width: "88%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.white, opacity: Opacity.opacity },
//                     ]}
//                   >
//                     Rank
//                   </Text>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightTiny,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {"-"}
//                   </Text>
//                 </View>
//               </View>
//               <Divider style={{ marginTop: "5%" }} />

//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   { marginTop: "5%" },
//                 ]}
//               >
//                 <Image
//                   style={{
//                     width: 20,
//                     height: 20,
//                     marginRight: "5%",
//                     opacity: Opacity.opacity,
//                   }}
//                   source={Images.report.percentage}
//                   resizeMode={"contain"}
//                 />
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.justifyContentBetween,
//                     { width: "88%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.white, opacity: Opacity.opacity },
//                     ]}
//                   >
//                     Percentage
//                   </Text>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightTiny,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {Math.round(viewReportDetails?.percentage) || "-"}%
//                   </Text>
//                 </View>
//               </View>
//               <Divider style={{ marginTop: "5%" }} />
//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.alignItemsCenter,
//                   { marginTop: "5%" },
//                 ]}
//               >
//                 <Image
//                   style={{ width: 20, height: 20, marginRight: "5%" }}
//                   source={Images.report.percentile}
//                   resizeMode={"contain"}
//                 />
//                 <View
//                   style={[
//                     Layout.display,
//                     Layout.row,
//                     Layout.justifyContentBetween,
//                     { width: "88%" },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.white, opacity: Opacity.opacity },
//                     ]}
//                   >
//                     Percentile
//                   </Text>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightTiny,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     {viewReportDetails?.percentile || "-"}
//                   </Text>
//                 </View>
//               </View>
//             </View> */}
//           {/* Score Comparison Section */}
//           <View>
//             <Text
//               style={[
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightLarge,
//                 {
//                   color: Colors.white,
//                   marginTop: "8%",
//                   opacity: Opacity.opacity,
//                 },
//               ]}
//             >
//               THIS TIME VS LAST TIME
//             </Text>
//             {/* <View
//                 style={[
//                   Layout.fullWidth,
//                   Layout.paddingForCard,
//                   Layout.autoHeight,
//                   {
//                     backgroundColor: Colors.CardBackgroundColor,
//                     borderRadius: 14,
//                     marginTop: "3%",
//                   },
//                 ]}
//               >
//                 <View>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightLarge,
//                       { color: Colors.white },
//                     ]}
//                   >
//                     Score
//                   </Text>
//                   <View
//                     style={{
//                       marginVertical: 5,
//                     }}
//                   >
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         This Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                         }}
//                       >
//                         <View
//                           style={{
//                             width: viewReportDetails.percentage + "%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor: Colors.correctAnswerColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         {viewReportDetails.score}/{viewReportDetails.fullMark}
//                       </Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                         marginTop: 5,
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         Last Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                         }}
//                       >
//                         <View
//                           style={{
//                             width: 0 + "%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor:
//                               Colors.progresJourneyCardBorderColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         0/{viewReportDetails.fullMark}
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//                 <View>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightLarge,
//                       { color: Colors.white, marginTop: 20 },
//                     ]}
//                   >
//                     Percentage
//                   </Text>
//                   <View
//                     style={{
//                       marginVertical: 5,
//                     }}
//                   >
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         This Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                         }}
//                       >
//                         <View
//                           style={{
//                             width: viewReportDetails.percentage + "%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor: Colors.correctAnswerColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         {Math.round(viewReportDetails.percentage)}%
//                       </Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                         marginTop: 5,
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         Last Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                         }}
//                       >
//                         <View
//                           style={{
//                             width: 0 + "%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor:
//                               Colors.progresJourneyCardBorderColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         0%
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//                 <View>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightLarge,
//                       { color: Colors.white, marginTop: 20 },
//                     ]}
//                   >
//                     Time Spent
//                   </Text>
//                   <View
//                     style={{
//                       marginVertical: 5,
//                     }}
//                   >
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         This Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                           overflow: "hidden",
//                         }}
//                       >
//                         <View
//                           style={{
//                             width:
//                               findTimePercent(viewReportDetails.timeSpent) +
//                               "%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor: Colors.correctAnswerColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         {formatSecond2(viewReportDetails.timeSpent)}
//                       </Text>
//                     </View>
//                     <View
//                       style={{
//                         flexDirection: "row",
//                         alignItems: "center",
//                         width: "100%",
//                         marginTop: 5,
//                       }}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             opacity: Opacity.opacity,
//                             marginRight: 10,
//                           },
//                         ]}
//                       >
//                         Last Time
//                       </Text>
//                       <View
//                         style={{
//                           width: "70%",
//                           height: 6,
//                           borderRadius: 6,
//                           backgroundColor: Colors.white,
//                         }}
//                       >
//                         <View
//                           style={{
//                             width: "0%",
//                             height: 6,
//                             borderRadius: 6,
//                             backgroundColor:
//                               Colors.progresJourneyCardBorderColor,
//                           }}
//                         ></View>
//                       </View>
//                       <Text
//                         style={[
//                           Fonts.fontSizeSmall,
//                           Fonts.fontWeightSmall,
//                           {
//                             color: Colors.white,
//                             marginLeft: 5,
//                           },
//                         ]}
//                       >
//                         0s
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//               </View> */}
//           </View>
//         </View>
//       </ScrollView>
//       {/* )} */}
//     </View>
//   );
// };

// export default Report;

// const styles = StyleSheet.create({
//   button: {
//     height: 42,
//     borderRadius: 12,
//     backgroundColor: "#22222F",
//     paddingLeft: 20,
//     paddingRight: 20,
//     alignItems: "center",
//     justifyContent: "center",
//     margin: 6,
//     borderWidth: 1,
//     borderColor: "#22222F",
//   },
//   activeButton: {
//     borderColor: "#27D4FA",
//   },
//   buttonText: {
//     color: Colors.streakTextColor,
//   },
//   activeButtonText: {
//     color: "#27D4FA",
//   },
//   content: {
//     borderRadius: 14,
//     marginTop: "5%",
//   },
//   header: {
//     backgroundColor: "#2C2C39",
//     height: 45,
//     borderRadius: 14,
//     borderBottomLeftRadius: 0,
//     borderBottomRightRadius: 0,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 16,
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     height: 45,
//     paddingHorizontal: 16,
//   },
//   evenRow: {
//     backgroundColor: "#222230",
//   },
//   oddRow: {
//     backgroundColor: "#2C2C39",
//   },
//   lastRow: {
//     borderBottomLeftRadius: 14,
//     borderBottomRightRadius: 14,
//   },
//   loader: {
//     minHeight: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });
