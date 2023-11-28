// import {
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Image,
//   TextInput,
//   Modal,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import React, { useState, useEffect } from "react";
// import { useTheme } from "../../hooks";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useNavigation } from "@react-navigation/native";
// import { useRoute } from "@react-navigation/native";
// import Downarrow from "react-native-vector-icons/FontAwesome";
// import Tripledot from "react-native-vector-icons/Entypo";
// import { ScrollView } from "react-native-gesture-handler";
// import FinishAssessmentBottomSheet from "../CustomBottomSheet/FinishAssessmentBottomSheet";
// import QuestionGridBottomSheet from "../CustomBottomSheet/QuestionGridBottomSheet";
// import BookmarkAndReportBottomSheet from "../CustomBottomSheet/BookmarkAndReportBottomSheet";
// import { useDispatch } from "react-redux";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { assessmentSubmit } from "../../services/studentService";
// import { storeAssessmentSubmitData } from "../../store/assessmentSubmitData";
// import { ExperienceBottomSheet } from "../../components";
// import { userActivity } from "../../utils/userActivity";

// import {
//   PrimaryGradient,
//   MathJax,
//   Timer,
//   QuestionTable,
// } from "../../components";
// import { notifyMessage } from "../../utils/error-toast-API";

// let sectionId;
// let allSectionAnswers = [];
// let answers = [];
// let questionIdForReportQuestion;
// const Questions = (props) => {
//   const { Images, Fonts, Layout } = useTheme();
//   const navigation = useNavigation();
//   const dispatch = useDispatch();
//   const route = useRoute();
//   const {
//     assessmentId,
//     assessmentName,
//     productId,
//     scholarShipName,
//     getIdFromInstruction,
//   } = route.params;
//   const [selected, setSelected] = useState(null);
//   const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
//   const [sectionIndex, setSectionIndex] = useState(0);
//   const [sectionQustions, setSectionQuestions] = useState();
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] =
//     useState(false);
//   const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
//   const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
//     useState(false);
//   const [assessmentInstruction, setAssessmentInstruction] = useState([]);
//   const [questionAfterAddProperty, setQuestionAfterAddProperty] = useState([]);
//   const [visible, setVisible] = React.useState(true);
//   const [clickedButton, setClickedButton] = useState(null);
//   const [scrollViewHeight, setScrollViewHeight] = useState(0);
//   const [submittedManually, setSubmittedManually] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [totalTime, setTotalTime] = useState(0);
//   const [timeSpentForEachQuestion, setTimeSpentForEachQuestion] = useState(0);
//   const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
//   const [questionContent, setQuestionContent] = useState([]);

//   const mmlOptions = {
//     styles: {
//       "#formula": {
//         color: "white",
//         fontFamily: "Poppins-SemiBold",
//         fontSize: 24,
//       },
//     },
//     jax: ["input/MathML"],
//   };
//   const mathjaxStyles = {
//     mathjaxContainer: {
//       backgroundColor: "transparent",
//       fontFamily: "Poppins-SemiBold",
//     },
//   };
//   useEffect(() => {
//     const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}/Instructions/${assessmentId}/test`;
//     userActivity(tabPath);
//   }, []);
//   useEffect(() => {
//     console.log("selected", selected);
//   }, [selected]);

//   useEffect(() => {
//     setIsLoading(true);
//     if (
//       route.params &&
//       route.params.assessmentDetails.assessment.assessmentSections
//     ) {
//       setAssessmentInstruction(
//         route.params.assessmentDetails.assessment.assessmentSections
//       );
//       setIsLoading(false);
//     }
//     setTotalTime(route.params.assessmentDetails.assessment.totalTime);
//   }, [route.params]);

//   useEffect(() => {
//     if (sectionQustions) {
//       setQuestionContent(allQuestionsContent());
//     }
//   }, [sectionQustions, currentQuestionIndex]);
//   /// for setsection question index
//   useEffect(() => {
//     if (assessmentInstruction && assessmentInstruction.length) {
//       setSectionQuestions(assessmentInstruction[sectionIndex].questions);
//       sectionId = assessmentInstruction[sectionIndex].sectionName;
//     }
//   }, [assessmentInstruction]);

//   useEffect(() => {
//     if (sectionIndex < assessmentInstruction.length) {
//       setSectionQuestions(assessmentInstruction[sectionIndex].questions);
//       let allSectionsQuestionsAfterAddProperty = assessmentInstruction[
//         sectionIndex
//       ].questions.map((ques) => {
//         let obj = {
//           questionId: ques.id,
//           answers: [],
//           visited: false,
//           marked: false,
//           timeSpent: 0,
//         };
//         return obj;
//       });
//       let sectionQuestionsObj = {
//         sectionId: sectionId,
//         answers: [...allSectionsQuestionsAfterAddProperty],
//       };
//       setQuestionAfterAddProperty(sectionQuestionsObj);
//     }
//   }, [sectionIndex, assessmentInstruction]);

//   useEffect(() => {
//     let interval;
//     if (assessmentInstruction[sectionIndex]?.timeDuration) {
//       interval = setInterval(() => {
//         setTimeSpentForEachQuestion((prevTime) => prevTime + 1);
//       }, 1000);
//     }
//     return () => {
//       clearInterval(interval);
//     };
//   }, [assessmentInstruction[sectionIndex]?.timeDuration]);

//   const resetTimer = () => {
//     setTimeSpentForEachQuestion(0);
//   };

