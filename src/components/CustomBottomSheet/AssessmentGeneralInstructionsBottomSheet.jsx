import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import HTMLView from "react-native-htmlview";

const AssessmentGeneralInstructions = (props) => {
  const {
    setAssessmentGeneralInstrucitionsBottomSheetVisible,
    assessmentGeneralInstrucitionsBottomSheetVisible,
  } = props;
  const { Layout, Images, Fonts } = useTheme();

  const htmlContent = `
  <span class=\"ui-provider fz b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">Read the instruction carefully before attempting the questions<br>&#10;This assessment consists of 12 questions and 2 sections.<br>&#10;Each of 2 section consists of total of questions respectively.<br>&#10;Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.&#160;<br>&#10;No negative marking.<br>&#10;All questions are of different type.<br>&#10;All answers will be autosaved.</span>
  `;

  const customStyles = {
    span: {
      // Add your custom styles for the span tag here
      fontSize: 12,
      fontWeight: "400",
      color: "white",
    },
  };

  const handleSlideDown = () => {
    setAssessmentGeneralInstrucitionsBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={assessmentGeneralInstrucitionsBottomSheetVisible}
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
                General Instructions
              </Text>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: "10%" }}
            >
              <View style={{ marginLeft: "2%" }}>
                <HTMLView value={htmlContent} stylesheet={customStyles} />
                <View style={[Layout.row, { paddingTop: "0%" }]}>
                  <View style={{ flex: 2 }}>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28 }}
                        source={Images.instructions.notAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Not answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.notVisited}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Not visited
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.current}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Current
                      </Text>
                    </View>
                  </View>
                  <View style={{ flex: 2 }}>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28 }}
                        source={Images.instructions.attempted}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Attempted
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked & answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 28, height: 28, marginTop: "6%" }}
                        source={Images.instructions.marked}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked
                      </Text>
                    </View>
                  </View>
                </View>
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
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 450,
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
});

export default AssessmentGeneralInstructions;
