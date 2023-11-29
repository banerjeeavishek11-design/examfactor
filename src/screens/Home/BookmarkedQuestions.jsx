// import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
// import React, { useState } from "react";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import { useRoute, useNavigation } from "@react-navigation/native";
// import FontAwesome from "react-native-vector-icons/FontAwesome";
// import Tripledot from "react-native-vector-icons/Entypo";
// import { ScrollView } from "react-native-gesture-handler";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { BookmarkQuestionsFilterBottomsheet, MathJax } from "../../components";
// import { getChaptersWithTopics } from "../../services/filterChapterService";

// const BookmarkedQuestions = () => {
//   const { Layout, Images, Fonts } = useTheme();
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { allBookmarkedQuestionsDetails } = route.params;
//   const [
//     bookmarkQuestionsFilterBottomsheetVisible,
//     setBookmarkQuestionsFilterBottomsheetVisible,
//   ] = useState(false);
//   const [allChapterWithTopics, setAllChapterWithTopics] = useState([]);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [scrollViewHeight, setScrollViewHeight] = useState(0);

//   console.log("allBookmarkedQuestionsDetails", allBookmarkedQuestionsDetails);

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

//   let subjectIdOfBookmarkSubject =
//     allBookmarkedQuestionsDetails[0]?.question.subjectCode;

//   const goToFilterScreen = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     await getChaptersWithTopics(accessToken, subjectIdOfBookmarkSubject)
//       .then((res) => {
//         // console.log(res.data.chapters);
//         setAllChapterWithTopics(res.data.chapters);
//         setBookmarkQuestionsFilterBottomsheetVisible(true);
//       })
//       .catch((error) => {
//         console.log("error_From_Chapter_Filter", error);
//       });
//   };

//   const handleContentLayout = (event) => {
//     const { height } = event.nativeEvent.layout;
//     // Set the height of the ScrollView based on the content's height
//     setScrollViewHeight(height);
//   };

//   const allQuestionsContent = () => {
//     const qcs = allBookmarkedQuestionsDetails
//       ? allBookmarkedQuestionsDetails[currentQuestionIndex].question
//           .questionContents
//       : null;
//     console.log("qcs", qcs);
//     if (!qcs) return [];

//     let questionparts = [];
//     let currentQc = "";

//     for (const qc of qcs) {
//       if (qc.startPosition === "NEW_LINE") {
//         if (currentQc.trim()) {
//           questionparts.push(currentQc.trim());
//         }
//         currentQc = "";
//       }

//       if (qc.contentType === "TEXT") {
//         currentQc += ` ${qc.data}`;
//       } else if (qc.contentType === "IMAGE") {
//         currentQc = qc.data;
//       }
//     }
//     if (currentQc.trim()) {
//       questionparts.push(currentQc.trim());
//     }
//     return questionparts;
//   };

//   const allQuestionsSolutions = () => {
//     const qcs = allBookmarkedQuestionsDetails[currentQuestionIndex].question
//       .solution
//       ? allBookmarkedQuestionsDetails[currentQuestionIndex].question.solution
//       : null;
//     if (!qcs) return [];

//     let questionparts = [];
//     let currentQc = "";

//     for (const qc of qcs) {
//       if (qc.startPosition === "NEW_LINE") {
//         if (currentQc.trim()) {
//           questionparts.push(currentQc.trim());
//         }
//         currentQc = "";
//       }

//       if (qc.contentType === "TEXT") {
//         currentQc += ` ${qc.data}`;
//       } else if (qc.contentType === "IMAGE") {
//         currentQc = qc.data;
//       }
//     }
//     if (currentQc.trim()) {
//       questionparts.push(currentQc.trim());
//     }
//     return questionparts;
//   };

//   const goToNextQuestion = () => {
//     if (currentQuestionIndex < allBookmarkedQuestionsDetails.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//     }
//   };

//   // Function to navigate to the previous question
//   const goToPreviousQuestion = () => {
//     if (currentQuestionIndex > 0) {
//       setCurrentQuestionIndex(currentQuestionIndex - 1);
//     }
//   };

//   const questionContent = allQuestionsContent();
//   const questionsSolutions = allQuestionsSolutions();

