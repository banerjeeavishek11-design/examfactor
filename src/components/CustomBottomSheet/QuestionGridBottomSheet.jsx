import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { sampleQuestion } from "../Modal/SampleQuestions";
import { useSelector, useDispatch } from "react-redux";

const QuestionGridBottmsheet = (props) => {
  const { setQuestionGridBottomSheet, questionGridBottomSheet,sectionQustions,currentQuestionIndex } = props;
  const { Layout, Images, Fonts } = useTheme();
  // const getQuestionGridDataFromRedux = useSelector(
  //   (state) => state.questionGridBottomSheetData.allQuestionsGridContainer
  // );
  // const getCurrentIndex = useSelector(
  //   (state) => state.questionGridBottomSheetData.currentQuestionIndex
  // );
  const getSaveAndMarkedForReviewDataFromRedux = useSelector(
    (state) => state.questionGridBottomSheetData.saveAndnextMarkedForreviewData
  );

  // console.log("sectionQustionsfromquestiongrid", sectionQustions)

  const handleSlideDown = () => {
    setQuestionGridBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={questionGridBottomSheet}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <View style={styles.modalContainer}>
          {/* Content of the bottom sheet */}
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <ScrollView
              contentContainerStyle={styles.scrollContentContainer}
              showsVerticalScrollIndicator={false}
            >
              <View
                style={[
                  Layout.fullWidth,
                  Layout.paddingForCard,
                  Layout.autoHeight,
                  {
                    backgroundColor: Colors.CardBackgroundColor,
                    borderRadius: 12,
                    marginTop: "5%",
                  },
                ]}
              >
                <View
                  style={[
                    Layout.row,
                    Layout.justifyContentBetween,
                    { paddingLeft: "3%", paddingRight: "3%" },
                  ]}
                >
                  <View>
                    <View style={[Layout.row]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.notAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Not answered
                      </Text>
                    </View>
                    <View style={[Layout.row, { marginTop: "4%" }]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.notVisited}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Not visited
                      </Text>
                    </View>
                    <View style={[Layout.row, { marginTop: "4%" }]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.current}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Current
                      </Text>
                    </View>
                  </View>
                  <View>
                    <View style={[Layout.row]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.attempted}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Answered
                      </Text>
                    </View>
                    <View style={[Layout.row, { marginTop: "4%" }]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Marked & answered
                      </Text>
                    </View>
                    <View style={[Layout.row, { marginTop: "4%" }]}>
                      <Image
                        style={{ width: 20, height: 20, marginRight: "5%" }}
                        source={Images.instructions.marked}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightTiny,
                          { color: Colors.white },
                        ]}
                      >
                        Marked for review
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white, marginTop: "6%" },
                  ]}
                >
                  SECTION 1 - COMMON MATHEMATICS
                </Text>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {/* {sectionQustions.map((ele, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: "row",
                      marginRight: "2%",
                      marginBottom: "3%",
                      marginTop: "5%",
                    }}
                  >
                    <TouchableOpacity
                      style={[
                        styles.questionsGridBox,
                        {
                          borderColor:
                          currentQuestionIndex === index
                              ? "#6696E0"
                              : currentQuestionIndex != index &&
                                ele.state === "SAVE_AND_MARK_FOR_REVIEW"
                              ? "#B98A23"
                              : currentQuestionIndex != index &&
                                ele.state === "MARK_FOR_REVIEW_AND_NEXT"
                              ? "#B98A23"
                              : currentQuestionIndex != index &&
                                ele.state === "SAVE_AND_NEXT"?'#007A4B': currentQuestionIndex != index && ele.state === 'NOT_VISITED' ? '#B92323': '#69788C'
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 14,
                          fontWeight: "700",
                          textAlign: "center",
                        }}
                      >
                        {index + 1}
                      </Text>
                      {currentQuestionIndex === index ?(
                         <Image
                         style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
                         source={Images.instructions.current}
                         resizeMode={'contain'}
                     />
                      ):currentQuestionIndex != index && ele.state === "MARK_FOR_REVIEW_AND_NEXT" ? ( <Image
                        style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode={'contain'}
                    />) : currentQuestionIndex != index &&  ele.state === "SAVE_AND_MARK_FOR_REVIEW" ? ( <Image
                      style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
                      source={Images.instructions.marked}
                      resizeMode={'contain'}
                  />): currentQuestionIndex !=  ele.state === "SAVE_AND_NEXT" ? (<Image
                    style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
                    source={Images.instructions.attempted}
                    resizeMode={'contain'}
                />):currentQuestionIndex != ele.state === "NOT_ANSWERED" ?  (<Image
                  style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
                  source={Images.instructions.notAnswered}
                  resizeMode={'contain'}
              />): <Image
              style={[{ width: 20, height: 20, position: 'absolute', top: '-9', left: '28', }]}
              source={Images.instructions.notVisited}
              resizeMode={'contain'}
          />}
                      
                    </TouchableOpacity>
                  </View>
                ))} */}



