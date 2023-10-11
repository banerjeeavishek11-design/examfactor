import {
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  BookmarkAndReportBottomSheet,
  PrimaryGradient,
  TimeSpentTimer,
  MathJax,
} from "../../components";
import AntDesign from "react-native-vector-icons/AntDesign";
import Tripledot from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import {
  FinishNEOJourneyBottomSheet,
  ViewSolutionBottomSheet,
} from "../../components";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  questionList,
  resumeQuestion,
  verifyAnswer,
} from "../../services/practiceService";
// import MathJax from "react-native-mathjax";
import { formatSeconds } from "../../utils/date-time-utility";
import { notifyMessage } from "../../utils/error-toast-API";

let interval;

const DiagnosticAssessment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  const sView = useRef();
  const [selected, setSelected] = useState(null);
  const [optionType, setOptionType] = useState("normal");
  const [checkEdAnswer, setCheckedAnswer] = useState();
  const [question, setQuestion] = useState();
  const [loading, setLoading] = useState(false);
  const [pauseTime, setPauseTime] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [btnLoader, setBtnLoader] = useState(false);
  const [nextQuestion, setNextQuestion] = useState();
  const [solution, setSolution] = useState("");
  const [status, setStatus] = useState("");
  const [pracId, setPracId] = useState(0);
  const [correct, setCorrect] = useState(null);
  const [incorrect, setIncorrect] = useState(null);
  const [insight, setInsight] = useState([]);
  const [ansStats, setAnsStatus] = useState();
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);
  const [
    finishNEOJourneyBottomSheetVisible,
    setfinishNEOJourneyBottomSheetVisible,
  ] = useState(false);
  const [viewSolution, setViewSolution] = useState(false);
  const {
    categoryId,
    examId,
    subjectId,
    unitId,
    chapterId,
    chapterName,
    practiceId,
    selectedTopics,
  } = useRoute().params;

  const mmlOptions = {
    styles: {
      "#formula": {
        color: "white",
        "font-family": "Poppins-SemiBold",
      },
    },
    jax: ["input/MathML"],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: "transparent",
    },
  };

  useEffect(() => {
    getQuestionsList();
  }, []);

  // useEffect(() => {
  //   if (status === "COMPLETED") {
  //     setfinishNEOJourneyBottomSheetVisible(true);
  //   }
  // }, [status]);

  useEffect(() => {
    if (viewSolution && sView.current) {
      console.log("solution", solution);
      setTimeout(() => {
        sView.current.scrollToEnd();
      }, 200);
    }
  }, [viewSolution]);

  const getQuestionsList = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      let quizData;
      console.log("practiceId:", practiceId);
      // if (false) {
      if (practiceId) {
        quizData = await resumeQuestion(
          accessToken,
          practiceId,
          selectedTopics
        );
      } else {
        quizData = await questionList(
          accessToken,
          categoryId,
          examId,
          subjectId,
          unitId,
          chapterId,
          selectedTopics
        );
      }
      console.log("quiz data:", quizData.data);
      setQuestion(quizData.data.question);
      setPracId(practiceId ? practiceId : quizData.data.practiceId);
      // setPracId(quizData.data.practiceId);
      setLoading(false);
      startTimer();
    } catch (error) {
      console.log("question list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setLoading(false);
        notifyMessage("Token Expired");
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const handleCheckAnswer = async (ansId) => {
    setBtnLoader(true);
    setPauseTime(true);
    stopTimer();
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await verifyAnswer(accessToken, pracId, "", {
        answers: [ansId],
        duration: timeSpent,
      });
      console.log("verify answer", res.data);
      const selectedAns = question.answerChoices.filter(
        (ans) => ans.id === ansId
      )[0];
      if (selectedAns.correct) {
        setOptionType("correct");
      } else {
        setOptionType("incorrect");
      }
      setNextQuestion(res.data.question);
      setSolution(getCompleteText(res.data.lastQuestion.solution));
      setStatus(res.data.status);
      setCorrectIncorrect();
      setBtnLoader(false);
      setPauseTime(false);
      setCheckedAnswer(ansId);
      setInsight(getInsights());
      setAnsStatus({
        answered: res.data.answered,
        correctCount: res.data.correctCount,
        incorrectCount: res.data.incorrectCount,
        reattemptedAllowed: res.data.reattemptedAllowed,
        skippedCount: res.data.skippedCount,
      });
    } catch (error) {
      console.log("check answer error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setBtnLoader(false);
        notifyMessage("Token Expired");
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const handleReattempt = async () => {
    setLoading(true);
    handleClearResponse();
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await verifyAnswer(accessToken, pracId, "reattempt", {
        duration: 0,
      });
      console.log("reattempt: ", res.data);
      setLoading(false);
      setTimeSpent(0);
    } catch (error) {
      console.log("reattempt error", error);
      setLoading(false);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Token Expired");
      } else {
        notifyMessage(error.response.data.message);
        navigation.goBack();
      }
    }
  };

  const setCorrectIncorrect = () => {
    if (!selected) return;

    //setting correct option
    const correctAns = question.answerChoices.filter((ans) => ans.correct)[0];
    setCorrect({
      id: correctAns.id,
      value: getCompleteText(correctAns.answerChoiceContents),
    });

    if (selected === correctAns.id) return;

    const incorrectAns = question.answerChoices.filter(
      (ans) => ans.id === selected
    )[0];
    setIncorrect({
      id: incorrectAns.id,
      value: getCompleteText(incorrectAns.answerChoiceContents),
    });
  };

  // to start the timer
  const startTimer = () => {
    interval = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);
  };

  // to stop the timer
  const stopTimer = () => {
    setTimeSpent(0);
    clearInterval(interval);
  };

  const handleClick = (id) => {
    if (optionType === "correct" || optionType === "incorrect" || btnLoader)
      return;
    setSelected(id);
    setOptionType("selected");
  };

  const handleClearResponse = () => {
    setSelected("");
    setCheckedAnswer("");
    setOptionType("normal");
  };

  const isRadioSelected = (value) => {
    return selected === value;
  };

  // const saveAndNextQuestion = () => {
  // let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
  // if (lastQuestionIndex == currentQuestionIndex) {
  //   setCurrentQuestionIndex(currentQuestionIndex);
  // } else {
  //   setCurrentQuestionIndex(currentQuestionIndex + 1);
  // }
  // };

  const isCheckAnswerEnabled = () => {
    return selected;
  };

  const handleNextQuestion = () => {
    setViewSolution(false);
    if (status === "COMPLETED") {
      // navigation.navigate("ChapterWisePreparation");
      setfinishNEOJourneyBottomSheetVisible(true);
    } else {
      startTimer();
      setQuestion({ ...nextQuestion });
      setCheckedAnswer("");
      setSelected(null);
      isCheckAnswerEnabled();
      setOptionType("normal");
    }
  };

  const handleViewSolution = () => {
    setViewSolution(true);
  };

  const getInsights = () => {
    return [
      {
        id: 1,
        title: "Difficulty Level",
        value: question?.difficultyLevel ? question.difficultyLevel : "Easy",
      },
      {
        id: 2,
        title: "Total user attempts",
        value: 45,
      },
      { id: 3, title: "Got it right", value: "67%" },
      { id: 4, title: "Time spent", value: formatSeconds(timeSpent) },
    ];
  };

  const getCompleteText = (contentArr) => {
    if (contentArr?.length) {
      const data = contentArr.map((ques) => ques.data).join(" ");
      // console.log(data);
      return data;
    }
    return "";
  };

  const getBorderColor = (type, ansId) => {
    let opType = type;
    if (checkEdAnswer && correct.id === ansId) {
      opType = "correct";
    }
    switch (opType) {
      case "normal":
        return "1px solid rgba(255, 255, 255, 0.2);";
      case "selected":
        return Colors.buttonTextColor;
      case "correct":
        return Colors.correctAnswerColor;
      case "incorrect":
        return Colors.othersProgressbarColor;
      default:
        return "1px solid rgba(255, 255, 255, 0.2);";
    }
  };

  const getCorrectIncorrectImage = (type, ansId) => {
    if (type === "correct" || correct.id === ansId) {
      return Images.report.tick;
    }
    return Images.report.cross;
  };

  return (
    <View style={[Layout.container]}>
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View
          style={{
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <ScrollView
            ref={sView}
            contentContainerStyle={[Layout.paddingForFullScreen]}
            overScrollMode="never"
          >
            <View
              style={[
                Layout.row,
                Layout.justifyContentEnd,
                Layout.alignItemsCenter,
                { paddingBottom: 0 },
              ]}
            >
              {/* <AntDesign
            name="close"
            color={"gray"}
            size={28}
            onPress={() => navigation.goBack()}
          /> */}
              <View
                style={[
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.row,
                  {
                    width: "57%",
                    height: "auto",
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    borderRadius: 16,
                    padding: 8,
                  },
                ]}
              >
                <TimeSpentTimer pauseTime={pauseTime} />
                <View>
                  <TouchableOpacity
                    onPress={() => setfinishNEOJourneyBottomSheetVisible(true)}
                  >
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        FINISH
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <Text
              style={[
                Fonts.fontSizeRegular,
                Fonts.fontWeightLarge,
                { color: Colors.white, marginTop: "6%" },
              ]}
            >
              {chapterName}
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "2%", paddingTop: 0, paddingBottom: 0 },
              ]}
            >
              {question && (
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { color: Colors.white },
                    ]}
                  >
                    {/* Question {question.questionSerialNo} */}
                  </Text>
                </View>
              )}
              <TouchableOpacity
                onPress={() => setbookmarkAndReportBottomSheet(true)}
              >
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {question && (
                <View pointerEvents="none">
                  <MathJax
                    mathJaxOptions={mmlOptions}
                    html={getCompleteText(question.questionContents)}
                    style={[mathjaxStyles.mathjaxContainer]}
                  />
                </View>
              )}

              {question &&
                question.answerChoices.map((ans) => {
                  const id = ans.id + question.id;
                  return (
                    <View key={id}>
                      <TouchableOpacity
                        onPress={() => handleClick(ans.id)}
                        style={{ marginTop: "3%" }}
                      >
                        <View
                          style={[
                            styles.SectionStyle,
                            {
                              borderColor: getBorderColor(
                                isRadioSelected(ans.id) ? optionType : "normal",
                                ans.id
                              ),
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
                                  flex: 1,
                                  marginLeft: "5%",
                                },
                              ]}
                            >
                              {ans.id}
                            </Text>
                            <View
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.white,
                                  flex: 11,
                                },
                              ]}
                              pointerEvents="none"
                            >
                              <MathJax
                                mathJaxOptions={mmlOptions}
                                html={getCompleteText(ans.answerChoiceContents)}
                                style={[mathjaxStyles.mathjaxContainer]}
                              />
                            </View>
                            {checkEdAnswer &&
                              (isRadioSelected(ans.id) ||
                                correct.id === ans.id) && (
                                <View>
                                  <Image
                                    style={[styles.imageStyle]}
                                    source={getCorrectIncorrectImage(
                                      optionType,
                                      ans.id
                                    )}
                                    resizeMode={"contain"}
                                  />
                                </View>
                              )}
                          </View>
                        </View>
                      </TouchableOpacity>
                      {checkEdAnswer &&
                      (checkEdAnswer === ans.id || correct.id === ans.id) ? (
                        <Text
                          style={[
                            {
                              color:
                                optionType === "correct" ||
                                correct.id === ans.id
                                  ? Colors.correctAnswerColor
                                  : Colors.othersProgressbarColor,
                              textAlign: "right",
                            },
                          ]}
                        >
                          {optionType === "correct" || correct.id === ans.id
                            ? "Correct Answer"
                            : "Incorrect Answer"}
                        </Text>
                      ) : null}
                    </View>
                  );
                })}
              <>
                {/* {currentQuestion.answerChoices.map((item, index) => (
                <View key={item.id}>
                  <TouchableOpacity
                    onPress={() => handleClick(item.id)}
                    style={{ marginTop: "3%" }}
                  >
                    <OptionCard
                      type={isRadioSelected(item.id) ? optionType : "normal"}
                      optionNum={getOptionNum(index)}
                      optionValue={item.answerChoiceContents[0].data}
                    />
                  </TouchableOpacity>
                  {checkEdAnswer === item.id ? (
                    <Text
                      style={[
                        {
                          color:
                            optionType === "correct"
                              ? Colors.correctAnswerColor
                              : Colors.othersProgressbarColor,
                          textAlign: "right",
                        },
                      ]}
                    >
                      {optionType === "correct"
                        ? "Correct Answer"
                        : "Incorrect Answer"}
                    </Text>
                  ) : null}
                </View>
              ))} */}
              </>
            </ScrollView>
            <View
              style={[
                Layout.row,
                { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 },
                // { opacity: checkEdAnswer ? 1 : 0.4 },
              ]}
              // pointerEvents={checkEdAnswer ? "auto" : "none"}
            >
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  {
                    opacity: checkEdAnswer ? 1 : 0.4,
                  },
                ]}
                disabled={!checkEdAnswer}
                onPress={handleViewSolution}
              >
                <Image
                  style={{
                    width: 15,
                    height: 15,
                    top: -1,
                    tintColor: Colors.streakTextColor,
                  }}
                  source={Images.assessment.viewInstructions}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, marginLeft: "8%" },
                  ]}
                >
                  View Solution
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginLeft: "6%" },
                  {
                    opacity: selected && !checkEdAnswer ? 1 : 0.4,
                  },
                ]}
                disabled={!(selected && !checkEdAnswer)}
                onPress={handleClearResponse}
              >
                <Image
                  style={{
                    width: 17,
                    height: 15,
                    top: -1,
                    tintColor: Colors.streakTextColor,
                  }}
                  source={Images.assessment.clearResponse}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, marginLeft: "8%" },
                  ]}
                >
                  Clear response
                </Text>
              </TouchableOpacity>
            </View>
            {viewSolution && (
              <View style={{ marginTop: 31 }}>
                <View>
                  <View style={{ marginBottom: 10 }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      SOLUTION
                    </Text>
                  </View>
                  <View
                    style={[styles.cardContainer, styles.solutionContainer]}
                    pointerEvents="none"
                  >
                    <MathJax
                      mathJaxOptions={mmlOptions}
                      html={solution}
                      style={[mathjaxStyles.mathjaxContainer]}
                    />
                  </View>
                </View>
                <View style={{ marginBottom: 10, marginTop: 31 }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    INSIGHTS
                  </Text>
                </View>
                <View style={[styles.cardContainer, styles.insightContainer]}>
                  {insight.map((val, index) => (
                    <View
                      key={val.id}
                      style={[
                        styles.insightContent,
                        index !== insight.length - 1 && styles.borderBottom,
                      ]}
                    >
                      <Text
                        style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                      >
                        {val.title}
                      </Text>
                      <Text
                        style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                      >
                        {val.value}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>
          <View style={[Layout.paddingForFullScreen, styles.footerContainer]}>
            {checkEdAnswer ? (
              <View>
                <TouchableOpacity
                  style={[
                    styles.nextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                    },
                  ]}
                  onPress={() => handleNextQuestion()}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                    ]}
                  >
                    {status === "COMPLETED"
                      ? "Finish Practice"
                      : "Next Question"}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View
              // style={[
              //   Layout.row,
              //   Layout.alignItemsCenter,
              //   Layout.justifyContentBetween,
              //   Layout.fullWidth,
              // ]}
              >
                {/* <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  Layout.alignItemsCenter,
                  Layout.row,
                  Layout.justifyContentCenter,
                  { backgroundColor: Colors.CardBackgroundColor },
                ]}
                onPress={() => saveAndNextQuestion()}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Skip
                </Text>
              </TouchableOpacity> */}
                <TouchableOpacity
                  style={[
                    styles.nextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.CardBackgroundColor,
                      opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                    },
                  ]}
                  disabled={!isCheckAnswerEnabled() || btnLoader}
                  onPress={() => handleCheckAnswer(selected)}
                >
                  {btnLoader ? (
                    <ActivityIndicator />
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightRegular,
                        {
                          marginLeft: "6%",
                          color: Colors.buttonBackgroundColor,
                        },
                      ]}
                    >
                      Check Answer
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      )}
      <BookmarkAndReportBottomSheet
        bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
        setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
      />
      <FinishNEOJourneyBottomSheet
        setfinishNEOJourneyBottomSheetVisible={
          setfinishNEOJourneyBottomSheetVisible
        }
        finishNEOJourneyBottomSheetVisible={finishNEOJourneyBottomSheetVisible}
        reAttempt={handleReattempt}
        practiceId={pracId}
        ansStats={ansStats}
        status={status}
        subjectId={subjectId}
      />
      {/* <ViewSolutionBottomSheet
        visible={viewSolution}
        setVisible={setViewSolution}
        type={optionType}
        insights={insight}
        solution={solution}
        nextQuestion={handleNextQuestion}
        correct={correct}
        incorrect={incorrect}
        btnText={status === "COMPLETED" ? "Exit Journey" : "Next Question"}
      /> */}
    </View>
  );
};

export default DiagnosticAssessment;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 5,
    paddingTop: 7,
    borderRadius: 9,
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: "center",
  },
  SectionStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    width: "100%",
    height: "auto",
    minHeight: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: "6%",
    overflow: "hidden",
  },
  previousAndNextBtn: {
    width: "49%",
    height: 48,
    borderRadius: 9,
    marginTop: "2%",
    justifyContent: "center",
    alignItems: "center",
  },
  nextBtn: {
    width: "100%",
    height: 48,
    borderRadius: 9,
    marginTop: "2%",
    justifyContent: "center",
    alignItems: "center",
  },
  footerContainer: {
    // position: "absolute",
    bottom: 0,
    width: "100%",
    // paddingBottom: 8,
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    width: 25,
    height: 25,
  },
  cardContainer: {
    borderRadius: 14,
    backgroundColor: Colors.CardBackgroundColor,
  },
  insightContainer: {
    paddingHorizontal: 15,
  },
  insightContent: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  borderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.white,
  },
  solutionContainer: {
    padding: 15,
  },
});
