import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { RadioButton } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { reportIndividualQuestions } from "../../services/reportQuestionService";

const ReportQuestionBottomSheet = (props) => {
  const issuesData = [
    "Question confusing",
    "Invalid information",
    "Out of syllabus",
    "Wrong option",
    "Solution insufficient/confusing",
    "Solution incorrect",
  ];

  const {
    setOpenQuestionReportBottomSheetVisible,
    openQuestionReportBottomSheetVisible,
    questionIdForReportQuestion,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [checked, setChecked] = React.useState(issuesData[0]);

  const validationSchema = Yup.object().shape({
    feedback: Yup.string().required("Feedback is required"),
  });

  const handleSlideDown = () => {
    setOpenQuestionReportBottomSheetVisible(false);
  };

  const handleRadioSelected = (value) => {
    setChecked(value);
  };

  const reportQuestion = async (values) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const postData = {
      questionId: questionIdForReportQuestion,
      reportReasonType: checked,
      comment: values.comment.feedback,
    };
    // console.log("POST Data:", postData);
    let data = JSON.stringify(postData);
    await reportIndividualQuestions(accessToken, data)
      .then((res) => {
        console.log("resultaftersubmit", res.data);
      })
      .catch((error) => {
        console.log("errorFromQuestionReport", error);
      });
  };

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ feedback: "" }}
        validationSchema={validationSchema}
        onSubmit={(values) =>
          reportQuestion({
            // questionId: questionIdForReportQuestion,
            // reportReasonType: checked,
            comment: values,
          })
        }
      >
        {({ values, handleChange, handleSubmit, errors, touched, isValid }) => (
          <Modal
            visible={openQuestionReportBottomSheetVisible}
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
                {/* Add your bottom sheet content here */}
                {/* For example: */}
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
                    Please select the type of issue?
                  </Text>
                </View>
                <View>
                  {issuesData.map((ele, i) => (
                    <View key={i} style={[Layout.rowHCenter]}>
                      <RadioButton
                        value={ele}
                        status={checked === ele ? "checked" : "unchecked"}
                        onPress={() => handleRadioSelected(ele)}
                      />
                      <Text style={{ color: "white" }}>{ele}</Text>
                    </View>
                  ))}
                </View>
                <View style={{ marginTop: "5%" }}>
                  <Text style={{ color: "white" }}>Feedback*</Text>
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10, marginTop: "5%" },
                    ]}
                  >
                    <TextInput
                      style={[
                        Layout.fullWidth,
                        Layout.justifyContentCenter,
                        Fonts.textCenter,
                        Fonts.fontSizeExtraSmall,
                        {
                          color: Colors.inputFieldTextColor,
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      placeholder="Please briefly describe the issue*"
                      placeholderTextColor="#94939B"
                      multiline={true}
                      onChangeText={handleChange("feedback")}
                      value={values.feedback}
                    />
                  </View>
                </View>
                {touched.feedback && errors.feedback && (
                  <Text style={{ color: "red" }}>{errors.feedback}</Text>
                )}
                <View style={{ alignItems: "flex-end", marginTop: "2%" }}>
                  {/* <TouchableOpacity
                    style={[
                      styles.previousAndNextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.buttonBorderColor,
                        borderColor: Colors.CardBackgroundColor,
                        borderWidth: 1,
                      },
                    ]}
                    onPress={() => reportQuestion()}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeLarge,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.CardBackgroundColor,
                          textAlign: "center",
                        },
                      ]}
                    >
                      Submit
                    </Text>
                  </TouchableOpacity> */}

                  <TouchableOpacity
                    style={[
                      styles.previousAndNextBtn,
                      Layout.alignItemsCenter,
                      Layout.row,
                      Layout.justifyContentCenter,
                      {
                        backgroundColor: Colors.buttonBorderColor,
                        borderColor: Colors.CardBackgroundColor,
                        borderWidth: 1,
                      },
                    ]}
                    onPress={handleSubmit}
                    disabled={!isValid} // Disable the button if the form is not valid
                  >
                    <Text
                      style={[
                        Fonts.fontSizeLarge,
                        Fonts.fontWeightLarge,
                        {
                          color: Colors.CardBackgroundColor,
                          textAlign: "center",
                        },
                      ]}
                    >
                      Submit
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}
      </Formik>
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
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 500,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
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
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
  previousAndNextBtn: {
    width: "45%",
    height: 48,
    borderRadius: 9,
    marginTop: "2%",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ReportQuestionBottomSheet;
