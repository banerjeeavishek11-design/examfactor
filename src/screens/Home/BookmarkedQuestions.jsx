import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';
import { ScrollView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  BookmarkQuestionsFilterBottomsheet,
  MathJax,
  PrimaryGradient,
  ContentParser,
} from '../../components';
import {
  getChaptersWithTopics,
  getbookMarkedQuestionsListAfterSearch,
} from '../../services/filterChapterService';
import {
  bookMarkedQuestionsList,
  removeBookmarksQuestions,
} from '../../services/bookmarkService';
import { userActivity } from '../../utils/userActivity';
import { notifyMessage } from '../../utils/error-toast-API';

const BookmarkedQuestions = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedSubject } = route.params;
  const [
    bookmarkQuestionsFilterBottomsheetVisible,
    setBookmarkQuestionsFilterBottomsheetVisible,
  ] = useState(false);
  const [allChapterWithTopics, setAllChapterWithTopics] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);
  const [isLastQuestion, setIsLastQuestion] = useState(false);
  const [isFirstQuestion, setIsFirstQuestion] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // const [bookmarkedQuestionCountAfterRemove,setBookmarkedQuestionCountAfterRemove] = useState()
  const [allBookmarkedQuestionsDetails, setAllBookmarkedQuestionsDetails] =
    useState([]);
  const [chapTopicList, setChapTopicList] = useState([]);

  useEffect(() => {
    console.log('chap topic list', chapTopicList);
  }, [chapTopicList]);

  useEffect(() => {
    const tabPath = `/post-login/HomeTab/SubjectInsights/BookmarkedQuestionsc`;
    userActivity(tabPath);
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      getBookmarkQuestions();
    }
  }, [selectedSubject]);

  useEffect(() => {
    setIsFirstQuestion(currentQuestionIndex === 0);
    setIsLastQuestion(
      currentQuestionIndex >= allBookmarkedQuestionsDetails.length - 1
    );
  }, [currentQuestionIndex, allBookmarkedQuestionsDetails]);

  const mmlOptions = {
    styles: {
      '#formula': {
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 24,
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

  // useEffect(() => {
  //   if (allChapterWithTopics) {
  //     console.log(
  //       "getChapterKey",
  //       allChapterWithTopics.map((ele) => ele.chapterCode)
  //     );
  //     setChapterkey(allChapterWithTopics.map((ele) => ele.chapterCode));
  //   }
  // }, [allChapterWithTopics]);

  const getBookmarkQuestions = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await bookMarkedQuestionsList(accessToken, selectedSubject.subjectId)
      .then((res) => {
        setAllBookmarkedQuestionsDetails(res.data.content);
      })
      .catch((error) => {
        if (error.code === 'invalid_grant') {
          console.log('Bookmark Questions Error', error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage(
            'Something went wrong while fetching Bookmark Questions'
          );
        }
        console.log('errorFromFetchDetails', error);
      });
  };

  const goToFilterScreen = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    await getChaptersWithTopics(accessToken, subjectIdOfBookmarkSubject)
      .then((res) => {
        setAllChapterWithTopics(res.data);
        console.log('allChapterWithTopics', allChapterWithTopics);
        setBookmarkQuestionsFilterBottomsheetVisible(true);
      })
      .catch((error) => {
        if (error.code === 'invalid_grant') {
          console.log('Bookmark Questions Error', error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage(
            'Something went wrong while fetching Filtered Chapters'
          );
        }
        console.log('errorFromFetchDetails', error);
      });
  };

  const removeFromBookmark = async (questionId) => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem('accessToken');
    Alert.alert(
      'Remove Question From Bookamrk',
      'Are you sure you want to remove this question from bookmarks?',
      [
        {
          text: 'No',
          onPress: () => {
            setIsLoading(false);
            console.log('Canceled');
          },
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: async () => {
            await removeBookmarksQuestions(accessToken, questionId)
              .then((res) => {
                getBookmarkQuestions();
                console.log(res);
                setIsLoading(false);
              })
              .catch((error) => {
                setIsLoading(false);
                if (error.code === 'invalid_grant') {
                  console.log('Bookmark Questions Error', error, error.code);
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Login' }],
                  });
                  AsyncStorage.removeItem('accessToken');
                  notifyMessage('Login required');
                } else {
                  notifyMessage(
                    'Something went wrong while remove Bookmark Questions'
                  );
                }
                console.log('errorFromFetchDetails', error);
              });
          },
        },
      ],
      { cancelable: false }
    );
  };

  const getBookmarkQuestionsAfterFilter = async () => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    let queryParams = {
      page: 0,
      size: 5,
      active: true,
      subjectCode: selectedSubject.subjectId,
      chapterKey: chapTopicList
        .map((chapter, index) =>
          index === 0 ? chapter : `chapterKey=${chapter}`
        )
        .join('&'),
    };
    getbookMarkedQuestionsListAfterSearch(accessToken, queryParams)
      .then((res) => {
        console.log('res.data.content after search filter', res.data.content);
        // setAllBookmarkedQuestionsDetails(res.data.content);
        setBookmarkQuestionsFilterBottomsheetVisible(false);
      })
      .catch((error) => {
        if (error.code === 'invalid_grant') {
          console.log('Bookmark Questions Error', error, error.code);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          AsyncStorage.removeItem('accessToken');
          notifyMessage('Login required');
        } else {
          notifyMessage(
            'Something went wrong while fetching Bookmark Questions'
          );
        }
        console.log('errorFromFetchDetailsfefdfdfd', error);
      });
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
    let currentQc = '';

    for (const qc of qcs) {
      if (qc.startPosition === 'NEW_LINE') {
        if (currentQc.trim()) {
          questionparts.push(currentQc.trim());
        }
        currentQc = '';
      }

      if (qc.contentType === 'TEXT') {
        currentQc += ` ${qc.data}`;
      } else if (qc.contentType === 'IMAGE') {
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
    let currentQc = '';

    for (const qc of qcs) {
      if (qc.startPosition === 'NEW_LINE') {
        if (currentQc.trim()) {
          questionparts.push(currentQc.trim());
        }
        currentQc = '';
      }

      if (qc.contentType === 'TEXT') {
        currentQc += ` ${qc.data}`;
      } else if (qc.contentType === 'IMAGE') {
        currentQc = qc.data;
      }
    }
    if (currentQc.trim()) {
      questionparts.push(currentQc.trim());
    }
    return questionparts;
  };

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
        { justifyContent: 'center', alignItems: 'center' },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size='large' color={Colors.buttonBackgroundColor} />
      ) : allBookmarkedQuestionsDetails?.length === 0 ? (
        <Text
          style={[
            Fonts.fontSizeTiny,
            Fonts.fontWeightLarge,
            { color: Colors.white },
          ]}
        >
          No Bookmarked Questions Found
        </Text>
      ) : (
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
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
                      { color: Colors.streakTextColor, marginLeft: '2%' },
                    ]}
                  >
                    Bookmarked Questions
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={goToFilterScreen}>
                <FontAwesome name='sliders' color={'#fff'} size={20} />
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            contentContainerStyle={[
              Layout.paddingForFullScreen,
              { paddingBottom: '15%' },
            ]}
            overScrollMode='never'
          >
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 16,
                  marginBottom: '4%',
                },
              ]}
            >
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  { width: '98%' },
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
                    name='dots-three-vertical'
                    color={'#FFFFFF'}
                    size={20}
                  />
                </TouchableOpacity>
              </View>
              <View style={[Layout.row, Layout.justifyContentBetween]}>
                <View style={{ width: '100%', height: 'auto' }}>
                  {/* {allBookmarkedQuestionsDetails &&
                    questionContent &&
                    questionContent?.map((qcon) => (
                      <View
                        key={qcon}
                        onLayout={(event) => handleContentLayout(event)}
                        pointerEvents="none"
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
                              resizeMode: "contain",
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
                    ))} */}
                  {allBookmarkedQuestionsDetails && (
                    <View pointerEvents='none'>
                      <ContentParser
                        content={
                          allBookmarkedQuestionsDetails[currentQuestionIndex]
                            ?.question.questionContents
                        }
                      />
                    </View>
                  )}

                  {allBookmarkedQuestionsDetails &&
                    allBookmarkedQuestionsDetails[
                      currentQuestionIndex
                    ]?.question?.answerChoices?.map((item, index) => {
                      const id =
                        item.id +
                        allBookmarkedQuestionsDetails[currentQuestionIndex]
                          .question.id;
                      const choiceStyle = {
                        ...styles.SectionStyle,
                        borderColor: item.correct
                          ? 'green'
                          : 'rgba(255, 255, 255, 0.2)',
                      };
                      return (
                        <TouchableOpacity key={id} style={{ marginTop: '0%' }}>
                          <View style={choiceStyle} pointerEvents='none'>
                            <View
                              style={[Layout.rowHCenter]}
                              pointerEvents='none'
                            >
                              <Text
                                style={[
                                  Fonts.fontSizeTiny,
                                  Fonts.fontWeightLarge,
                                  {
                                    color: Colors.white,
                                    flex: 1,
                                    marginLeft: '5%',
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
                                    flex: 11,
                                  },
                                ]}
                              >
                                {renderOption(item.answerChoiceContents)}
                              </View>
                            </View>
                          </View>
                          {item.correct && (
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                { textAlign: 'left', color: 'green' },
                              ]}
                            >
                              This is the correct answer
                            </Text>
                          )}
                        </TouchableOpacity>
                      );
                    })}

                  {/* {allBookmarkedQuestionsDetails && (
                    <View pointerEvents="none">
                      <ContentParser
                        content={
                          allBookmarkedQuestionsDetails[currentQuestionIndex]
                            ?.question.solution
                        }
                      />
                    </View>
                  )} */}
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginTop: '3%' },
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
                        marginTop: '2%',
                      },
                    ]}
                    pointerEvents='none'
                  >
                    {/* {allBookmarkedQuestionsDetails[currentQuestionIndex]
                      ?.question.solution &&
                      questionsSolutions &&
                      questionsSolutions.map((qcon, index) => (
                        <View key={qcon}>
                          {qcon.startsWith("https:") ? (
                            <Image
                              source={{ uri: qcon }}
                              style={{
                                width: "100%",
                                height: 215,
                                borderRadius: 12,
                                backgroundColor: "white",
                                padding: 3,
                                resizeMode: "contain",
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
                      ))} */}
                    <ContentParser
                      content={
                        allBookmarkedQuestionsDetails[currentQuestionIndex]
                          ?.question.solution
                      }
                    />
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
            selectedSubject={selectedSubject}
            getBookmarkQuestionsAfterFilter={getBookmarkQuestionsAfterFilter}
            setChapTopicList={setChapTopicList}
            chapTopicList={chapTopicList}
          />
          <View style={{ flex: 1, justifyContent: 'flex-end' }}>
            <View
              style={{
                backgroundColor: '#100C17',
                paddingTop: '2%',
                paddingLeft: '2%',
                paddingRight: '2%',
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
                      opacity: isFirstQuestion ? 0.5 : 1,
                    },
                  ]}
                  onPress={goToPreviousQuestion}
                  disabled={isFirstQuestion}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { marginLeft: '6%', color: Colors.black },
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
                      { marginLeft: '6%', color: Colors.black },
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
    width: '100%',
    backgroundColor: Colors.screenBackgroundColor,
    // padding: '4%'
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    height: 50,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center',
  },

  contentText: {
    fontSize: 16,
  },

  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    width: '100%',
    height: 'auto',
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
    resizeMode: 'stretch',
    alignItems: 'center',
  },
  // button: {
  //     backgroundColor: '#F26D0C',
  //     padding: "10%",
  //     borderRadius: 5,
  //     left: '10%'
  // },
  touchablebutton: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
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
    alignItems: 'center',
  },
  previousAndNextBtn: {
    width: '49%',
    height: 48,
    borderRadius: 9,
    // margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clickedButton: {
    backgroundColor: 'red', // Change the background color for clicked button
  },
});