//   const handleContentLayout = (event) => {
//     const { height } = event.nativeEvent.layout;
//     setScrollViewHeight(height);
//   };

//   //OpenQuestionGridBottomsheet
//   const openQuestionGridBottomSheet = () => {
//     setQuestionGridBottomSheet(true);
//   };
//   //RenderQuestions
//   const allQuestionsContent = () => {
//     const qcs = sectionQustions
//       ? sectionQustions[currentQuestionIndex]?.questionContents
//       : null;
//     if (!qcs) return [];

//     let questionparts = [];
//     let currentQc = { contentType: "TEXT", data: "" };

//     for (const qc of qcs) {
//       if (qc.startPosition === "NEW_LINE") {
//         if (currentQc.data) {
//           questionparts.push(currentQc);
//         }
//         currentQc = { contentType: "TEXT", data: "" };
//       }

//       if (qc.contentType === "TEXT" && qc.data) {
//         currentQc.contentType = "TEXT";
//         currentQc.data += ` ${qc.data}`;
//       } else if (qc.contentType === "IMAGE" && qc.data) {
//         currentQc.contentType = "IMAGE";
//         currentQc.data = qc.data;
//       } else if (qc.contentType === "TABLE" && qc.dataTableContent) {
//         currentQc.contentType = "TABLE";
//         currentQc.data = qc.dataTableContent;
//       }
//     }
//     if (currentQc.data) {
//       questionparts.push(currentQc);
//     }
//     return questionparts;
//   };

//   // OptionSelected
//   const handleClick = (id) => {
//     setSelected(id);
//   };

//   //answerBottonBorderColor
//   const isRadioSelected = (value) => {
//     return selected === value;
//   };
//   //enableDisable
//   const isCheckAnswerEnabled = () => {
//     return selected !== null;
//   };

//   //saveQuestionsButton
//   const saveAndNextQuestion = async (status, currentIndex) => {
//     const updatedSectionQuestions = [...sectionQustions];
//     updatedSectionQuestions[currentQuestionIndex].status = status;
//     setSectionQuestions(updatedSectionQuestions);
//     if (status === "MARK_FOR_REVIEW_AND_NEXT") {
//       questionAfterAddProperty.answers[currentQuestionIndex].answers = [
//         selected,
//       ];
//       questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
//       questionAfterAddProperty.answers[currentQuestionIndex].marked = true;
//       questionAfterAddProperty.answers[currentQuestionIndex].timeSpent =
//         timeSpentForEachQuestion;
//       setQuestionAfterAddProperty(questionAfterAddProperty);
//     } else {
//       questionAfterAddProperty.answers[currentQuestionIndex].answers = [
//         selected,
//       ];
//       questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
//       questionAfterAddProperty.answers[currentQuestionIndex].marked = false;
//       questionAfterAddProperty.answers[currentQuestionIndex].timeSpent =
//         timeSpentForEachQuestion;
//       setQuestionAfterAddProperty(questionAfterAddProperty);
//     }
//     if (sectionQustions.length - 1 == currentIndex) {
//       setFinishAssessmentBottomSheet(true);
//     } else {
//       // Check if the maximum questions have been attempted, don't increment currentIndex.
//       if (
//         currentIndex < assessmentInstruction[sectionIndex]?.maxQuestionToAttempt
//       ) {
//         // 40 questions (0-39)
//         setCurrentQuestionIndex(currentIndex + 1);
//       } else {
//         // Display a modal indicating the maximum questions have been attempted.
//         Alert.alert(
//           "Maximum Questions Attempted",
//           "You have attempted the maximum number of questions."
//         );
//         console.log(
//           "Maximum Questions Attempted",
//           "You have attempted the maximum number of questions."
//         );
//       }
//     }

//     setClickedButton(status);
//     setSelected(null);
//     resetTimer();
//   };
//   //notAnsweredPropertyAdded
//   const getSectionIndex = (index) => {
//     if (
//       currentQuestionIndex != index &&
//       !sectionQustions[currentQuestionIndex].status
//     ) {
//       const updatedSectionQuestionsForNotAnswered = [...sectionQustions];
//       updatedSectionQuestionsForNotAnswered[currentQuestionIndex].status =
//         "NOt_Answered";
//       setSectionQuestions(updatedSectionQuestionsForNotAnswered);
//     }
//     setSelected(null);
//     questionAfterAddProperty.answers[index].answers.length != 0
//       ? handleClick(questionAfterAddProperty.answers[index].answers[0])
//       : null;
//     setCurrentQuestionIndex(index);
//     setQuestionGridBottomSheet(false);
//   };

//   const goToFinishTestSuccessScreen = async () => {
//     if (!submittedManually) {
//       // setSubmitting(true);
//       const accessToken = await AsyncStorage.getItem("accessToken");
//       allSectionAnswers.push(questionAfterAddProperty);
//       let submitBody = {
//         sectionAnswers: allSectionAnswers,
//       };
//       await assessmentSubmit(accessToken, getIdFromInstruction, submitBody)
//         .then((res) => {
//           setSubmitting(false);
//           dispatch(storeAssessmentSubmitData(res.data));
//           console.log("assessmentSubmit", res.data);
//           setRateUsBottomsheet(true);
//           allSectionAnswers = [];
//           setFinishAssessmentBottomSheet(false);
//         })
//         .catch((error) => {
//           setSubmitting(false);
//           if (error.response.status === 401 || error.code === "invalid_grant") {
//             navigation.reset({
//               index: 0,
//               routes: [{ name: "Login" }],
//             });
//             AsyncStorage.removeItem("accessToken");
//             notifyMessage("Token Expired");
//           } else {
//             notifyMessage("Something went wrong while finishing");
//           }
//           console.log("submitAssessment", error);
//         });
//     }
//   };

