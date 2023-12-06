import {
  StyleSheet,
  Text,
  View,
  // TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator
} from "react-native";
import React, { useState, useEffect } from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Entypo from "react-native-vector-icons/Entypo";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Divider } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector, useDispatch } from "react-redux";
import {
  QuestionGridBottomSheet,
  BookmarkAndReportBottomSheet,
} from "../../components";
import { testAllQuestionSolution } from "../../services/testViewSolutionService";
import { PrimaryGradient, MathJax } from "../../components";

const Solution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);
  const [
    currentQuestionIndexFromSolution,
    setCurrentQuestionIndexFromSolution,
  ] = useState(0);
  const [sectionQustions, setSectionQuestions] = useState();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [questionSolution, setQuestionsolution] = useState([]);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const mmlOptions = {
    styles: {
      "#formula": {
        color: "white",
        fontFamily: "Poppins-SemiBold",
        fontSize: 24,
        textAlign: "center",
      },
    },
    jax: ["input/MathML"],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: "transparent",
      fontFamily: "Poppins-SemiBold",
    },
  };

 useEffect(() => {
    // Simulate a 2-second loading delay
    const loaderTimeout = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Clear the timeout when the component unmounts or when loading is done
    return () => clearTimeout(loaderTimeout);
  }, []);

  const getSubmittedData = useSelector(
    (state) => state.assessmentSubmitData.getAssessmentSubmitData
  );

  let allANswersAfterSubmit = getSubmittedData.sections[sectionIndex].answers;
  console.log("allANswersAfterSubmit", allANswersAfterSubmit);
  const viewReportDetails = useSelector(
    (state) => state.viewReportData.viewReportContainer
  );

  console.log("viewReportDetailsfromsolution", viewReportDetails);

  const [questions, setQuestions] = useState(
    viewReportDetails.sections[sectionIndex].questions
  );

  const [buttons, setButtons] = useState([
    { id: 1, text: "All", active: true },
    { id: 2, text: "Correct", active: false },
    { id: 3, text: "Incorrect", active: false },
  ]);

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
  };

  // const getTestQuestionsSolution = async () => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   let getSolutionById = getSubmittedData.id;
  //   await testAllQuestionSolution(accessToken, getSolutionById)
  //     .then((res) => {
  //       setQuestionsolution(res.data);
  //       console.log("sectionQustions",questionSolution.sections)
  //     })
  //     .catch((error) => {
  //       console.log("errorFromSolution", error);
  //     });
  // };

  const getCurrentQuestionIndex = (i) => {
    setCurrentQuestionIndexFromSolution(i);
    setQuestionGridBottomSheet(false);
  };

  const allQuestionsContent = () => {
    const qcs = viewReportDetails.sections[sectionIndex].questions
      ? viewReportDetails.sections[sectionIndex].questions[
          currentQuestionIndexFromSolution
        ]?.questionContents
      : null;
    if (!qcs) return [];

    let questionparts = [];
    let currentQc = "";

    for (const qc of qcs) {
      if (qc.startPosition === "NEW_LINE") {
        if (currentQc.trim()) {
          questionparts.push(currentQc.trim());
        }
        currentQc = "";
      }

      if (qc.contentType === "TEXT") {
        currentQc += ` ${qc.data}`;
      } else if (qc.contentType === "IMAGE") {
        currentQc = qc.data;
      }
    }
    if (currentQc.trim()) {
      questionparts.push(currentQc.trim());
    }
    return questionparts;
  };

  const handleContentLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    // Set the height of the ScrollView based on the content's height
    setScrollViewHeight(height);
  };

  const isCorrect = (item) => {
    if (
      item.id ==
        viewReportDetails.sections[sectionIndex].answers[
          currentQuestionIndexFromSolution
        ].answers[0] &&
      viewReportDetails.sections[sectionIndex].answers[
        currentQuestionIndexFromSolution
      ].correct === false
    ) {
      return { color: "red", text: "Your Answer Is Incorrect" };
    }
    if (
      item.id ==
        viewReportDetails.sections[sectionIndex].answers[
          currentQuestionIndexFromSolution
        ].answers[0] &&
      viewReportDetails.sections[sectionIndex].answers[
        currentQuestionIndexFromSolution
      ].correct === true
    ) {
      return { color: "green", text: "Your Answer Is Correct" };
    }
    if (item.id && item.correct) {
      return { color: "green" };
    } else {
      return { color: "1px solid rgba(255, 255, 255, 0.2);" };
    }
  };

  const allQuestionsSolutions = () => {
    // let data = sectionQustions[currentQuestionIndex].questionContents
    //   .map((ele) => ele.data)
    //   .join(" ");
    // data = data.replace(/,/g, "");
    const qcs = viewReportDetails.sections[sectionIndex].questions[
      currentQuestionIndexFromSolution
    ].solution
      ? viewReportDetails.sections[sectionIndex].questions[
          currentQuestionIndexFromSolution
        ].solution
      : null;
    if (!qcs) return [];

    let questionparts = [];
    let currentQc = "";

    for (const qc of qcs) {
      if (qc.startPosition === "NEW_LINE") {
        if (currentQc.trim()) {
          questionparts.push(currentQc.trim());
        }
        currentQc = "";
      }

      if (qc.contentType === "TEXT") {
        currentQc += ` ${qc.data}`;
      } else if (qc.contentType === "IMAGE") {
        currentQc = qc.data;
      }
    }
    if (currentQc.trim()) {
      questionparts.push(currentQc.trim());
    }
    return questionparts;
  };

  const filterData = viewReportDetails.sections[sectionIndex].answers.filter(
    (ele) => ele.correct === true
  );
  console.log("filterData", filterData);

  const questionContent = allQuestionsContent();
  const questionsSolutions = allQuestionsSolutions();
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
        <ScrollView overScrollMode="never">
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
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View style={[Layout.row, { marginTop: "1%" }]}>
                {buttons.map((button, index) => (
                  <TouchableOpacity
                    key={index}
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
              <TouchableOpacity
                onPress={() => setQuestionGridBottomSheet(true)}
              >
                <View style={[Layout.row]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { color: "#27D4FA" },
                    ]}
                  >
                    Section {getSubmittedData.sections[sectionIndex].sectionId}{" "}
                    - Question {currentQuestionIndexFromSolution + 1}/
                    {getSubmittedData.sections[sectionIndex].questions.length}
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
                <Entypo
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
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
                  + 5 marks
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

            <View>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Choose the correct option
              </Text>
            </View>
            {viewReportDetails.sections[sectionIndex].questions &&
              questionContent &&
              questionContent.map((qcon, index) => (
                <View
                  key={index}
                  onLayout={(event) => handleContentLayout(event)}
                >
                  {qcon.startsWith("https:") ? (
                    <Image
                      source={{ uri: qcon }}
                      style={{
                        width: "100%",
                        height: 215,
                        borderRadius: 12,
                        backgroundColor: "white",
                        padding: 3,
                      }}
                    />
                  ) : (
                    <MathJax
                      mathJaxOptions={mmlOptions}
                      html={`<div>${qcon}</div>`}
                      style={[mathjaxStyles.mathjaxContainer]}
                    />
                  )}
                </View>
              ))}

            {viewReportDetails.sections[sectionIndex].questions &&
              viewReportDetails.sections[sectionIndex].questions.length >
                currentQuestionIndexFromSolution &&
              viewReportDetails.sections[sectionIndex].questions[
                currentQuestionIndexFromSolution
              ].answerChoices.map((item, index) => {
                const id =
                  item.id +
                  viewReportDetails.sections[sectionIndex].questions[
                    currentQuestionIndexFromSolution
                  ].id;
                return (
                  <View key={id}>
                    <View
                    // onPress={() => handleClick(item.id)}
                    >
                      <View
                        style={[
                          styles.SectionStyle,
                          {
                            borderColor: isCorrect(item)?.color,
                          },
                        ]}
                      >
                        <View style={[Layout.rowHCenter]}>
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              {
                                color: Colors.white,
                                // flex: 1,
                                marginLeft: "5%",
                                marginRight: 3,
                              },
                            ]}
                          >
                            {index === 0
                              ? "A"
                              : index === 1
                              ? "B"
                              : index === 2
                              ? "C"
                              : "D"}
                          </Text>
                          <View
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                flex: 1,
                                justifyContent: "center",
                              },
                            ]}
                          >
                            <MathJax
                              mathJaxOptions={mmlOptions}
                              html={`<div>${item.answerChoiceContents[0].data}</div>`}
                              style={[mathjaxStyles.mathjaxContainer]}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                    <Text style={{ color: isCorrect(item)?.color }}>
                      {isCorrect(item)?.text}
                    </Text>
                  </View>
                );
              })}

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
           
          </View> */}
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
              pointerEvents="none"
            >
              {viewReportDetails.sections[sectionIndex].questions[
                currentQuestionIndexFromSolution
              ].solution &&
                questionsSolutions &&
                questionsSolutions.map((qcon, index) => (
                  <View key={index}>
                    {qcon.startsWith("https:") ? (
                      <Image
                        source={{ uri: qcon }}
                        style={{
                          width: "100%",
                          height: 215,
                          borderRadius: 12,
                          backgroundColor: "white",
                          padding: 3,
                          resizeMode:'contain'
                        }}
                      />
                    ) : (
                      <MathJax
                        mathJaxOptions={mmlOptions}
                        html={`<div>${qcon}</div>`}
                        style={[mathjaxStyles.mathjaxContainer]}
                      />
                    )}
                  </View>
                ))}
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
                  {
                    viewReportDetails.sections[sectionIndex].answers[
                      currentQuestionIndexFromSolution
                    ]?.dificullty
                  }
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
                  User attempted
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {/* {viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution]?.dificullty } */}{" "}
                  --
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
                  --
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
                   {viewReportDetails.sections[sectionIndex].answers[currentQuestionIndexFromSolution]?.timeSpent || "0" } secs
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      )}
      {/* <View style={[Layout.paddingForFullScreen, { paddingTop: "0%" }]}>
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
      </View> */}
      <QuestionGridBottomSheet
        questionGridBottomSheet={questionGridBottomSheet}
        setQuestionGridBottomSheet={setQuestionGridBottomSheet}
        allANswersAfterSubmit={allANswersAfterSubmit}
        openFrom={"solution"}
        currentQuestionIndexFromSolution={currentQuestionIndexFromSolution}
        getCurrentQuestionIndex={getCurrentQuestionIndex}
      />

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
    minHeight: 57,
    maxHeight: "auto",
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: "center",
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
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