{/* {sectionQustions.map((ele, index) => (
  <View
    key={index}
    style={{
      flexDirection: 'row',
      marginRight: '2%',
      marginBottom: '3%',
      marginTop: '5%',
    }}
  >
    <TouchableOpacity
      style={[
        styles.questionsGridBox,
        {
          borderColor:
            currentQuestionIndex === index
              ? '#6696E0'
              : ele.status === 'SAVE_AND_MARK_FOR_REVIEW'
              ? '#B98A23'
              : ele.status === 'MARK_FOR_REVIEW_AND_NEXT'
              ? '#B98A23'
              : ele.status === 'SAVE_AND_NEXT'
              ? '#007A4B'
              : ele.status === 'NOT_VISITED'
              ? '#B92323'
              : '#69788C',
        },
      ]}
    >
      <Text
        style={{
          color: '#fff',
          fontSize: 14,
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        {index + 1}
      </Text>
      {currentQuestionIndex === index && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.current}
          resizeMode="contain"
        />
      )}
      {ele.status === 'MARK_FOR_REVIEW_AND_NEXT' && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.markedAndAnswered}
          resizeMode="contain"
        />
      )}
      {ele.status === 'SAVE_AND_MARK_FOR_REVIEW' && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.marked}
          resizeMode="contain"
        />
      )}
      {ele.status === 'SAVE_AND_NEXT' && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.attempted}
          resizeMode="contain"
        />
      )}
      {ele.status === 'NOT_ANSWERED' && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.notAnswered}
          resizeMode="contain"
        />
      )}
      {ele.status === 'NOT_VISITED' && (
        <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.notVisited}
          resizeMode="contain"
        />
      )}
    </TouchableOpacity>
  </View>
))} */}

{sectionQustions.map((ele, index) => (
  <View
    key={index}
    style={{
      flexDirection: 'row',
      marginRight: '2%',
      marginBottom: '3%',
      marginTop: '5%',
    }}
  >
    <TouchableOpacity
    onPress={()=>{
      console.log(index)
    }}
      style={[
        styles.questionsGridBox,
        {
          borderColor:
            currentQuestionIndex === index
              ? '#6696E0'
              : ele.status === 'SAVE_AND_MARK_FOR_REVIEW'
              ? '#B98A23'
              : ele.status === 'MARK_FOR_REVIEW_AND_NEXT'
              ? '#B98A23'
              : ele.status === 'SAVE_AND_NEXT'
              ? '#007A4B'
              : '#69788C'
        },
      ]}
    >
      <Text
        style={{
          color: '#fff',
          fontSize: 14,
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        {index + 1}
      </Text>
      {
        currentQuestionIndex === index
        ? ( <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.current}
          resizeMode="contain"
        />)
        : ele.status === 'SAVE_AND_MARK_FOR_REVIEW'
        ? (<Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.markedAndAnswered}
          resizeMode="contain"
        />)
        : ele.status === 'MARK_FOR_REVIEW_AND_NEXT'
        ? ( <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.marked}
          resizeMode="contain"
        />)
        : ele.status === 'SAVE_AND_NEXT'
        ? ( <Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.attempted}
          resizeMode="contain"
        />)
        : (<Image
          style={[{ width: 20, height: 20, position: 'absolute', top: -9, left: 28 }]}
          source={Images.instructions.notVisited}
          resizeMode="contain"
        />)
      }
    </TouchableOpacity>
  </View>
))}



              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  bottomSheetContent: {
    height: 450,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  scrollContentContainer: {
    flexGrow: 1,
    paddingBottom: "5%",
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
  },
  questionsGridBox: {
    width: 46,
    height: 45,
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default QuestionGridBottmsheet;