//   if (sectionQustions) {
//     questionIdForReportQuestion = sectionQustions[currentQuestionIndex]?.id;
//   }

//   return (
//     <View style={styles.container}>
//       {isLoading ? (
//         <View style={styles.loader}>
//           <ActivityIndicator
//             size="large"
//             color={Colors.buttonBackgroundColor}
//           />
//         </View>
//       ) : (
//         <View>
//           <View
//             style={[
//               Layout.rowReverse,
//               Layout.justifyContentBetween,
//               Layout.alignItemsCenter,
//               Layout.paddingForFullScreen,
//               { paddingBottom: 0 },
//             ]}
//           >
//             {/* <Cross
//               name="close"
//               color={"gray"}
//               size={28}
//               onPress={goToInstructionsScreen}
//             /> */}
//             <View
//               style={[
//                 Layout.alignItemsCenter,
//                 Layout.justifyContentBetween,
//                 Layout.row,
//                 {
//                   width: "57%",
//                   height: "auto",
//                   backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
//                   borderRadius: 16,
//                   padding: 8,
//                 },
//               ]}
//             >
//               {assessmentInstruction && assessmentInstruction.length ? (
//                 <Timer
//                   totalDuration={
//                     assessmentInstruction[sectionIndex]?.timeDuration
//                   }
//                   goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
//                 />
//               ) : null}
//               <TouchableOpacity
//                 onPress={() => setFinishAssessmentBottomSheet(true)}
//               >
//                 <PrimaryGradient styleProp={[styles.button]}>
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightLarge,
//                       { color: Colors.homeScreenSmallBtnText },
//                     ]}
//                   >
//                     FINISH
//                   </Text>
//                 </PrimaryGradient>
//               </TouchableOpacity>
//             </View>
//           </View>

//           {scholarShipName === "Scholarship Test" ? (
//             <Text
//               style={[
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightLarge,
//                 Layout.paddingForFullScreen,
//                 {
//                   color: Colors.white,
//                   marginTop: "8%",
//                   paddingTop: 0,
//                   paddingBottom: 0,
//                   opacity: Opacity.opacity,
//                 },
//               ]}
//             >
//               {scholarShipName}
//             </Text>
//           ) : (
//             <Text
//               style={[
//                 Fonts.fontSizeExtraSmall,
//                 Fonts.fontWeightLarge,
//                 Layout.paddingForFullScreen,
//                 {
//                   color: Colors.white,
//                   marginTop: "8%",
//                   paddingTop: 0,
//                   paddingBottom: 0,
//                   opacity: Opacity.opacity,
//                 },
//               ]}
//             >
//               {assessmentName}
//             </Text>
//           )}
//           {assessmentInstruction?.map((ele, i) => (
//             <View key={i}>
//               <View
//                 style={[
//                   Layout.row,
//                   Layout.justifyContentBetween,
//                   Layout.alignItemsCenter,
//                   Layout.paddingForFullScreen,
//                   { marginTop: "2%", paddingTop: 0, paddingBottom: 0 },
//                 ]}
//               >
//                 <TouchableOpacity onPress={openQuestionGridBottomSheet}>
//                   <View style={[Layout.row]}>
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightRegular,
//                         { color: "#27D4FA" },
//                       ]}
//                     >
//                       Section {ele.sectionName} - Question{" "}
//                       {currentQuestionIndex + 1}/
//                       {sectionQustions && sectionQustions.length}
//                     </Text>
//                     <Downarrow
//                       name="angle-down"
//                       color={"#27D4FA"}
//                       size={20}
//                       style={{ marginLeft: "3%", top: -3 }}
//                     />
//                   </View>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={() => setbookmarkAndReportBottomSheet(true)}
//                 >
//                   <Tripledot
//                     name="dots-three-vertical"
//                     color={"#FFFFFF"}
//                     size={20}
//                   />
//                 </TouchableOpacity>
//               </View>
//               <View
//                 style={[
//                   Layout.row,
//                   Layout.paddingForFullScreen,
//                   {
//                     margin: 12,
//                     marginLeft: 0,
//                     paddingTop: 0,
//                     paddingBottom: 0,
//                   },
//                 ]}
//               >
//                 <View
//                   style={[
//                     Layout.alignItemsCenter,
//                     {
//                       width: "22%",
//                       height: 25,
//                       backgroundColor:
//                         Colors.categoryScreenbuttonBackgroundColor,
//                       borderRadius: 8,
//                       padding: 5,
//                     },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       {
//                         color: Colors.white,
//                         opacity: Opacity.opacity,
//                         top: -1,
//                       },
//                     ]}
//                   >
//                     + {ele.positive} mark
//                   </Text>
//                 </View>
//                 <View
//                   style={[
//                     Layout.alignItemsCenter,
//                     {
//                       width: "22%",
//                       height: 25,
//                       backgroundColor:
//                         Colors.categoryScreenbuttonBackgroundColor,
//                       borderRadius: 8,
//                       padding: 5,
//                       marginLeft: "2%",
//                     },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeTiny,
//                       Fonts.fontWeightSmall,
//                       {
//                         color: Colors.white,
//                         opacity: Opacity.opacity,
//                         top: -1,
//                       },
//                     ]}
//                   >
//                     - {ele.negative} mark
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           ))}

