import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import React from "react";
// import { TouchableOpacity } from "react-native-gesture-handler";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Divider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { PrimaryGradient } from "../../components";
import { assessmentSubmit } from "../../services/studentService";
import { storeAssessmentSubmitData } from "../../store/assessmentSubmitData";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FinishAssessmentBottomSheet = (props) => {
  const {
    finishAssessmentBottomSheet,
    setFinishAssessmentBottomSheet,
    goToFinishTestSuccessScreen,
    sectionQustions,
    setSubmittedManually,
    // sectionId,
    // answers,
    // assessmentId,
    // productId,
  } = props;
  // console.log("answers",answers)
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const handleSlideDown = () => {
    setFinishAssessmentBottomSheet(false);
  };

  // const goToFinishTestSuccessScreen = async () => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   let submitBody = {
  //     sectionAnswers: [
  //       {
  //         sectionId: sectionId,
  //         answers,
  //       },
  //     ],
  //   };
  //   await assessmentSubmit(accessToken, productId, assessmentId, submitBody)
  //     .then((res) => {
  //       dispatch(storeAssessmentSubmitData(res.data));
  //       navigation.navigate("FinishTestSuccess");
  //       answers = [];
  //     })
  //     .catch((error) => {
  //       console.log("submitAssessment", error);
  //       if (error.response.status === 401) {
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: "Login" }],
  //         });
  //         Alert.alert("Network issue", "Please log in again");
  //         AsyncStorage.removeItem("accessToken");
  //       } else {
  //         Alert.alert(
  //           "Error",
  //           "An error occurred while submitting the assessment"
  //         );
  //       }
  //     });
  // };

  let answered = sectionQustions.filter(
    (ele) => ele.status === "SAVE_AND_NEXT"
  );
  let notAnswered = sectionQustions.filter(
    (ele) => ele.status === "NOt_Answered"
  );
  let markedForReview = sectionQustions.filter(
    (ele) => ele.status === "MARK_FOR_REVIEW_AND_NEXT"
  );
  let markedAndAnswered = sectionQustions.filter(
    (ele) => ele.status === "SAVE_AND_MARK_FOR_REVIEW"
  );
  let notVisited = sectionQustions.filter((ele) => !ele.status);
  return (
    <View style={styles.container}>
      <Modal
        visible={finishAssessmentBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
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
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Do you want to submit?
              </Text>
            </View>
            <View style={{ marginTop: "3%" }}>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                OVERALL
              </Text>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "3%",
                },
              ]}
            >
              {/* Answered */}
              <View
                style={[Layout.display, Layout.row, Layout.alignItemsCenter]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.instructions.attempted}
                  resizeMode="contain"
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Answered
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {answered.length}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "2%" }} />

              {/* Not Answered */}
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.instructions.notAnswered}
                  resizeMode="contain"
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Not answered
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {notAnswered.length}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "2%" }} />

              {/* Not Visited */}
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.instructions.notVisited}
                  resizeMode="contain"
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Not visited
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {notVisited.length}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "2%" }} />

              {/* Marked for Review */}
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.instructions.marked}
                  resizeMode="contain"
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Marked for review
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {markedForReview.length}
                  </Text>
                </View>
              </View>
              <Divider style={{ marginTop: "2%" }} />
              <View
                style={[
                  Layout.display,
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "3%" },
                ]}
              >
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.instructions.marked}
                  resizeMode="contain"
                />
                <View
                  style={[
                    Layout.display,
                    Layout.row,
                    Layout.justifyContentBetween,
                    { width: "88%" },
                  ]}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white, opacity: Opacity.opacity },
                    ]}
                  >
                    Marked & Answered
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightTiny,
                      { color: Colors.white },
                    ]}
                  >
                    {markedAndAnswered.length}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ flex: 1, justifyContent: "flex-end" }}>
              <View style={{ flex: 1, justifyContent: "flex-end" }}>
                {/* <TouchableOpacity onPress={() => goToFinishTestSuccessScreen(); setSubmittedManually(true)}> */}
                <TouchableOpacity
                  onPress={() => {
                    setSubmittedManually(true);
                    goToFinishTestSuccessScreen();
                  }}
                >
                  <PrimaryGradient styleProp={[styles.button]}>
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightLarge,
                        { color: Colors.homeScreenSmallBtnText },
                      ]}
                    >
                      SUBMIT TEST
                    </Text>
                  </PrimaryGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FinishAssessmentBottomSheet;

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
    height: 420,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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

  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
});
