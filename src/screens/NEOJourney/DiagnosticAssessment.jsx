import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { OptionCard, Timer } from "../../components";
import AntDesign from "react-native-vector-icons/AntDesign";
import Downarrow from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import { sampleQuestion } from "./SampleQuestion";
import { ScrollView } from "react-native-gesture-handler";
import MathJax from "react-native-mathjax";
import {
  FinishNEOJourneyBottomSheet,
  ViewSolutionBottomSheet,
} from "../../components";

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
    let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
    if (lastQuestionIndex == currentQuestionIndex) {
      setCurrentQuestionIndex(currentQuestionIndex);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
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
    let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
    if (lastQuestionIndex == currentQuestionIndex) {
      setCurrentQuestionIndex(currentQuestionIndex);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
    setCheckedAnswer(false);
    setSelected(null);
    isCheckAnswerEnabled();
  };

  const handleViewSolution = () => {
    setViewSolution(true);
  };

  const getOptionNum = (index) => {
    return index === 0 ? "A" : index === 1 ? "B" : index === 2 ? "C" : "D";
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
                style={[styles.button]}
                onPress={() => setfinishNEOJourneyBottomSheetVisible(true)}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  FINISH
                </Text>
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
          C1: Electric Flux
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
                {/* <View
                  style={[
                    styles.SectionStyle,
                    {
                      borderColor: isRadioSelected(item.id)
                        ? selectedBorderColor
                        : "1px solid rgba(255, 255, 255, 0.2);",
                    },
                  ]}
                >
                  <View style={[Layout.row]}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white, flex: 1, marginLeft: "5%" },
                      ]}
                    >
                      {index === 0
                        ? "A"
                        : index === 1
                        ? "B"
                        : index === 2
                        ? "C"
                        : "D"}{" "}
                    </Text>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, flex: 10 },
                      ]}
                    >
                      {item.answerChoiceContents[0].data}
                    </Text>
                  </View>
                  {checkEdAnswer === item.id ? (
                    <Image
                      style={{
                        width: 15,
                        height: 15,
                        top: -1,
                        tintColor: Colors.correctAnswerColor,
                      }}
                      source={Images.assessment.viewInstructions}
                      resizeMode={"contain"}
                    />
                  ) : null}
                </View> */}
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
          pointerEvents={checkEdAnswer ? "view" : "none"}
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
      />
    </View>
  );
};

export default DiagnosticAssessment;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 5,
    paddingTop: "7",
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
