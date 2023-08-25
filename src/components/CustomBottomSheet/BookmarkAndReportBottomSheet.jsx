import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Divider } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import AssessmentGeneralInstructions from "./AssessmentGeneralInstructionsBottomSheet";
import Toast from "react-native-toast-message";

const FinishAssessmentBottomSheet = (props) => {
  const { bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet } =
    props;
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [
    assessmentGeneralInstrucitionsBottomSheetVisible,
    setAssessmentGeneralInstrucitionsBottomSheetVisible,
  ] = useState(false);

  const handleSlideDown = () => {
    setbookmarkAndReportBottomSheet(false);
  };

  const oepnAssessmentInstructionsBottomSheet = () => {
    setAssessmentGeneralInstrucitionsBottomSheetVisible(true);
    setbookmarkAndReportBottomSheet(false);
  };

  // const openBookMarkToaster = () => {
  //     setbookmarkAndReportBottomSheet(false);
  //     Toast.show({
  //         type: 'success', // Use a predefined type like 'success', 'error', 'info', etc.
  //         position: 'top', // 'top' or 'bottom'
  //         text1: 'Question bookmarked', // First line of the toast message
  //         text2: 'This is a toast message!', // Second line of the toast message
  //         visibilityTime: 3000, // Duration in milliseconds, set to 3 seconds here
  //         autoHide: true, // If false, you need to call Toast.hide() manually
  //         topOffset: 30,
  //         bottomOffset: 40,
  //     });
  // };

  const openBookMarkToaster = (type) => {
    let toastConfig;

    switch (type) {
      case "success":
        toastConfig = {
          type: "success",
          text1: "Question bookmarked",
          // text2: 'This is a success message!',
          visibilityTime: 3000,
          autoHide: true,
          topOffset: 30,
          bottomOffset: 40,
          text1Style: {
            color: "green",
            fontWeight: "bold",
          },
          text2Style: {
            color: "green",
          },
          style: {
            backgroundColor: "lightgreen",
          },
        };
        break;
      case "error":
        toastConfig = {
          type: "error",
          text1: "Question reported",
          // text2: 'This is an error message!',
          visibilityTime: 3000,
          autoHide: true,
          topOffset: 30,
          bottomOffset: 40,
        };
        break;
      default:
        // Default config if no specific type is provided
        toastConfig = {
          type: "info",
          text1: "Info",
          text2: "This is an info message!",
          visibilityTime: 3000,
          autoHide: true,
          topOffset: 30,
          bottomOffset: 40,
        };
    }

    Toast.show(toastConfig);
    setbookmarkAndReportBottomSheet(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={bookmarkAndReportbottomSheet}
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
              style={{ position: "absolute", top: "-35", left: "98%" }}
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
            {/* <Toast ref={(ref) => { Toast.setRef(ref) }} /> */}
            <TouchableOpacity
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "8%",
                },
              ]}
              onPress={oepnAssessmentInstructionsBottomSheet}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <Image
                  style={{ width: 20, height: 20, marginRight: "5%" }}
                  source={Images.assessment.viewInstructions}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  View instructions
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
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
              onPress={() => openBookMarkToaster("success")}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <FontAwesome
                  name="bookmark-o"
                  size={24}
                  color="white"
                  style={{ marginRight: "5%" }}
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  Bookmark this question
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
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
              onPress={() => openBookMarkToaster("error")}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <MaterialCommunityIcons
                  name="block-helper"
                  size={24}
                  color="white"
                  style={{ marginRight: "5%" }}
                />
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.white },
                  ]}
                >
                  Report this question
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <AssessmentGeneralInstructions
        setAssessmentGeneralInstrucitionsBottomSheetVisible={
          setAssessmentGeneralInstrucitionsBottomSheetVisible
        }
        assessmentGeneralInstrucitionsBottomSheetVisible={
          assessmentGeneralInstrucitionsBottomSheetVisible
        }
      />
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
    height: 300,
    // borderTopWidth: 1,
    // borderTopColor: Colors.white,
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
    // marginTop: '3%'
  },
  // line: {
  //     borderBottomWidth: 1,
  //     borderBottomColor: '#fff',
  //     marginVertical: 10,
  //   },
  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  // smallBtn: {
  //     height: 32,
  //     borderRadius: 9,
  //     backgroundColor: Colors.buttonBackgroundColor,
  //     paddingLeft: 20,
  //     paddingRight: 20,
  //     alignItems: 'center',
  //     justifyContent: 'center',
  // },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
});