//           <ScrollView
//           // onLayout={(event) => handleContentLayout(event)}
//             style={[
//               Layout.paddingForFullScreen,
//               {
//                 height: scrollViewHeight,
//                 paddingTop:0,
//                 paddingBottom: "100%",
//               },
//             ]}
//             overScrollMode="never"
//           >
//             {sectionQustions && questionContent?.length
//               ? questionContent.map((qcon, index) => (
//                   <View
//                     key={index}
//                     onLayout={(event) => handleContentLayout(event)}
//                     pointerEvents="none"
//                   >
//                     {qcon.contentType === "IMAGE" && (
//                       <Image
//                         source={{ uri: qcon.data }}
//                         style={{
//                           width: "100%",
//                           height: 215,
//                           borderRadius: 12,
//                           backgroundColor: "white",
//                           padding: 3,
//                           resizeMode: "contain",
//                         }}
//                       />
//                     )}
//                     {qcon.contentType === "TEXT" && (
//                       <MathJax
//                         mathJaxOptions={mmlOptions}
//                         html={`<div>${qcon.data}</div>`}
//                         style={[mathjaxStyles.mathjaxContainer]}
//                       />
//                     )}
//                     {qcon.contentType === "TABLE" && (
//                       <QuestionTable content={qcon.data} />
//                     )}
//                   </View>
//                 ))
//               : null}

//             {sectionQustions &&
//               sectionQustions.length > currentQuestionIndex &&
//               sectionQustions[currentQuestionIndex].optionChoices.map(
//                 (item, index) => {
//                   const id = item.id + sectionQustions[currentQuestionIndex].id;
//                   // const answerType =
//                   //   sectionQustions[currentQuestionIndex].answerRenderType;
//                   return (
//                     <TouchableOpacity
//                       key={id}
//                       onPress={() => handleClick(item.id)}
//                       style={{ marginTop: "0%" }}
//                     >
//                       <View
//                         style={[
//                           styles.SectionStyle,
//                           {
//                             borderColor: isRadioSelected(item.id)
//                               ? "#27D4FA"
//                               : "1px solid rgba(255, 255, 255, 0.2);",
//                           },
//                         ]}
//                         pointerEvents="none"
//                       >
//                         <View style={[Layout.rowHCenter]} pointerEvents="none">
//                           <Text
//                             style={[
//                               Fonts.fontSizeTiny,
//                               Fonts.fontWeightLarge,
//                               {
//                                 color: Colors.white,
//                                 flex: 1,
//                                 marginLeft: "5%",
//                               },
//                             ]}
//                           >
//                             {index === 0
//                               ? "A"
//                               : index === 1
//                               ? "B"
//                               : index === 2
//                               ? "C"
//                               : "D"}
//                           </Text>
//                           <View
//                             style={[
//                               Fonts.fontSizeTiny,
//                               Fonts.fontWeightSmall,
//                               {
//                                 color: Colors.white,
//                                 flex: 11,
//                               },
//                             ]}
//                           >
//                             {item.answerChoiceContents[0].data.startsWith(
//                               "https:"
//                             ) ? (
//                               <Image
//                                 source={{
//                                   uri: item.answerChoiceContents[0].data,
//                                 }}
//                                 style={{
//                                   width: "100%",
//                                   height: 300,
//                                   borderRadius: 12,
//                                   backgroundColor: "white",
//                                   padding: 3,
//                                 }}
//                               />
//                             ) : (
//                               <MathJax
//                                 mathJaxOptions={mmlOptions}
//                                 html={`<div>${item.answerChoiceContents[0].data}</div>`}
//                                 style={[mathjaxStyles.mathjaxContainer]}
//                               />
//                             )}
//                           </View>
//                         </View>
//                       </View>
//                     </TouchableOpacity>
//                   );
//                 }
//               )}
//           </ScrollView>
//         </View>
//       )}
//       {isLoading ? (
//         <View style={styles.loader}>
//           <ActivityIndicator
//             size="large"
//             color={Colors.buttonBackgroundColor}
//           />
//         </View>
//       ) : (
//         <View style={{ flex: 1, justifyContent: "flex-end" }}>
//           <View
//             style={{
//               backgroundColor: "#100C17",
//               paddingTop: "0%",
//               paddingLeft: "2%",
//               paddingRight: "2%",
//               paddingBottom: "2%",
//               height: scholarShipName === "Scholarship Test" ? 'auto' : 'auto',
//             }}
//           >
//             {scholarShipName === "Scholarship Test" ? null : (
//               <View style={[Layout.row, Layout.justifyContentBetween]}>
//                 <TouchableOpacity
//                   style={[
//                     styles.previousAndNextBtn,
//                     Layout.alignItemsCenter,
//                     Layout.row,
//                     Layout.justifyContentCenter,
//                     {
//                       backgroundColor: Colors.CardBackgroundColor,
//                       opacity: isCheckAnswerEnabled() ? 1 : 0.5,
//                       borderColor: Colors.white,
//                       borderWidth: 1,
//                     },
//                     clickedButton === "SaveAndMarkForReview" &&
//                       styles.clickedButton,
//                   ]}
//                   disabled={!isCheckAnswerEnabled()}
//                   onPress={() =>
//                     saveAndNextQuestion(
//                       "SAVE_AND_MARK_FOR_REVIEW",
//                       currentQuestionIndex
//                     )
//                   }
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeSmall,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.buttonTextColor, marginLeft: "6%" },
//                     ]}
//                   >
//                     Save & mark for review
//                   </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={[
//                     styles.previousAndNextBtn,
//                     Layout.alignItemsCenter,
//                     Layout.row,
//                     Layout.justifyContentCenter,
//                     {
//                       backgroundColor: Colors.CardBackgroundColor,
//                       opacity: isCheckAnswerEnabled() ? 1 : 0.5,
//                       borderColor: Colors.white,
//                       borderWidth: 1,
//                     },
//                   ]}
//                   disabled={!isCheckAnswerEnabled()}
//                   onPress={() =>
//                     saveAndNextQuestion(
//                       "MARK_FOR_REVIEW_AND_NEXT",
//                       currentQuestionIndex
//                     )
//                   }
//                 >
//                   <Text
//                     style={[
//                       Fonts.fontSizeSmall,
//                       Fonts.fontWeightSmall,
//                       { color: Colors.buttonTextColor },
//                     ]}
//                   >
//                     Mark for review & next
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//             )}