//   return (
//     <View style={[Layout.container]}>
//       <View style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}>
//         <View
//           style={[
//             Layout.row,
//             Layout.alignItemsCenter,
//             Layout.justifyContentBetween,
//             { paddingBottom: "3%" },
//           ]}
//         >
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <View
//               style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
//             >
//               <Image
//                 style={{
//                   width: 7,
//                   height: 11,
//                   tintColor: Colors.streakTextColor,
//                   top: -1,
//                 }}
//                 source={Images.header.backArrow}
//                 resizeMode={"contain"}
//               />
//               <Text
//                 style={[
//                   Fonts.fontSizeExtraSmall,
//                   Fonts.fontWeightLarge,
//                   { color: Colors.streakTextColor, marginLeft: "2%" },
//                 ]}
//               >
//                 Bookmarked Questions
//               </Text>
//             </View>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={goToFilterScreen}>
//             <FontAwesome name="sliders" color={"#fff"} size={20} />
//           </TouchableOpacity>
//         </View>
//         <ScrollView>
//           <View
//             style={[
//               Layout.fullWidth,
//               Layout.paddingForCard,
//               Layout.autoHeight,
//               {
//                 backgroundColor: Colors.CardBackgroundColor,
//                 borderRadius: 16,
//                 marginBottom: "4%",
//               },
//             ]}
//           >
//             <Text style={[{ color: Colors.white }]}>
//               Question {currentQuestionIndex + 1}/
//               {allBookmarkedQuestionsDetails.length}
//             </Text>
//             <View style={[Layout.row, Layout.justifyContentBetween]}>
//               <View style={{ width: "85%", height: "auto" }}>
//                 {allBookmarkedQuestionsDetails &&
//                   questionContent &&
//                   questionContent?.map((qcon, index) => (
//                     <View
//                       key={index}
//                       onLayout={(event) => handleContentLayout(event)}
//                     >
//                       {qcon.startsWith("https:") ? (
//                         <Image
//                           source={{ uri: qcon }}
//                           style={{
//                             width: "100%",
//                             height: 215,
//                             borderRadius: 12,
//                             backgroundColor: "white",
//                             padding: 3,
//                           }}
//                         />
//                       ) : (
//                         <MathJax
//                           mathJaxOptions={mmlOptions}
//                           html={`<div>${qcon}</div>`}
//                           style={[mathjaxStyles.mathjaxContainer]}
//                         />
//                       )}
//                     </View>
//                   ))}
//                 {allBookmarkedQuestionsDetails &&
//                   allBookmarkedQuestionsDetails[
//                     currentQuestionIndex
//                   ].question?.answerChoices?.map((item, index) => {
//                     const id =
//                       item.id +
//                       allBookmarkedQuestionsDetails[currentQuestionIndex]
//                         .question.id;
//                     return (
//                       <TouchableOpacity
//                         key={id}
//                         // onPress={() => handleClick(item.id)}
//                         style={{ marginTop: "0%" }}
//                       >
//                         <View
//                           style={[
//                             styles.SectionStyle,
//                             // {
//                             //   borderColor: isRadioSelected(item.id)
//                             //     ? "#27D4FA"
//                             //     : "1px solid rgba(255, 255, 255, 0.2);",
//                             // },
//                           ]}
//                         >
//                           <View style={[Layout.rowHCenter]}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 {
//                                   color: Colors.white,
//                                   flex: 1,
//                                   marginLeft: "5%",
//                                 },
//                               ]}
//                             >
//                               {index === 0
//                                 ? "A"
//                                 : index === 1
//                                 ? "B"
//                                 : index === 2
//                                 ? "C"
//                                 : "D"}
//                             </Text>
//                             <View
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightSmall,
//                                 {
//                                   color: Colors.white,
//                                   flex: 11,
//                                 },
//                               ]}
//                             >
//                               <MathJax
//                                 mathJaxOptions={mmlOptions}
//                                 html={`<div>${item.answerChoiceContents[0].data}</div>`}
//                                 style={[mathjaxStyles.mathjaxContainer]}
//                               />
//                             </View>
//                           </View>
//                         </View>
//                       </TouchableOpacity>
//                     );
//                   })}

//                 <Text style={{ color: "white" }}>Solution</Text>
//                 {allBookmarkedQuestionsDetails[currentQuestionIndex].question
//                   .solution &&
//                   questionsSolutions &&
//                   questionsSolutions.map((qcon, index) => (
//                     <View key={index}>
//                       {qcon.startsWith("https:") ? (
//                         <Image
//                           source={{ uri: qcon }}
//                           style={{
//                             width: "100%",
//                             height: 215,
//                             borderRadius: 12,
//                             backgroundColor: "white",
//                             padding: 3,
//                           }}
//                         />
//                       ) : (
//                         <MathJax
//                           mathJaxOptions={mmlOptions}
//                           html={`<div>${qcon}</div>`}
//                           style={[mathjaxStyles.mathjaxContainer]}
//                         />
//                       )}
//                     </View>
//                   ))}
//               </View>
//               <TouchableOpacity>
//                 <Tripledot
//                   name="dots-three-vertical"
//                   color={"#FFFFFF"}
//                   size={20}
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>
//         </ScrollView>
//         <TouchableOpacity onPress={goToPreviousQuestion}>
//           <View style={styles.previousAndNextBtn}>
//             <Text>Previous</Text>
//           </View>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={goToNextQuestion}>
//           <View style={styles.previousAndNextBtn}>
//             <Text>Next</Text>
//           </View>
//         </TouchableOpacity>
//       </View>
//       <BookmarkQuestionsFilterBottomsheet
//         setBookmarkQuestionsFilterBottomsheetVisible={
//           setBookmarkQuestionsFilterBottomsheetVisible
//         }
//         bookmarkQuestionsFilterBottomsheetVisible={
//           bookmarkQuestionsFilterBottomsheetVisible
//         }
//         allChapterWithTopics={allChapterWithTopics}
//       />
//     </View>
//   );
// };

