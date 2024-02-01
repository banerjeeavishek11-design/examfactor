import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTheme } from '../../hooks';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ContentParser, MathJax } from '../../components';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Divider } from 'react-native-paper';

const BookmarkedQuestionSolution = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { questions } = route.params;
  const [sectionIndex, setSectionIndex] = useState(0);
  const [
    currentQuestionIndexFromSolution,
    setCurrentQuestionIndexFromSolution,
  ] = useState(0);

  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
        textAlign: 'center',
      },
    },
    jax: ['input/MathML'],
  };
  const mathjaxStyles = {
    mathjaxContainer: {
      backgroundColor: 'transparent',
      fontFamily: 'Poppins-SemiBold',
    },
  };

  useEffect(() => {
    if (questions) {
      console.log('questions in solution', questions);
    }
  }, [questions]);

  //   const isCorrect = (item) => {
  //     const correctAnswer =

  //     if (
  //       item.id === correctAnswer &&
  //       viewReportDetails.sections[sectionIndex].answers[
  //         currentQuestionIndexFromSolution
  //       ].correct === false
  //     ) {
  //       return {
  //         color: "#FF575F",
  //         text: "Your Answer Is Incorrect",
  //         icon: "times",
  //       };
  //     }

  //     if (
  //       item.id === correctAnswer &&
  //       viewReportDetails.sections[sectionIndex].answers[
  //         currentQuestionIndexFromSolution
  //       ].correct === true
  //     ) {
  //       return {
  //         color: "#3DD598",
  //         text: "Your Answer Is Correct",
  //         icon: "check",
  //       };
  //     }

  //     if (item.id && item.correct) {
  //       return { color: "#3DD598", icon: "check" };
  //     }

  //     return { color: "rgba(255, 255, 255, 0.2)" };
  //   };

  const renderOption = (optionContent) => {
    const content = optionContent?.map((val) => {
      if (val?.contentType === 'IMAGE') {
        return (
          <Image
            key={val.data}
            source={{
              uri: val.data,
            }}
            style={{
              width: '90%',
              height: 250,
              borderRadius: 12,
              backgroundColor: 'white',
              marginVertical: 10,
              resizeMode: 'contain',
            }}
          />
        );
      } else if (val?.contentType === 'TEXT') {
        return (
          <MathJax
            key={val.data}
            mathJaxOptions={mmlOptions}
            html={`<div>${val.data}</div>`}
            style={[mathjaxStyles.mathjaxContainer]}
          />
        );
      } else return null;
    });

    return content;
  };

  return (
    <View style={[Layout.container]}>
      <ScrollView>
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
                  { display: 'flex' },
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
                  resizeMode={'contain'}
                />
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.streakTextColor, marginLeft: '5%' },
                  ]}
                >
                  Solutions
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* <View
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
                    Question {currentQuestionIndexFromSolution + 1}/
                    {viewReportDetails?.sections[sectionIndex].questions.length}
                  </Text>
                  <FontAwesome
                    name="angle-down"
                    color={"#27D4FA"}
                    size={20}
                    style={{ marginLeft: "3%", top: "-1%" }}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                // onPress={() => setbookmarkAndReportBottomSheet(true)}
              >
                <Entypo
                  name="dots-three-vertical"
                  color={"#FFFFFF"}
                  size={20}
                />
              </TouchableOpacity>
            </View> */}

          {questions && (
            <View pointerEvents='none'>
              <ContentParser content={questions.questionContents} />
            </View>
          )}
          <View style={{ marginTop: 15 }}>
            {questions &&
              questions.answerChoices.map((item, index) => {
                console.log('item option', item);
                const id = item.id;
                // viewReportDetails.sections[sectionIndex].questions[
                //   currentQuestionIndexFromSolution
                // ].id;
                return (
                  <View key={id}>
                    <View>
                      <View
                        style={[
                          styles.SectionStyle,
                          {
                            borderColor: item.correct
                              ? '#3DD598'
                              : Colors.white,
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
                                marginLeft: '5%',
                                marginRight: 3,
                              },
                            ]}
                          >
                            {index === 0
                              ? 'A'
                              : index === 1
                              ? 'B'
                              : index === 2
                              ? 'C'
                              : 'D'}
                          </Text>
                          <View
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightSmall,
                              {
                                color: Colors.white,
                                flex: 1,
                                justifyContent: 'center',
                              },
                            ]}
                          >
                            {renderOption(item.answerChoiceContents)}
                          </View>
                          <View
                            style={{
                              marginRight: '5%',
                            }}
                          >
                            {item.correct ? (
                              <View
                                style={{
                                  borderColor: '#3DD598',
                                  borderWidth: 2,
                                  borderRadius: 100,
                                  width: 18,
                                  height: 18,
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                              >
                                <FontAwesome
                                  name='check'
                                  size={12}
                                  color='#3DD598'
                                />
                              </View>
                            ) : null}
                          </View>
                        </View>
                      </View>
                    </View>
                    {item.correct ? (
                      <Text style={{ color: '#3DD598', marginBottom: 7 }}>
                        This is The correct Answer
                      </Text>
                    ) : null}
                  </View>
                );
              })}
          </View>

          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightLarge,
              {
                color: Colors.white,
                marginTop: '5%',
                opacity: Opacity.opacity,
              },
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
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: '3%',
              },
            ]}
            pointerEvents='none'
          >
            <ContentParser content={questions.solution} />
          </View>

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
            INSIGHTS
          </Text> */}

          {/* <View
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
                  {questions?.difficultyLevel}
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
                  
                  secs
                </Text>
              </View>
            </View> */}
        </View>
      </ScrollView>
    </View>
  );
};

export default BookmarkedQuestionSolution;

const styles = StyleSheet.create({
  SectionStyle: {
    borderWidth: 1,
    minHeight: 57,
    maxHeight: 'auto',
    flex: 1,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    justifyContent: 'center',
  },
});
