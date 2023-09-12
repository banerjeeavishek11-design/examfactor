import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import { useNavigation } from "@react-navigation/native";
import { sampleQuestion } from "./SampleQuestions";
import Timer from "../Timer/Timer";
import Cross from "react-native-vector-icons/AntDesign";
import Downarrow from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import Flag from "react-native-vector-icons/Feather";
import AntDesign from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import FinishAssessmentBottomSheet from "../CustomBottomSheet/FinishAssessmentBottomSheet";
import QuestionGridBottomSheet from "../CustomBottomSheet/QuestionGridBottomSheet";
import BookmarkAndReportBottomSheet from "../CustomBottomSheet/BookmarkAndReportBottomSheet";
import AssessmentGeneralInstructions from "../CustomBottomSheet/AssessmentGeneralInstructionsBottomSheet";
import { useDispatch } from "react-redux";
import { storeCurrentQuestionIndex } from "../../store/questionGridBottomSheetData";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAssessmentsByAssessmentId } from "../../services/assessmentService";
import { assessmentSubmit } from "../../services/studentService";
import { storeAssessmentSubmitData } from "../../store/assessmentSubmitData";
import MathJax from "react-native-mathjax";
import { Button, Snackbar } from "react-native-paper";
import { PrimaryGradient } from "../../components";

