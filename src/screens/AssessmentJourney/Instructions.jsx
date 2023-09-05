import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Badge, Provider } from "react-native-paper";
import HTMLView from "react-native-htmlview";
import { getAssessmentsByAssessmentId } from "../../services/assessmentService";

const data = [
  { id: 1, text: "This assessment consists of 50 questions and 5 sections." },
  {
    id: 2,
    text: "Each of 4 section consists of total of questions reSpectively. ",
  },
  {
    id: 3,
    text: "Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.",
  },
  { id: 4, text: "No Negative marking" },
  { id: 5, text: "All questions are of different type" },
  { id: 6, text: "All answers will be autosaved" },
];

const htmlContent = `
<span class=\"ui-provider fz b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">Read the instruction carefully before attempting the questions<br>&#10;This assessment consists of 12 questions and 2 sections.<br>&#10;Each of 2 section consists of total of questions respectively.<br>&#10;Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.&#160;<br>&#10;No negative marking.<br>&#10;All questions are of different type.<br>&#10;All answers will be autosaved.</span>
`;

const customStyles = {
  p: {
    // Add your custom styles for the span tag here
    // fontSize: 12,
    // fontWeight: "400",
    color: "white",
    marginTop: "2%",
    // marginLeft:'2%',
  },
  li: {
    color: "white",
  },
  ul: {
    color: "white",
  },
};

const windowWidth = Dimensions.get("window").width;

const Instructions = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const { assessmentId, assessmentName,productId } = route.params;
  const [coinCount, setCoinCount] = useState(200);
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);

  useEffect(() => {
    getAssessmentInstructionById();
  }, []);

  let queryParams = {
    mode: "INSTRUCTION",
  };

  const backToProductInfositeAfterEnrollmentScreen = () => {
    navigation.navigate("ProductInfositeAfterEnroll", { productId });
  };
  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };
  const openModal = () => {
    navigation.navigate("CountdownScreen", { assessmentId,productId });
  };

  const getAssessmentInstructionById = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getAssessmentsByAssessmentId(accessToken, queryParams, assessmentId)
      .then((res) => {
        setAssessmentInstruction(res.data.instructions);
        setIsLoading(false);
      })
      .catch((error) => {
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        }
        console.log("assessmentInstruction", error);
      });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: "flex", flex: 1 }]}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="white" />
            {/* <Text style={styles.indicatorText}>Loading purchased product details...</Text> */}
          </View>
        ) : (
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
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
                      top: -1,
                      tintColor: Colors.streakTextColor,
                    }}
                    source={Images.header.backArrow}
                    resizeMode={"contain"}
                  />
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightLarge,
                      { color: Colors.streakTextColor, marginLeft: "7%" },
                    ]}
                  >
                    Back
                  </Text>
                </View>
              </TouchableOpacity>
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  Layout.display,
                ]}
              >
                <TouchableOpacity onPress={goToCoinScreen}>
                  <View>
                    <Image
                      style={{ width: 28, height: 28, marginTop: "20%" }}
                      source={Images.header.coin}
                      resizeMode={"contain"}
                    />
                    <Badge
                      style={{
                        position: "absolute",
                        top: -1,
                        height: 17,
                        width: 27,
                        right: 0,
                        backgroundColor: "#E53777",
                        fontSize: 12,
                        fontWeight: "600",
                      }}
                      visible={coinCount > 0}
                      size={17}
                    >
                      {coinCount}
                    </Badge>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              {assessmentName}
            </Text>
            <Text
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
              GENERAL INSTRUCTIONS
            </Text>
            <View
              style={[
                Layout.fullWidth,
                // Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 12,
                  height: 450,
                  marginTop: "3%",
                  paddingTop: 0,
                },
              ]}
            >
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ marginLeft: "2%" }}>
                  <HTMLView
                    value={assessmentInstruction}
                    stylesheet={customStyles}
                  />

                  {/* <View style={[Layout.row, { paddingTop: "0%" }]}>
                  <View style={{ flex: 2 }}>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 20, height: 20 }}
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
                        style={{ width: 20, height: 20, marginTop: "6%" }}
                        source={Images.instructions.notVisited}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          marginTop: "6%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Not visited
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 20, height: 20, marginTop: "6%" }}
                        source={Images.instructions.current}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          marginTop: "6%",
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
                        style={{ width: 20, height: 20 }}
                        source={Images.instructions.attempted}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          // marginTop: "6%" ,
                          opacity: Opacity.opacity,
                        }}
                      >
                        Attempted
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 20, height: 20, marginTop: "6%" }}
                        source={Images.instructions.markedAndAnswered}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          marginTop: "6%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked & answered
                      </Text>
                    </View>
                    <View style={[Layout.row, Layout.alignItemsCenter]}>
                      <Image
                        style={{ width: 20, height: 20, marginTop: "6%" }}
                        source={Images.instructions.marked}
                        resizeMode={"contain"}
                      />
                      <Text
                        style={{
                          color: Colors.white,
                          marginLeft: "5%",
                          marginTop: "6%",
                          opacity: Opacity.opacity,
                        }}
                      >
                        Marked
                      </Text>
                    </View>
                  </View>
                </View> */}
                </View>
              </ScrollView>
            </View>
          </View>
        )}
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="white" />
            {/* <Text style={styles.indicatorText}>Loading purchased product details...</Text> */}
          </View>
        ) : (
          <View style={[styles.footerContainer]}>
            <TouchableOpacity
              style={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
                { backgroundColor: Colors.buttonBackgroundColor },
                { width: windowWidth - 32 },
              ]}
              onPress={openModal}
            >
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.homeScreenSmallBtnText },
                ]}
              >
                START ASSESSMENT
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default Instructions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  enrollBtn: {
    // width: '100%',
    height: 48,
    borderRadius: 10,
  },
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: "4%",
    paddingRight: "4%",
    paddingBottom: "3%",
  },
  gradientBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
});