// export default BookmarkedQuestions;

// const styles = StyleSheet.create({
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
//   previousAndNextBtn: {
//     width: "49%",
//     height: 48,
//     borderRadius: 9,
//     marginTop: "2%",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor:'red'
//   },
// });

import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  BookmarkQuestionsFilterBottomsheet,
  MathJax,
  PrimaryGradient,
} from "../../components";
import { getChaptersWithTopics } from "../../services/filterChapterService";
import {
  bookMarkedQuestionsList,
  removeBookmarksQuestions,
} from "../../services/bookmarkService";
import { userActivity } from "../../utils/userActivity";

const BookmarkedQuestions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { subjectCodeForGetBookmarkData,allBookmarkedQuestionsDetails,getBookmarkQuestions } = route.params;
  const [
    bookmarkQuestionsFilterBottomsheetVisible,
    setBookmarkQuestionsFilterBottomsheetVisible,
  ] = useState(false);
  const [allChapterWithTopics, setAllChapterWithTopics] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [isLastQuestion, setIsLastQuestion] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // const [bookmarkedQuestionCountAfterRemove,setBookmarkedQuestionCountAfterRemove] = useState()
  // const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] =
  //   useState([]);

  useEffect(() => {
    // getBookmarkQuestions();
    const tabPath = `/post-login/HomeTab/SubjectInsights/BookmarkedQuestionsc`;
    userActivity(tabPath);
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    setIsLastQuestion(
      currentQuestionIndex >= allBookmarkedQuestionsDetails.length - 1
    );
  }, [currentQuestionIndex, allBookmarkedQuestionsDetails]);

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

  // const getBookmarkQuestions = async () => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   await bookMarkedQuestionsList(accessToken, subjectCodeForGetBookmarkData)
  //     .then((res) => {
  //       console.log("resFromBOOKMARKqUESTION",res.data.content)
  //       setAllBookmarkedQuestionsDetails(res.data.content);
  //     })
  //     .catch((error) => {
  //       console.log("errorfrombookmarkquestion", error);
  //     });
  // };

  console.log("allBookmarkedQuestionsDetails", allBookmarkedQuestionsDetails);

  const goToFilterScreen = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getChaptersWithTopics(accessToken, subjectIdOfBookmarkSubject)
      .then((res) => {
        // console.log(res.data.chapters);
        setAllChapterWithTopics(res.data.chapters);
        setBookmarkQuestionsFilterBottomsheetVisible(true);
      })
      .catch((error) => {
        console.log("error_From_Chapter_Filter", error);
      });
  };

  const handleContentLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    // Set the height of the ScrollView based on the content's height
    setScrollViewHeight(height);
  };

  // let params = {
  //   action: "undoBookmark"
  // };

  const removeFromBookmark = async(questionId) => {
    setIsLoading(true)
    const accessToken = await AsyncStorage.getItem("accessToken");
    Alert.alert(
      "Remove Question From Bookamrk",
      "Are you sure you want to remove this question from bookmarks?",
      [
        {
          text: "No",
          onPress: () => {
            setIsLoading(false); 
            console.log("Canceled");
          },
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            await removeBookmarksQuestions(accessToken,questionId)
              .then((res) => {
                getBookmarkQuestions()
                console.log(res);
              })
              .catch((error) => {
                setIsLoading(false);
                console.log("errroFromRemoveAPI", error);
              });
          },
        },
      ],
      { cancelable: false }
    );
  };

  let subjectIdOfBookmarkSubject =
    allBookmarkedQuestionsDetails[0]?.question.subjectCode;

  const allQuestionsContent = () => {
    const qcs = allBookmarkedQuestionsDetails
      ? allBookmarkedQuestionsDetails[currentQuestionIndex]?.question
          .questionContents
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

  const allQuestionsSolutions = () => {
    const qcs = allBookmarkedQuestionsDetails[currentQuestionIndex]?.question
      .solution
      ? allBookmarkedQuestionsDetails[currentQuestionIndex]?.question.solution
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

  const goToNextQuestion = () => {
    if (currentQuestionIndex < allBookmarkedQuestionsDetails.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const questionContent = allQuestionsContent();
  const questionsSolutions = allQuestionsSolutions();

  return (
    <View
      style={[
        styles.container,
        { justifyContent: "center", alignItems: "center" },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size="large" color={Colors.buttonBackgroundColor} />
      ) : allBookmarkedQuestionsDetails?.length === 0 ? (
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white },
          ]}
        >
          No Questions Found
        </Text>
      ) : (
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View style={[Layout.paddingForFullScreen, {}]}>
            <View
              style={[
                Layout.row,
                Layout.alignItemsCenter,
                Layout.justifyContentBetween,
                // { paddingBottom: "3%" },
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
                      { color: Colors.streakTextColor, marginLeft: "2%" },
                    ]}
                  >
                    Bookmarked Questions
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={goToFilterScreen}>
                <FontAwesome name="sliders" color={"#fff"} size={20} />
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              { paddingBottom: "15%" },
            ]}
            overScrollMode="never"
          >
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 16,
                  marginBottom: "4%",
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: "98%" },
                ]}
              >
                <Text style={[{ color: Colors.white }]}>
                  Question {currentQuestionIndex + 1}/
                  {allBookmarkedQuestionsDetails.length}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    removeFromBookmark(
                      allBookmarkedQuestionsDetails[currentQuestionIndex]
                        .questionId
                    )
                  }
                >
                  <Tripledot
                    name="dots-three-vertical"
                    color={"#FFFFFF"}
                    size={20}
                  />
                </TouchableOpacity>
              </View>
              <View style={[Layout.row, Layout.justifyContentBetween]}>
                <View style={{ width: "100%", height: "auto" }}>
                  {allBookmarkedQuestionsDetails &&
                    questionContent &&
                    questionContent?.map((qcon, index) => (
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
                  {allBookmarkedQuestionsDetails &&
                    allBookmarkedQuestionsDetails[
                      currentQuestionIndex
                    ]?.question?.answerChoices?.map((item, index) => {
                      // console.log("item", item);
                      const id =
                        item.id +
                        allBookmarkedQuestionsDetails[currentQuestionIndex]
                          .question.id;
                      const choiceStyle = {
                        ...styles.SectionStyle,
                        borderColor: item.correct
                          ? "green"
                          : "rgba(255, 255, 255, 0.2)",
                      };
                      return (
                        <TouchableOpacity key={id} style={{ marginTop: "0%" }}>
                          <View style={choiceStyle} pointerEvents="none">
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
                                  html={`<div>${item.answerChoiceContents[0].data}</div>`}
                                  style={[mathjaxStyles.mathjaxContainer]}
                                />
                              </View>
                            </View>
                          </View>
                          {item.correct && (
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { textAlign: "left", color: "green" },
                              ]}
                            >
                              This is the correct answer
                            </Text>
                          )}
                        </TouchableOpacity>
                      );
                    })}

                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginTop: "3%" },
                    ]}
                  >
                    SOLUTION
                  </Text>
                  <View
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      Layout.autoHeight,
                      {
                        backgroundColor: Colors.bottomTabBackgroundColor,
                        borderRadius: 16,
                        marginTop: "2%",
                      },
                    ]}
                    pointerEvents="none"
                  >
                    {allBookmarkedQuestionsDetails[currentQuestionIndex]
                      ?.question.solution &&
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
                </View>
              </View>
            </View>
          </ScrollView>
          <BookmarkQuestionsFilterBottomsheet
            setBookmarkQuestionsFilterBottomsheetVisible={
              setBookmarkQuestionsFilterBottomsheetVisible
            }
            bookmarkQuestionsFilterBottomsheetVisible={
              bookmarkQuestionsFilterBottomsheetVisible
            }
            allChapterWithTopics={allChapterWithTopics}
          />
          <View style={{ flex: 1, justifyContent: "flex-end" }}>
            <View
              style={{
                backgroundColor: "#100C17",
                paddingTop: "2%",
                paddingLeft: "2%",
                paddingRight: "2%",
                height: 60,
              }}
            >
              <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
                <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.buttonBackgroundColor,
                    },
                  ]}
                  onPress={goToPreviousQuestion}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { marginLeft: "6%", color: Colors.black },
                    ]}
                  >
                    Previous Question
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.previousAndNextBtn,
                    Layout.alignItemsCenter,
                    Layout.row,
                    Layout.justifyContentCenter,
                    {
                      backgroundColor: Colors.buttonBackgroundColor,
                      opacity: isLastQuestion ? 0.5 : 1,
                    },
                  ]}
                  onPress={goToNextQuestion}
                  disabled={isLastQuestion}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { marginLeft: "6%", color: Colors.black },
                    ]}
                  >
                    {`NEXT QUESTION`}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};
export default BookmarkedQuestions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: Colors.screenBackgroundColor,
    // padding: '4%'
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
    // margin: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  clickedButton: {
    backgroundColor: "red", // Change the background color for clicked button
  },
});
