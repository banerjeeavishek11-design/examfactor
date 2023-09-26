import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute, useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Tripledot from "react-native-vector-icons/Entypo";
import { ScrollView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BookmarkQuestionsFilterBottomsheet, MathJax } from "../../components";
import { getChaptersWithTopics } from "../../services/filterChapterService";

const BookmarkedQuestions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { allBookmarkedQuestionsDetails } = route.params;
  const [
    bookmarkQuestionsFilterBottomsheetVisible,
    setBookmarkQuestionsFilterBottomsheetVisible,
  ] = useState(false);
  const [allChapterWithTopics, setAllChapterWithTopics] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  console.log("allBookmarkedQuestionsDetails", allBookmarkedQuestionsDetails);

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

  let subjectIdOfBookmarkSubject =
    allBookmarkedQuestionsDetails[0]?.question.subjectCode;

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

  const allQuestionsContent = () => {
    const qcs = allBookmarkedQuestionsDetails
      ? allBookmarkedQuestionsDetails?.map(
          (ele, i) => ele.question.questionContents
        )
      : null;
    console.log("qcs", qcs);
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

  const questionContent = allQuestionsContent();
  console.log("questionContent", questionContent);

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}>
        <View
          style={[
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            { paddingBottom: "3%" },
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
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
        <ScrollView>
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
            <View style={[Layout.row, Layout.justifyContentBetween]}>
              <Text style={[{ color: Colors.white }]}>1.</Text>
              <View style={{ width: "85%", height: "auto" }}>
                {/* <Text style={[{ color: Colors.white }]}>
                  A block of mass 2 kg is moving with a speed of 5 m/s on a
                  frictionless surface. It collides with a stationary block of
                  mass 3 kg. After the collision, the two blocks stick together.
                  What is their common velocity?
                </Text> */}
                {/* <TouchableOpacity
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    { width: "80%", marginTop: "4%" },
                  ]}
                  onPress={() => navigation.navigate("ReportScreen")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny, 
                      Fonts.fontWeightSmall,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    View Solution
                  </Text>
                  <Image
                    style={{
                      width: 7,
                      height: 9,
                      marginLeft: "3%",
                      top: "-1.5",
                    }}
                    source={Images.assessment.seeAllArrow}
                    resizeMode={"contain"}
                  />
                </TouchableOpacity> */}
                {allBookmarkedQuestionsDetails &&
                  allBookmarkedQuestionsDetails?.map((item) =>
                    item.question.answerChoices?.map((ele, i) => (
                      <TouchableOpacity key={i} style={{ marginTop: "0%" }}>
                        <View
                          style={[
                            styles.SectionStyle,
                            {
                              borderColor: "white",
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
                              {i === 0
                                ? "A"
                                : i === 1
                                ? "B"
                                : i === 2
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
                                html={`<div>${ele.answerChoiceContents[0].data}</div>`}
                                style={[mathjaxStyles.mathjaxContainer]}
                              />
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))
                  )}
                <Text style={{ color: "white" }}>Solution</Text>
                {allBookmarkedQuestionsDetails &&
                  allBookmarkedQuestionsDetails?.map((element) => {
                    element.question.solution?.map((item) => {
                      <MathJax
                        mathJaxOptions={mmlOptions}
                        html={`<div>${item.data}</div>`}
                        style={[mathjaxStyles.mathjaxContainer]}
                      />;
                    });
                  })}
              </View>
              <TouchableOpacity>
                <Tripledot
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
      <BookmarkQuestionsFilterBottomsheet
        setBookmarkQuestionsFilterBottomsheetVisible={
          setBookmarkQuestionsFilterBottomsheetVisible
        }
        bookmarkQuestionsFilterBottomsheetVisible={
          bookmarkQuestionsFilterBottomsheetVisible
        }
        allChapterWithTopics={allChapterWithTopics}
      />
    </View>
  );
};

export default BookmarkedQuestions;

const styles = StyleSheet.create({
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
});
