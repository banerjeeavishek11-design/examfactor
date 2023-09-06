import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { OptionCard, PrimaryGradient, Timer } from "../../components";
import AntDesign from "react-native-vector-icons/AntDesign";
import Tripledot from "react-native-vector-icons/Entypo";
import { sampleQuestion } from "./SampleQuestion";
import { ScrollView } from "react-native-gesture-handler";
import {
  FinishNEOJourneyBottomSheet,
  ViewSolutionBottomSheet,
} from "../../components";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { questionList } from "../../services/practiceService";

const DiagnosticAssessment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  let getQuestionData = sampleQuestion.questionsData;

  const [selected, setSelected] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [optionType, setOptionType] = useState("normal");
  const [checkEdAnswer, setCheckedAnswer] = useState();
  const [
    finishNEOJourneyBottomSheetVisible,
    setfinishNEOJourneyBottomSheetVisible,
  ] = useState(false);
  const [viewSolution, setViewSolution] = useState(false);

  const currentQuestion = getQuestionData[currentQuestionIndex];

  const {
    categoryId,
    examId,
    subjectId,
    unitId,
    chapterId,
    chapterName,
    practiceId,
  } = useRoute().params;

  const [question, setQuestion] = useState();
  const [subtopicId, setSubtopicId] = useState("");

  useEffect(() => {
    getQuestionsList();
  }, []);

  const getQuestionsList = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const quizData = await questionList(
        accessToken,
        categoryId,
        examId,
        subjectId,
        unitId,
        chapterId
      );
      console.log(quizData.data);
    } catch (error) {
      console.log("question list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
      }
    }
  };

  const handleClick = (id) => {
    if (selected) return;
    setSelected(id);
    setOptionType("selected");
  };

  const handleClearResponse = () => {
    setSelected("");
    setCheckedAnswer("");
    setOptionType("selected");
  };

  const isRadioSelected = (value) => {
    return selected === value;
  };

  const saveAndNextQuestion = () => {
    // let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
    // if (lastQuestionIndex == currentQuestionIndex) {
    //   setCurrentQuestionIndex(currentQuestionIndex);
    // } else {
    //   setCurrentQuestionIndex(currentQuestionIndex + 1);
    // }
  };

  const isCheckAnswerEnabled = () => {
    return selected !== null;
  };

  const handleCheckAnswer = (ansId) => {
    const selectedAns = currentQuestion.answerChoices.filter(
      (ans) => ans.id === ansId
    );
    if (selectedAns[0].correct) {
      setOptionType("correct");
    } else {
      setOptionType("incorrect");
    }
    setCheckedAnswer(ansId);
  };

  const nextQuestion = () => {
    // let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
    // if (lastQuestionIndex == currentQuestionIndex) {
    //   setCurrentQuestionIndex(currentQuestionIndex);
    // } else {
    //   setCurrentQuestionIndex(currentQuestionIndex + 1);
    // }
    // setCheckedAnswer(false);
    // setSelected(null);
    // isCheckAnswerEnabled();
    // setOptionType("normal");
  };

  const handleViewSolution = () => {
    setViewSolution(true);
  };

  const getOptionNum = (index) => {
    return index === 0 ? "A" : index === 1 ? "B" : index === 2 ? "C" : "D";
  };

  const getInsights = () => {
    return [
      {
        id: 1,
        title: "Difficulty Level",
        value: currentQuestion.difficultyLevel,
      },
      {
        id: 2,
        title: "Total user attempts",
        value: currentQuestion.totalUserAttempts,
      },
      { id: 3, title: "Got it right", value: currentQuestion.gotRight },
      { id: 4, title: "Time spent", value: "1 min 10 secs" },
    ];
  };

  const getIncorrectOption = () => {
    if (optionType === "incorrect") {
      let idx = 0;
      const ans = currentQuestion.answerChoices.filter((val, index) => {
        if (val.id === checkEdAnswer) {
          idx = index;
          return val;
        }
      })[0];
      return {
        type: optionType,
        optionNum: getOptionNum(idx),
        optionValue: ans.answerChoiceContents[0].data,
      };
    }
    return null;
  };

  const getCorrectOption = () => {
    let idx = 0;
    const ans = currentQuestion.answerChoices.filter((val, index) => {
      if (val.correct) {
        idx = index;
        return val;
      }
    })[0];
    return {
      type: "correct",
      optionNum: getOptionNum(idx),
      optionValue: ans.answerChoiceContents[0].data,
    };
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen]}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            { paddingBottom: 0 },
          ]}
        >
          <AntDesign
            name="close"
            color={"gray"}
            size={28}
            onPress={() => navigation.goBack()}
          />
          <View
            style={[
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
              Layout.row,
              {
                width: "55%",
                height: "auto",
                backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                borderRadius: 16,
                padding: 10,
              },
            ]}
          >
            <Timer />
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
          <TouchableOpacity>
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightRegular,
                { color: Colors.white },
              ]}
            >
              Question {currentQuestionIndex + 1}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Tripledot name="dots-three-vertical" color={"#FFFFFF"} size={20} />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={{}}>
          {currentQuestion.questionContents.map((ele, index) => {
            if (ele.contentType === "Text") {
              return (
                <Text
                  key={index}
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginTop: "2%",
                      marginBottom: "3%",
                    },
                  ]}
                >
                  {ele.data}
                </Text>
                // <MathJax
                //     key={index}
                //     html={ele.data}
                // />
              );
            } else if (ele.contentType === "Image") {
              // return (
              //     <Image key={index} source={{ uri: ele.data }} style={{ width: '100%', height: 215, borderRadius: 12 }} />
              // )
            }
          })}
          {currentQuestion.answerChoices.map((item, index) => (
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
          ))}
        </ScrollView>
        <View
          style={[
            Layout.row,
            { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 },
            { opacity: checkEdAnswer ? 1 : 0.4 },
          ]}
          pointerEvents={checkEdAnswer ? "auto" : "none"}
        >
          <TouchableOpacity
            style={[Layout.row, Layout.alignItemsCenter]}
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
            style={[Layout.row, Layout.alignItemsCenter, { marginLeft: "6%" }]}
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
        <View style={styles.footerContainer}>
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
                onPress={() => nextQuestion()}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Next Question
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={[
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
              ]}
            >
              <TouchableOpacity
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
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  Layout.alignItemsCenter,
                  Layout.row,
                  Layout.justifyContentCenter,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    opacity: isCheckAnswerEnabled() ? 1 : 0.5,
                  },
                ]}
                disabled={!isCheckAnswerEnabled()}
                onPress={() => handleCheckAnswer(selected)}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: "6%", color: Colors.buttonBackgroundColor },
                  ]}
                >
                  Check Answer
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <FinishNEOJourneyBottomSheet
          setfinishNEOJourneyBottomSheetVisible={
            setfinishNEOJourneyBottomSheetVisible
          }
          finishNEOJourneyBottomSheetVisible={
            finishNEOJourneyBottomSheetVisible
          }
        />
      </View>
      <ViewSolutionBottomSheet
        visible={viewSolution}
        setVisible={setViewSolution}
        type={optionType}
        reason={currentQuestion.incorrectReason}
        insights={getInsights()}
        solutionData={currentQuestion.solutions}
        correctOption={getCorrectOption()}
        incorrectOption={getIncorrectOption()}
        nextQuestion={nextQuestion}
      />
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
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: "6%",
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
    // position: 'absolute',
    bottom: 0,
    width: "100%",
    paddingBottom: 8,
  },
});