//             <View style={[Layout.row, Layout.justifyContentBetween]}>
//               <TouchableOpacity
//                 style={[
//                   styles.previousAndNextBtn,
//                   Layout.alignItemsCenter,
//                   Layout.row,
//                   Layout.justifyContentCenter,
//                   {
//                     backgroundColor: Colors.CardBackgroundColor,
//                     opacity: isCheckAnswerEnabled() ? 1 : 0.5,
//                     borderColor: Colors.white,
//                     borderWidth: 1,
//                   },
//                 ]}
//                 disabled={!isCheckAnswerEnabled()}
//                 onPress={() => handleClick("")}
//               >
//                 <Text
//                   style={[
//                     Fonts.fontSizeSmall,
//                     Fonts.fontWeightSmall,
//                     { marginLeft: "6%", color: Colors.buttonTextColor },
//                   ]}
//                 >
//                   Clear Response
//                 </Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[
//                   styles.previousAndNextBtn,
//                   Layout.alignItemsCenter,
//                   Layout.row,
//                   Layout.justifyContentCenter,
//                   {
//                     backgroundColor: Colors.CardBackgroundColor,
//                     opacity: isCheckAnswerEnabled() ? 1 : 0.5,
//                     borderColor: Colors.white,
//                     borderWidth: 1,
//                   },
//                 ]}
//                 disabled={!isCheckAnswerEnabled()}
//                 onPress={() =>
//                   saveAndNextQuestion("SAVE_AND_NEXT", currentQuestionIndex)
//                 }
//               >
//                 <Text
//                   style={[
//                     Fonts.fontSizeSmall,
//                     Fonts.fontWeightSmall,
//                     { marginLeft: "6%", color: Colors.buttonTextColor },
//                   ]}
//                 >
//                   Save & Next
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       )}
//       <View>
//         <FinishAssessmentBottomSheet
//           finishAssessmentBottomSheet={finishAssessmentBottomSheet}
//           setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet}
//           goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
//           sectionQustions={sectionQustions}
//           sectionId={sectionId}
//           answers={answers}
//           assessmentId={assessmentId}
//           productId={productId}
//           setSubmittedManually={setSubmittedManually}
//           setSubmitting={setSubmitting}
//           submitting={submitting}
//         />
//         <ExperienceBottomSheet
//           setRateUsBottomsheet={setRateUsBottomsheet}
//           rateUsBottomSheet={rateUsBottomSheet}
//           assessmentId={assessmentId}
//           type={"ASSESSMENT"}
//           totalTime={totalTime}
//           timeSpentForEachQuestion={timeSpentForEachQuestion}
//           scholarShipName={scholarShipName}
//         />
//         <QuestionGridBottomSheet
//           questionGridBottomSheet={questionGridBottomSheet}
//           setQuestionGridBottomSheet={setQuestionGridBottomSheet}
//           sectionQustions={sectionQustions}
//           currentQuestionIndex={currentQuestionIndex}
//           getSectionIndex={getSectionIndex}
//           openFrom={"assessment"}
//           assessmentInstruction={assessmentInstruction}
//           scholarShipName={scholarShipName}
//         />
//         <BookmarkAndReportBottomSheet
//           bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
//           setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
//           visible={visible}
//           setVisible={setVisible}
//           questionIdForReportQuestion={questionIdForReportQuestion}
//         />
//       </View>
//     </View>
//   );
// };
// export default Questions;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: "100%",
//     backgroundColor: Colors.screenBackgroundColor,
//   },
//   loader: {
//     minHeight: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   header: {
//     height: 50,
//     backgroundColor: "lightblue",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   contentText: {
//     fontSize: 16,
//   },

