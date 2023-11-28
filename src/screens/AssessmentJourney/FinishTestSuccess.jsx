import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  useWindowDimensions,
  ActivityIndicator,
  Alert,
  // TouchableOpacity,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Divider } from "react-native-paper";
import { TouchableOpacity } from "react-native-gesture-handler";
import { PrimaryGradient } from "../../components";
import { useSelector, useDispatch } from "react-redux";
import { getViewReportByAssessmentSubmitId } from "../../services/studentService";
import { showViewReport } from "../../store/viewReportData";
import { notifyMessage } from "../../utils/error-toast-API";

const FinishTestSuccess = () => {
  const { Images, Fonts, Layout } = useTheme();
  const { height, width } = useWindowDimensions();
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation();
  const { totalTime, timeSpentForEachQuestion, scholarShipName } =
    useRoute().params;
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const getSubmittedData = useSelector(
    (state) => state.assessmentSubmitData.getAssessmentSubmitData
  );
  console.log("getSubmittedData", getSubmittedData);

  const goToReportScreen = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    let sumbmitId = getSubmittedData.id;
    await getViewReportByAssessmentSubmitId(accessToken, sumbmitId)
      .then((res) => {
        console.log("report screen", res.data);
        dispatch(showViewReport(res.data));
        // navigation.navigate("ReportScreen", { totalTime,timeSpentForEachQuestion });
        if (totalTime && timeSpentForEachQuestion) {
          navigation.navigate("ReportScreen", {
            totalTime,
            timeSpentForEachQuestion,
          });
        } else {
          navigation.navigate("ReportScreen");
        }
      })
      .catch((error) => {
        setIsLoading(false);
        Alert.alert(error.message, "showing error");
        console.log("errorgetingfromfinishtest", error);
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Token Expired");
        } else {
          notifyMessage("Something went wrong while submitting");
        }
      });
  };

  return (
    <View style={[Layout.container, { flex: 1 }]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
          <View style={[Layout.alignItemsCenter]}>
            <Image
              style={[{ width: 80, height: 80, marginTop: "20%" }]}
              source={Images.assessment.finishTestTick}
              resizeMode={"contain"}
            />
          </View>
          <View style={[Layout.alignItemsCenter]}>
            <View
              style={[
                Layout.alignItemsCenter,
                { width: "60%", marginTop: "5%" },
              ]}
            >
              {scholarShipName === "Scholarship Test" ? (
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  Scholarship Test submitted successfully!
                </Text>
              ) : (
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    Layout.textAlignCenter,
                    { color: Colors.white },
                  ]}
                >
                  Test submitted successfully!
                </Text>
              )}

              {/* <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                Layout.textAlignCenter,
                { color: Colors.white, opacity: Opacity.opacity },
              ]}
            >
              Your assessment has been submitted successfully
            </Text> */}
            </View>
          </View>
          <View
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
                  { color: Colors.white },
                ]}
              >
                Answered
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                {getSubmittedData.answeredCount}
              </Text>
            </View>
            <Divider style={{ marginTop: "2%" }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "2%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Correct
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                {getSubmittedData.correctCount}
              </Text>
            </View>
            <Divider style={{ marginTop: "2%" }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
                { marginTop: "2%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Incorrect
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                {getSubmittedData.incorrectCount}
              </Text>
            </View>
          </View>
          {/* <View style={{ alignItems: "center" }}>
          <View
            style={[Layout.row, Layout.alignItemsCenter, { marginTop: "5%" }]}
          >
            <Image
              style={{ width: 16, height: 16, top: -1 }}
              source={Images.header.coin}
              resizeMode={"contain"}
            />
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightLarge,
                {
                  color: Colors.progresJourneyCardBorderColor,
                  marginLeft: "2%",
                },
              ]}
            >
              50 coins earned{" "}
            </Text>
          </View>
        </View> */}

          {/* <View style={[Layout.alignItemsCenter]}>
            <View
              style={[
                Layout.alignItemsCenter,
                { width: "70%", marginTop: "5%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  Layout.textAlignCenter,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                For demonstrating more than 50% accuracy in your test
                submission.{" "}
              </Text>
            </View>
          </View> */}
          <View style={{ flex: 1, justifyContent: "flex-end" }}>
            <View
              style={[Layout.rowVCenter, { justifyContent: "space-between" }]}
            >
              <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  {
                    backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
                    width: width / 2 - 30,
                  },
                ]}
                onPress={() => navigation.navigate("HomeTab")}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.buttonTextColor, marginLeft: "6%" },
                  ]}
                >
                  Go to home
                </Text>
              </TouchableOpacity>
              <View style={{ width: 10 }}></View>
              <TouchableOpacity
                style={[
                  styles.previousAndNextBtn,
                  {
                    backgroundColor: Colors.buttonBackgroundColor,
                    width: width / 2 - 30,
                  },
                ]}
                onPress={goToReportScreen}
              >
                {/* <PrimaryGradient styleProp={[styles.previousAndNextBtn]}> */}
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  View Report
                </Text>
                {/* </PrimaryGradient> */}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default FinishTestSuccess;

const styles = StyleSheet.create({
  previousAndNextBtn: {
    // flex: 1,
    height: 50,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