let sectionId;
let questionId;
let answers = [];
const Questions = (props) => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { modalVisible, assessmentId, productId } = props;
  const [selected, setSelected] = useState(null);
  const [getOption, setGetOption] = useState();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [sectionQustions, setSectionQuestions] = useState();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] =
    useState(false);
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);
  const [visible, setVisible] = React.useState(true);
  const [clickedButton, setClickedButton] = useState(null);

  const mmlOptions = {
    styles: {
      "#formula": {
        // "background-color": "#09070E",
        color: "white",
        fontFamily: "Poppins-SemiBold",
        fontSize: 24,
      },
    },
    jax: ["input/MathML"],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: Colors.screenBackgroundColor,
    },
  };
  let queryParams = {
    mode: "TEST",
  };
  //Back
  const goToInstructionsScreen = () => {
    navigation.goBack();
  };
  useEffect(() => {
    getAssessmentInstructionById();
  }, []);

  /// for setsection question index
  useEffect(() => {
    if (assessmentInstruction && assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
      sectionId = assessmentInstruction[sectionIndex].sectionName;
    }
    console.log("assessmentInstruction", assessmentInstruction);
  }, [assessmentInstruction]);

  useEffect(() => {
    if (sectionIndex < assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
    }
  }, [sectionIndex]);

  useEffect(() => {}, [selected]);

  //getSectionQuestionsApi
  const getAssessmentInstructionById = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getAssessmentsByAssessmentId(accessToken, queryParams, assessmentId)
      .then((res) => {
        setAssessmentInstruction(res.data.assessmentSections);
      })
      .catch((error) => {
        console.log("assessmentInstructionError", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      });
  };
  //OpenQuestionGridBottomsheet
  const openQuestionGridBottomSheet = () => {
    setQuestionGridBottomSheet(true);
  };
  //RenderQuestions
  const allQuestionsContent = () => {
    // let data = sectionQustions[currentQuestionIndex].questionContents
    //   .map((ele) => ele.data)
    //   .join(" ");
    // data = data.replace(/,/g, "");
    const qcs = sectionQustions
      ? sectionQustions[currentQuestionIndex]?.questionContents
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
    console.log(questionparts);
    return questionparts;
  };

  const allAnswerContent = () => {
    const qcs = sectionQustions
      ? sectionQustions[currentQuestionIndex].optionChoices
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
    console.log(questionparts);
    return questionparts;
  };

  //saveQuestionsButton
  const saveAndNextQuestion = async (status, currentIndex) => {
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].status = status;
    setSectionQuestions(updatedSectionQuestions);
    let answerObj = {
      questionId: sectionQustions[currentQuestionIndex].id,
      answers: [selected],
    };
    answers.push(answerObj);
    setCurrentQuestionIndex(currentIndex + 1);
    setClickedButton(status);
    if (status === "SaveAndMarkForReview") {
      // Handle Save & Mark for Review button click
    } else if (status === "MarkForReviewAndNext") {
      // Handle Mark for Review & Next button click
    } else if (status === "SaveAndNext") {
      // Handle Save & Next button click
    }
    setSelected(null);
  };

  //notAnsweredPropertyAdded
  const getSectionIndex = (index) => {
    if (
      currentQuestionIndex != index &&
      !sectionQustions[currentQuestionIndex].status
    ) {
      const updatedSectionQuestionsForNotAnswered = [...sectionQustions];
      updatedSectionQuestionsForNotAnswered[currentQuestionIndex].status =
        "NOt_Answered";
      setSectionQuestions(updatedSectionQuestionsForNotAnswered);
    }
    setCurrentQuestionIndex(index);
  };
  //OptionSelected
  const handleClick = (id) => {
    setSelected(id);
  };
  //answerBottonBorderColor
  const isRadioSelected = (value) => {
    return selected === value;
  };
  //enableDisable
  const isCheckAnswerEnabled = () => {
    return selected !== null;
  };

  const goToFinishTestSuccessScreen = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    let submitBody = {
      sectionAnswers: [
        {
          sectionId: sectionId,
          answers,
        },
      ],
    };
    await assessmentSubmit(accessToken, productId, assessmentId, submitBody)
      .then((res) => {
        dispatch(storeAssessmentSubmitData(res.data));
        navigation.navigate("FinishTestSuccess");
        answers = [];
      })
      .catch((error) => {
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
        console.log("submitAssessment", error);
      });
  };

  const questionContent = allQuestionsContent();
  const answerContents = allAnswerContent();
  return (
    <Modal visible={modalVisible}>
      <View style={styles.container}>
        <View
          style={[
            Layout.row,
            Layout.justifyContentBetween,
            Layout.alignItemsCenter,
            Layout.paddingForFullScreen,
            { paddingBottom: 0 },
          ]}
        >
          <Cross
            name="close"
            color={"gray"}
            size={28}
            onPress={goToInstructionsScreen}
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
            {assessmentInstruction && assessmentInstruction.length && (
              <Timer
                totalDuration={
                  +assessmentInstruction[sectionIndex].timeDuration
                }
                goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
              />
            )}
            <View>
              <TouchableOpacity
                onPress={() => setFinishAssessmentBottomSheet(true)}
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
        {assessmentInstruction?.map((ele, i) => (
          <View key={i}>
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                Layout.paddingForFullScreen,
                {
                  color: Colors.white,
                  marginTop: "8%",
                  paddingTop: 0,
                  paddingBottom: 0,
                  opacity: Opacity.opacity,
                },
              ]}
            >
              {ele.sectionName}
            </Text>
            <View
              style={[
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                Layout.paddingForFullScreen,
                { marginTop: "2%", paddingTop: 0, paddingBottom: 0 },
              ]}
            >
              <TouchableOpacity onPress={openQuestionGridBottomSheet}>
                <View style={[Layout.row]}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightRegular,
                      { color: "#27D4FA" },
                    ]}
                  >
                    Section {ele.sectionName} - Question{" "}
                    {currentQuestionIndex + 1}/
                    {sectionQustions && sectionQustions.length}
                  </Text>
                  <Downarrow
                    name="angle-down"
                    color={"#27D4FA"}
                    size={20}
                    style={{ marginLeft: "3%", top: -3 }}
                  />
                </View>
              </TouchableOpacity>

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
            <View
              style={[
                Layout.row,
                Layout.paddingForFullScreen,
                { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 },
              ]}
            >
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
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity, top: -1 },
                  ]}
                >
                  + {ele.positive} mark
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
                    padding: 5,
                    marginLeft: "2%",
                  },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    { color: Colors.white, opacity: Opacity.opacity, top: -1 },
                  ]}
                >
                  - {ele.negative} mark
                </Text>
              </View>
            </View>
          </View>
        ))}

        <ScrollView
          style={[
            Layout.paddingForFullScreen,
            { paddingTop: 0, paddingBottom: 10 },
          ]}
        >
          {/* {sectionQustions &&
            sectionQustions[currentQuestionIndex].questionContents.map(
              (ele, index) => {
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
                  );
                } else if (ele.contentType === "Image") {
                  return (
                    <Image
                      key={index}
                      source={{ uri: ele.data }}
                      style={{ width: "100%", height: 215, borderRadius: 12 }}
                    />
                  );
                }
              }
            )} */}

          {sectionQustions &&
            questionContent &&
            questionContent.map((qcon, index) => {
              return qcon.startsWith("https:") ? (
                <Image
                  key={index}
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
                  key={index + Math.random()}
                  mathJaxOptions={mmlOptions}
                  html={qcon}
                  style={[mathjaxStyles.mathjaxContainer]}
                />
              );
            })}

          {sectionQustions &&
            sectionQustions[currentQuestionIndex].optionChoices.map(
              (item, index) =>
                item.answerChoiceContents.map((ele) => {
                  // Remove commas from ele.data
                  const dataWithoutCommas = ele.data.replace(/,/g, "");
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleClick(item.id)}
                      style={{ marginTop: "0%" }}
                    >
                      <View
                        style={[
                          styles.SectionStyle,
                          {
                            borderColor: isRadioSelected(item.id)
                              ? "#27D4FA"
                              : "1px solid rgba(255, 255, 255, 0.2);",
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
                                flex: 11,
                              },
                            ]}
                          >
                            <MathJax
                              mathJaxOptions={mmlOptions}
                              html={dataWithoutCommas}
                              style={[mathjaxStyles.mathjaxContainer]}
                            />
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })
            )}

          {/* {sectionQustions &&
            answerContents.map(
              (item, index) =>
                item.answerChoiceContents.map((ele) => {
                  // Remove commas from ele.data
                  // const dataWithoutCommas = ele.data.replace(/,/g, "");
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleClick(item.id)}
                      style={{ marginTop: "0%" }}
                    >
                      <View
                        style={[
                          styles.SectionStyle,
                          {
                            borderColor: isRadioSelected(item.id)
                              ? "#27D4FA"
                              : "1px solid rgba(255, 255, 255, 0.2);",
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
                                flex: 11,
                              },
                            ]}
                          >
                            <MathJax
                              mathJaxOptions={mmlOptions}
                              html={dataWithoutCommas}
                              style={[mathjaxStyles.mathjaxContainer]}
                            />
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })
            )} */}

          <FinishAssessmentBottomSheet
            finishAssessmentBottomSheet={finishAssessmentBottomSheet}
            setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet}
            goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
            sectionQustions={sectionQustions}
          />
          <QuestionGridBottomSheet
            questionGridBottomSheet={questionGridBottomSheet}
            setQuestionGridBottomSheet={setQuestionGridBottomSheet}
            sectionQustions={sectionQustions}
            currentQuestionIndex={currentQuestionIndex}
            getSectionIndex={getSectionIndex}
          />
          <BookmarkAndReportBottomSheet
            bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
            setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
            visible={visible}
            setVisible={setVisible}
          />
        </ScrollView>

        <View style={{ flex: 1, justifyContent: "flex-end" }}>
          <View
            style={{
              backgroundColor: "#100C17",
              paddingTop: "2%",
              paddingLeft: "2%",
              paddingRight: "2%",
              height: 130,
            }}
          >
            <View style={[Layout.row, Layout.justifyContentBetween]}>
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
                  clickedButton === "SaveAndMarkForReview" &&
                    styles.clickedButton,
                ]}
                disabled={!isCheckAnswerEnabled()}
                onPress={() =>
                  saveAndNextQuestion(
                    "SAVE_AND_MARK_FOR_REVIEW",
                    currentQuestionIndex
                  )
                }
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white, marginLeft: "6%" },
                  ]}
                >
                  Save & mark for review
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
                onPress={() =>
                  saveAndNextQuestion(
                    "MARK_FOR_REVIEW_AND_NEXT",
                    currentQuestionIndex
                  )
                }
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  Mark for review & next
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[Layout.row, Layout.justifyContentBetween]}>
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
                onPress={() => handleClick("")}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: "6%", color: Colors.white },
                  ]}
                >
                  Clear Response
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
                onPress={() =>
                  saveAndNextQuestion("SAVE_AND_NEXT", currentQuestionIndex)
                }
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { marginLeft: "6%", color: Colors.white },
                  ]}
                >
                  Save & Next
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default Questions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: Colors.screenBackgroundColor,
    // padding: '4%'
  },
  header: {
    height: 50,
    backgroundColor: "lightblue",
    justifyContent: "center",
    alignItems: "center",
  },

  contentText: {
    fontSize: 16,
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
  },
  ImageStyle: {
    padding: 10,
    margin: 5,
    height: 25,
    width: 25,
    resizeMode: "stretch",
    alignItems: "center",
  },
  // button: {
  //     backgroundColor: '#F26D0C',
  //     padding: "10%",
  //     borderRadius: 5,
  //     left: '10%'
  // },
  touchablebutton: {
    alignItems: "center",
    backgroundColor: "#DDDDDD",
    padding: 10,
    // fontFamily
    // fontSize
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 5,
    paddingTop: 7,
    borderRadius: 9,
    paddingLeft: 25,
    paddingRight: 25,
    alignItems: "center",
  },
  previousAndNextBtn: {
    width: "49%",
    height: 48,
    borderRadius: 9,
    marginTop: "2%",
    justifyContent: "center",
    alignItems: "center",
  },
  clickedButton: {
    backgroundColor: "red", // Change the background color for clicked button
  },
});