//   SectionStyle: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 1,
//     width: "100%",
//     height: "auto",
//     minHeight: 50,
//     borderRadius: 10,
//     margin: 6,
//     marginLeft: 0,
//   },
//   ImageStyle: {
//     padding: 10,
//     margin: 5,
//     height: 25,
//     width: 25,
//     resizeMode: "contain",
//     alignItems: "center",
//   },
//   touchablebutton: {
//     alignItems: "center",
//     backgroundColor: "#DDDDDD",
//     padding: 10,
//   },
//   button: {
//     backgroundColor: Colors.buttonBackgroundColor,
//     padding: 5,
//     paddingTop: 7,
//     borderRadius: 9,
//     paddingLeft: 25,
//     paddingRight: 25,
//     alignItems: "center",
//   },
//   previousAndNextBtn: {
//     width: "49%",
//     height: 48,
//     borderRadius: 9,
//     marginTop: "2%",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   clickedButton: {
//     backgroundColor: "red", // Change the background color for clicked button
//   },
// });

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import Downarrow from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import FinishAssessmentBottomSheet from "../CustomBottomSheet/FinishAssessmentBottomSheet";
import QuestionGridBottomSheet from "../CustomBottomSheet/QuestionGridBottomSheet";
import BookmarkAndReportBottomSheet from "../CustomBottomSheet/BookmarkAndReportBottomSheet";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { assessmentSubmit } from "../../services/studentService";
import { storeAssessmentSubmitData } from "../../store/assessmentSubmitData";
import { ExperienceBottomSheet } from "../../components";
import { userActivity } from "../../utils/userActivity";

import {
  PrimaryGradient,
  MathJax,
  Timer,
  QuestionTable,
} from "../../components";
import { notifyMessage } from "../../utils/error-toast-API";

