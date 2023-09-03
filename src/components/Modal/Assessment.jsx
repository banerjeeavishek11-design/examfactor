import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useTheme } from "../../hooks";
import { Colors } from "../../theme/Variables";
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
import { useSelector, useDispatch } from "react-redux";
import {
  storeQuestionGridData,
  storeCurrentQuestionIndex,
  storeSaveAndMarkedForReviewData,
  storeMarkedForReviewData,
  storeSaveAndNextData,
} from "../../store/questionGridBottomSheetData";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAssessmentsByAssessmentId } from "../../services/assessmentService";
import MathJax from "react-native-mathjax";

const Questions = (props) => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { modalVisible, assessmentId } = props;
  const [selected, setSelected] = useState(null);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [sectionQustions, setSectionQuestions] = useState();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] =
    useState(false);
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);

  const mmlOptions = {
    styles: {
      "#formula": {
        // "background-color": "#09070E",
        color: "white",
        // padding: 8,
      },
    },
    jax: ["input/MathML"],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: Colors.screenBackgroundColor,
    },
  };

  useEffect(() => {
    getAssessmentInstructionById();
  }, []);
  /// for setsection question index
  useEffect(() => {
    if (assessmentInstruction && assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
    }
  }, [assessmentInstruction]);

  useEffect(() => {
    if (sectionIndex < assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
    }
  }, [sectionIndex]);

  const allQuestionsContent = () => {
    let data = sectionQustions[currentQuestionIndex].questionContents
      .map((ele) => ele.data)
      .join();
    return data;
  };

  let queryParams = {
    mode: "TEST",
  };

  const goToInstructionsScreen = () => {
    navigation.goBack();
    // dispatch(storeCurrentQuestionIndex(0));
  };

  const handleClick = (id) => {
    setSelected(id);
  };

  const isRadioSelected = (value) => {
    return selected === value;
  };
  const isCheckAnswerEnabled = () => {
    return selected !== null;
  };

  const getAssessmentInstructionById = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getAssessmentsByAssessmentId(accessToken, queryParams, assessmentId)
      .then((res) => {
        setAssessmentInstruction(res.data.assessmentSections);
      })
      .catch((error) => {
        if (error.response.status === 401) {
          navigation.navigate("Login");
        }
        console.log("assessmentInstructionError", error);
      });
  };

  // const saveAndMarkForReview = (questionId, answerId, currentIndex) => {
  //   let obj = {
  //     questionId: questionId,
  //     answerId: answerId,
  //     questionIndex: currentIndex,
  //     state: "REVIEW",
  //   };
  //   let lastQuestionIndex = sampleQuestion.questionsData.length - 1;
  //   if (lastQuestionIndex == currentQuestionIndex) {
  //     setCurrentQuestionIndex(currentQuestionIndex);
  //   } else {
  //     setCurrentQuestionIndex(currentQuestionIndex + 1);
  //   }
  //   dispatch(storeSaveAndMarkedForReviewData(obj));
  //   dispatch(storeCurrentQuestionIndex(currentQuestionIndex + 1));
  //   setSelected(null);
  // };

  // const markForReviewAndNext = () => {
  //   console.log("data2");
  // };

  // const saveAndNextQuestion = (status, currentQuestionIndex) => {
  //   isCheckAnswerEnabled();
  //   const updatedSectionQuestions = [...sectionQustions];
  //   updatedSectionQuestions[currentQuestionIndex]["state"] = status;
  //   console.log("scsczxc", updatedSectionQuestions);
  //   dispatch(storeCurrentQuestionIndex(currentQuestionIndex + 1));
  //   dispatch(storeQuestionGridData(updatedSectionQuestions));
  //   setCurrentQuestionIndex(currentQuestionIndex + 1);
  //   setSelected(null);
  // };

  // const saveAndNextQuestion = (status, currentQuestionIndex) => {
  //   const updatedSectionQuestions = [...sectionQustions];
  //   const questionToModify = updatedSectionQuestions[currentQuestionIndex];
  //   questionToModify.status = status;
  //   // setSectionQuestions(updatedSectionQuestions);
  //   // dispatch(storeCurrentQuestionIndex(currentQuestionIndex + 1)); 
  //   // dispatch(storeQuestionGridData(updatedSectionQuestions));
  //   // setCurrentQuestionIndex(currentQuestionIndex + 1);
  //   console.log(updatedSectionQuestions);
  //   setSelected(null)
  // };

 
  const saveAndNextQuestion = async (status,currentIndex) => {
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].status = status;
    setSectionQuestions(updatedSectionQuestions);
    setSelected(null);
    setCurrentQuestionIndex(currentIndex + 1);
    // setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    console.log(updatedSectionQuestions);
  };



  const openQuestionGridBottomSheet = () => {
    setQuestionGridBottomSheet(true);
    // dispatch(storeQuestionGridData(sectionQustions));
    // console.log('scsczxc',sectionQustions);
  };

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
              />
            )}
            <View>
              <TouchableOpacity
                style={[styles.button]}
                onPress={() => setFinishAssessmentBottomSheet(true)}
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
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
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
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    { color: Colors.white },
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

          {sectionQustions && (
            <MathJax
              mathJaxOptions={mmlOptions}
              html={allQuestionsContent()}
              style={[mathjaxStyles.mathjaxContainer]}
            />
          )}

          {sectionQustions &&
            sectionQustions[currentQuestionIndex].optionChoices.map(
              (item, index) =>
                item.answerChoiceContents.map((ele) => (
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
                            { color: Colors.white, flex: 1, marginLeft: "5%" },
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
                            html={ele.data}
                            style={[mathjaxStyles.mathjaxContainer]}
                          />
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))
            )}
          <FinishAssessmentBottomSheet
            finishAssessmentBottomSheet={finishAssessmentBottomSheet}
            setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet}
          />
          <QuestionGridBottomSheet
            questionGridBottomSheet={questionGridBottomSheet}
            setQuestionGridBottomSheet={setQuestionGridBottomSheet}
            sectionQustions={sectionQustions}
            currentQuestionIndex={currentQuestionIndex}
          />
          <BookmarkAndReportBottomSheet
            bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
            setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
          />
        </ScrollView>

        {/* <Toast
          ref={(ref) => {
            Toast.setRef(ref);
          }}
        /> */}

        <View
          style={{
            backgroundColor: "#100C17",
            padding: "2%",
            paddingLeft: "1%",
            paddingRight: "1%",
            height: 150,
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
            {/* <TouchableOpacity
              style={[
                styles.previousAndNextBtn,
                Layout.alignItemsCenter,
                Layout.row,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.buttonBackgroundColor },
              ]}
              onPress={() =>
                saveAndNextQuestion(
                  // sectionQustions.id,
                  // selected,
                  // currentQuestionIndex
                  "save",
                  "markForReview"
                )
              }
            > */}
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
              {/* <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightRegular,
                  { color: Colors.black },
                ]}
              >
                Save & Next
              </Text> */}
            </TouchableOpacity>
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
});