let sectionId;
let allSectionAnswers = [];
let answers = [];
let questionIdForReportQuestion;
const Questions = (props) => {
  const { Images, Fonts, Layout } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const route = useRoute();
  const {
    assessmentId,
    assessmentName,
    productId,
    scholarShipName,
    getIdFromInstruction,
  } = route.params;
  const [selected, setSelected] = useState(null);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [sectionQustions, setSectionQuestions] = useState();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] =
    useState(false);
  const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
  const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] =
    useState(false);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);
  const [questionAfterAddProperty, setQuestionAfterAddProperty] = useState([]);
  const [visible, setVisible] = React.useState(true);
  const [clickedButton, setClickedButton] = useState(null);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [submittedManually, setSubmittedManually] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [totalTime, setTotalTime] = useState(0);
  const [timeSpentForEachQuestion, setTimeSpentForEachQuestion] = useState(0);
  const [rateUsBottomSheet, setRateUsBottomsheet] = useState(false);
  const [questionContent, setQuestionContent] = useState([]);

  const mmlOptions = {
    styles: {
      "#formula": {
        color: "white",
        fontFamily: "Poppins-SemiBold",
        fontSize: 24,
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
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}/Instructions/${assessmentId}/test`;
    userActivity(tabPath);
  }, []);
  useEffect(() => {
    console.log("selected", selected);
  }, [selected]);

  useEffect(() => {
    setIsLoading(true);
    if (
      route.params &&
      route.params.assessmentDetails.assessment.assessmentSections
    ) {
      setAssessmentInstruction(
        route.params.assessmentDetails.assessment.assessmentSections
      );
      setIsLoading(false);
    }
    setTotalTime(route.params.assessmentDetails.assessment.totalTime);
  }, [route.params]);

  useEffect(() => {
    if (sectionQustions) {
      setQuestionContent(allQuestionsContent());
    }
  }, [sectionQustions, currentQuestionIndex]);
  /// for setsection question index
  useEffect(() => {
    if (assessmentInstruction && assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
      sectionId = assessmentInstruction[sectionIndex].sectionName;
    }
  }, [assessmentInstruction]);

  useEffect(() => {
    if (sectionIndex < assessmentInstruction.length) {
      setSectionQuestions(assessmentInstruction[sectionIndex].questions);
      let allSectionsQuestionsAfterAddProperty = assessmentInstruction[
        sectionIndex
      ].questions.map((ques) => {
        let obj = {
          questionId: ques.id,
          answers: [],
          visited: false,
          marked: false,
          timeSpent: 0,
        };
        return obj;
      });
      let sectionQuestionsObj = {
        sectionId: sectionId,
        answers: [...allSectionsQuestionsAfterAddProperty],
      };
      setQuestionAfterAddProperty(sectionQuestionsObj);
    }
  }, [sectionIndex, assessmentInstruction]);

  useEffect(() => {
    let interval;
    if (assessmentInstruction[sectionIndex]?.timeDuration) {
      interval = setInterval(() => {
        setTimeSpentForEachQuestion((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => {
      clearInterval(interval);
    };
  }, [assessmentInstruction[sectionIndex]?.timeDuration]);

  const resetTimer = () => {
    setTimeSpentForEachQuestion(0);
  };

  const handleContentLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setScrollViewHeight(height);
  };

  //OpenQuestionGridBottomsheet
  const openQuestionGridBottomSheet = () => {
    setQuestionGridBottomSheet(true);
  };
  //RenderQuestions
  const allQuestionsContent = () => {
    const qcs = sectionQustions
      ? sectionQustions[currentQuestionIndex]?.questionContents
      : null;
    if (!qcs) return [];

    let questionparts = [];
    let currentQc = { contentType: "TEXT", data: "" };

    for (const qc of qcs) {
      if (qc.startPosition === "NEW_LINE") {
        if (currentQc.data) {
          questionparts.push(currentQc);
        }
        currentQc = { contentType: "TEXT", data: "" };
      }

      if (qc.contentType === "TEXT" && qc.data) {
        currentQc.contentType = "TEXT";
        currentQc.data += ` ${qc.data}`;
      } else if (qc.contentType === "IMAGE" && qc.data) {
        currentQc.contentType = "IMAGE";
        currentQc.data = qc.data;
      } else if (qc.contentType === "TABLE" && qc.dataTableContent) {
        currentQc.contentType = "TABLE";
        currentQc.data = qc.dataTableContent;
      }
    }
    if (currentQc.data) {
      questionparts.push(currentQc);
    }
    return questionparts;
  };

  // OptionSelected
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

  //saveQuestionsButton
  const saveAndNextQuestion = async (status, currentIndex) => {
    const updatedSectionQuestions = [...sectionQustions];
    updatedSectionQuestions[currentQuestionIndex].status = status;
    setSectionQuestions(updatedSectionQuestions);
    if (status === "MARK_FOR_REVIEW_AND_NEXT") {
      questionAfterAddProperty.answers[currentQuestionIndex].answers = [
        selected,
      ];
      questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
      questionAfterAddProperty.answers[currentQuestionIndex].marked = true;
      questionAfterAddProperty.answers[currentQuestionIndex].timeSpent =
        timeSpentForEachQuestion;
      setQuestionAfterAddProperty(questionAfterAddProperty);
    } else {
      questionAfterAddProperty.answers[currentQuestionIndex].answers = [
        selected,
      ];
      questionAfterAddProperty.answers[currentQuestionIndex].visited = true;
      questionAfterAddProperty.answers[currentQuestionIndex].marked = false;
      questionAfterAddProperty.answers[currentQuestionIndex].timeSpent =
        timeSpentForEachQuestion;
      setQuestionAfterAddProperty(questionAfterAddProperty);
    }
    if (sectionQustions.length - 1 == currentIndex) {
      setFinishAssessmentBottomSheet(true);
    } else {
      // Check if the maximum questions have been attempted, don't increment currentIndex.
      if (
        currentIndex < assessmentInstruction[sectionIndex]?.maxQuestionToAttempt
      ) {
        // 40 questions (0-39)
        setCurrentQuestionIndex(currentIndex + 1);
      } else {
        // Display a modal indicating the maximum questions have been attempted.
        Alert.alert(
          "Maximum Questions Attempted",
          "You have attempted the maximum number of questions."
        );
        console.log(
          "Maximum Questions Attempted",
          "You have attempted the maximum number of questions."
        );
      }
    }

    setClickedButton(status);
    setSelected(null);
    resetTimer();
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
    setSelected(null);
    questionAfterAddProperty.answers[index].answers.length != 0
      ? handleClick(questionAfterAddProperty.answers[index].answers[0])
      : null;
    setCurrentQuestionIndex(index);
    setQuestionGridBottomSheet(false);
  };

  const goToFinishTestSuccessScreen = async () => {
    if (!submittedManually) {
      // setSubmitting(true);
      const accessToken = await AsyncStorage.getItem("accessToken");
      allSectionAnswers.push(questionAfterAddProperty);
      let submitBody = {
        sectionAnswers: allSectionAnswers,
      };
      await assessmentSubmit(accessToken, getIdFromInstruction, submitBody)
        .then((res) => {
          setSubmitting(false);
          dispatch(storeAssessmentSubmitData(res.data));
          console.log("assessmentSubmit", res.data);
          setRateUsBottomsheet(true);
          allSectionAnswers = [];
          setFinishAssessmentBottomSheet(false);
        })
        .catch((error) => {
          setSubmitting(false);
          if (error.response.status === 401 || error.code === "invalid_grant") {
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            });
            AsyncStorage.removeItem("accessToken");
            notifyMessage("Token Expired");
          } else {
            notifyMessage("Something went wrong while finishing");
          }
          console.log("submitAssessment", error);
        });
    }
  };

  if (sectionQustions) {
    questionIdForReportQuestion = sectionQustions[currentQuestionIndex]?.id;
  }

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <>
          <View
            style={[
              Layout.rowReverse,
              Layout.justifyContentBetween,
              Layout.alignItemsCenter,
              Layout.paddingForFullScreen,
              { paddingBottom: 0 },
            ]}
          >
            {/* <Cross
              name="close"
              color={"gray"}
              size={28}
              onPress={goToInstructionsScreen}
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
              {assessmentInstruction && assessmentInstruction.length ? (
                <Timer
                  totalDuration={
                    assessmentInstruction[sectionIndex]?.timeDuration
                  }
                  goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
                />
              ) : null}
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

          {scholarShipName === "Scholarship Test" ? (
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
              {scholarShipName}
            </Text>
          ) : (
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
              {assessmentName}
            </Text>
          )}
          {assessmentInstruction?.map((ele, i) => (
            <View key={i}>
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
                  {
                    margin: 12,
                    marginLeft: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                  },
                ]}
              >
                <View
                  style={[
                    Layout.alignItemsCenter,
                    {
                      width: "22%",
                      height: 25,
                      backgroundColor:
                        Colors.categoryScreenbuttonBackgroundColor,
                      borderRadius: 8,
                      padding: 5,
                    },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        top: -1,
                      },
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
                      backgroundColor:
                        Colors.categoryScreenbuttonBackgroundColor,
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
                      {
                        color: Colors.white,
                        opacity: Opacity.opacity,
                        top: -1,
                      },
                    ]}
                  >
                    - {ele.negative} mark
                  </Text>
                </View>
              </View>
            </View>
          ))}

          <ScrollView overScrollMode="never">
            <View
              style={[
                Layout.paddingForFullScreen,
                {
                  // height: scrollViewHeight,
                  paddingTop: 0,
                  paddingBottom: "50%",
                },
              ]}
            >
              {sectionQustions && questionContent?.length
                ? questionContent.map((qcon, index) => (
                    <View
                      key={index}
                      onLayout={(event) => handleContentLayout(event)}
                      pointerEvents="none"
                    >
                      {qcon.contentType === "IMAGE" && (
                        <Image
                          source={{ uri: qcon.data }}
                          style={{
                            width: "100%",
                            height: 215,
                            borderRadius: 12,
                            backgroundColor: "white",
                            padding: 3,
                            resizeMode: "contain",
                          }}
                        />
                      )}
                      {qcon.contentType === "TEXT" && (
                        <MathJax
                          mathJaxOptions={mmlOptions}
                          html={`<div>${qcon.data}</div>`}
                          style={[mathjaxStyles.mathjaxContainer]}
                        />
                      )}
                      {qcon.contentType === "TABLE" && (
                        <QuestionTable content={qcon.data} />
                      )}
                    </View>
                  ))
                : null}

              {sectionQustions &&
                sectionQustions.length > currentQuestionIndex &&
                sectionQustions[currentQuestionIndex].optionChoices.map(
                  (item, index) => {
                    const id =
                      item.id + sectionQustions[currentQuestionIndex].id;
                    // const answerType =
                    //   sectionQustions[currentQuestionIndex].answerRenderType;
                    return (
                      <TouchableOpacity
                        key={id}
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
                          pointerEvents="none"
                        >
                          <View
                            style={[Layout.rowHCenter]}
                            pointerEvents="none"
                          >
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
                              {item.answerChoiceContents[0].data.startsWith(
                                "https:"
                              ) ? (
                                <Image
                                  source={{
                                    uri: item.answerChoiceContents[0].data,
                                  }}
                                  style={{
                                    width: "100%",
                                    height: 300,
                                    borderRadius: 12,
                                    backgroundColor: "white",
                                    padding: 3,
                                  }}
                                />
                              ) : (
                                <MathJax
                                  mathJaxOptions={mmlOptions}
                                  html={`<div>${item.answerChoiceContents[0].data}</div>`}
                                  style={[mathjaxStyles.mathjaxContainer]}
                                />
                              )}
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  }
                )}
            </View>
          </ScrollView>
        </>
      )}
      <View style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color={Colors.buttonBackgroundColor}
            />
          </View>
        ) : (
          <View>
            <View
              style={{
                backgroundColor: "#100C17",
                paddingTop: "0%",
                paddingLeft: "2%",
                paddingRight: "2%",
                paddingBottom: "2%",
                height:
                  scholarShipName === "Scholarship Test" ? "auto" : "auto",
              }}
            >
              {scholarShipName === "Scholarship Test" ? null : (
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
                        borderColor: Colors.white,
                        borderWidth: 1,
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
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.buttonTextColor, marginLeft: "6%" },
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
                        borderColor: Colors.white,
                        borderWidth: 1,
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
                        Fonts.fontSizeSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.buttonTextColor },
                      ]}
                    >
                      Mark for review & next
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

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
                      borderColor: Colors.white,
                      borderWidth: 1,
                    },
                  ]}
                  disabled={!isCheckAnswerEnabled()}
                  onPress={() => handleClick("")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { marginLeft: "6%", color: Colors.buttonTextColor },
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
                      borderColor: Colors.white,
                      borderWidth: 1,
                    },
                  ]}
                  disabled={!isCheckAnswerEnabled()}
                  onPress={() =>
                    saveAndNextQuestion("SAVE_AND_NEXT", currentQuestionIndex)
                  }
                >
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { marginLeft: "6%", color: Colors.buttonTextColor },
                    ]}
                  >
                    Save & Next
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
      <View>
        <FinishAssessmentBottomSheet
          finishAssessmentBottomSheet={finishAssessmentBottomSheet}
          setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet}
          goToFinishTestSuccessScreen={goToFinishTestSuccessScreen}
          sectionQustions={sectionQustions}
          sectionId={sectionId}
          answers={answers}
          assessmentId={assessmentId}
          productId={productId}
          setSubmittedManually={setSubmittedManually}
          setSubmitting={setSubmitting}
          submitting={submitting}
        />
        <ExperienceBottomSheet
          setRateUsBottomsheet={setRateUsBottomsheet}
          rateUsBottomSheet={rateUsBottomSheet}
          assessmentId={assessmentId}
          type={"ASSESSMENT"}
          totalTime={totalTime}
          timeSpentForEachQuestion={timeSpentForEachQuestion}
          scholarShipName={scholarShipName}
        />
        <QuestionGridBottomSheet
          questionGridBottomSheet={questionGridBottomSheet}
          setQuestionGridBottomSheet={setQuestionGridBottomSheet}
          sectionQustions={sectionQustions}
          currentQuestionIndex={currentQuestionIndex}
          getSectionIndex={getSectionIndex}
          openFrom={"assessment"}
          assessmentInstruction={assessmentInstruction}
          scholarShipName={scholarShipName}
        />
        <BookmarkAndReportBottomSheet
          bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet}
          setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet}
          visible={visible}
          setVisible={setVisible}
          questionIdForReportQuestion={questionIdForReportQuestion}
          type={"ASSESSMENT"}
          assessmentId={assessmentId}
        />
      </View>
    </View>
  );
};
export default Questions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
    height: "auto",
    minHeight: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
  },
  ImageStyle: {
    padding: 10,
    margin: 5,
    height: 25,
    width: 25,
    resizeMode: "contain",
    alignItems: "center",
  },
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
  clickedButton: {
    backgroundColor: "red", // Change the background color for clicked button
  },
});
