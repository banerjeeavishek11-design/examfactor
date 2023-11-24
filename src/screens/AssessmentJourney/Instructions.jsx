import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useRoute } from "@react-navigation/native";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Badge, Provider } from "react-native-paper";
import { Assessment } from "../../components";
import HTMLView from "react-native-htmlview";
import {
  getAssessmentsByAssessmentId,
  getAssessmentsByAssessmentIdAndProductId,
} from "../../services/assessmentService";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";
import { userActivity } from "../../utils/userActivity";

const customStyles = {
  p: {
    // Add your custom styles for the span tag here
    fontSize: 12,
    fontWeight: "400",
    color: "white",
    marginTop: "2%",
    textAlign: "left",
    // marginTop: 0,
  },
  li: {
    color: "white",
  },
  ul: {
    color: "white",
  },
  ol: {
    color: "white",
  },
  'img[src="https://lh4.googleusercontent.com/OqmT1i0fdOvt0sBMdhW3N6FpI_FRY-4RZSaEycgInNgw-ASoArpxpdHdStkXmHFFOuyEBCJyqd6JqVMaBpmDFO7-CHxvCO24o43HLV8mEH0kujUDnJu4X06MLK056WgWtunCJmPM9EAuPPtNmiTXMKY"]':
    {
      maxWidth: 20, // Customize the maximum width
      height: 20,
    },
};

const windowWidth = Dimensions.get("window").width;

const Instructions = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const { assessmentId, assessmentName, productId, scholarShipName } =
    route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentInstruction, setAssessmentInstruction] = useState([]);
  const [modalVisible, setModalVisible] = React.useState(false);
  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  useEffect(() => {
    getAssessmentInstructionById();
    const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}/Instructions/${assessmentId}`;
    userActivity(tabPath);
  }, []);

  let queryParams = {
    mode: "INSTRUCTION",
  };

  const getAssessmentInstructionById = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getAssessmentsByAssessmentId(accessToken, queryParams, assessmentId)
      .then((res) => {
        setAssessmentInstruction(res.data.instructions);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log("assessmentInstruction", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Token Expired");
        } else {
          notifyMessage("Something went wrong while fetching instruction");
        }
      });
  };

  // const goToAssessmentScreen = async (assessmentIdAndProductId) => {
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   await getAssessmentsByAssessmentIdAndProductId(
  //     accessToken,
  //     assessmentIdAndProductId
  //   )
  //     .then((res) => {
  //       console.log("resultAssessment", res.data);
  //       navigation.navigate("Assessment", {
  //         assessmentDetails: res.data,
  //         assessmentId,
  //         productId,
  //       });
  //     })
  //     .catch((error) => {
  //       console.log("errorFromInstruction", error);
  //     });
  // };

  const goToAssessmentScreen = async (assessmentIdAndProductId) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const { assessmentId, productId } = assessmentIdAndProductId;
    if (!assessmentId) {
      console.error("Assessment ID is missing.");
      return;
    }
    try {
      const apiParams = productId ? assessmentIdAndProductId : { assessmentId };

      const res = await getAssessmentsByAssessmentIdAndProductId(
        accessToken,
        apiParams
      );
      console.log("res", res.data);
      navigation.navigate("Assessment", {
        assessmentDetails: res?.data,
        assessmentId,
        productId,
        scholarShipName,
        getIdFromInstruction: res?.data?.id,
      });
    } catch (error) {
      if (error.response.status === 400) {
        notifyWarningMessage("Assessment already submitted");
        // navigation.navigate("ReportScreen");
      }
      console.error("Error from Instruction", error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[{ display: "flex", flex: 1 }]}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color={Colors.buttonBackgroundColor}
            />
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
              {/* <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  Layout.display,
                ]}
              >
                <TouchableOpacity onPress={goToCoinScreen}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{getCoinFromRedux}</Text>
                  </View>
                  <Image
                    style={styles.icon}
                    source={Images.header.coin}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View> */}
            </View>
            {scholarShipName === "Scholarship Test" ? (
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                {scholarShipName}
              </Text>
            ) : (
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                {assessmentName}
              </Text>
            )}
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
                  // maxHeight: 500,
                  marginTop: "3%",
                  paddingTop: 0,
                  paddingBottom: "60%",
                },
              ]}
            >
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ marginLeft: "2%" }}>
                  <HTMLView
                    value={assessmentInstruction}
                    stylesheet={customStyles}
                  />
                </View>
              </ScrollView>
            </View>
            {/* <Assessment setModalVisible={setModalVisible} modalVisible={modalVisible} assessmentId={assessmentId} productId={productId}/> */}
            {/* <Assessment
              setModalVisible={setModalVisible}
              modalVisible={modalVisible}
              assessmentId={assessmentId}
              productId={productId}
            /> */}
          </View>
        )}
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color={Colors.buttonBackgroundColor}
            />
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
              onPress={() =>
                goToAssessmentScreen({
                  assessmentId: assessmentId,
                  productId: productId,
                })
              }
            >
              {/* <PrimaryGradient styleProp={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter,]}> */}
              {scholarShipName === "Scholarship Test" ? (
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  START SCHOLARSHIP TEST
                </Text>
              ) : (
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  START TEST
                </Text>
              )}

              {/* </PrimaryGradient> */}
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
    paddingTop: "3%",
    backgroundColor: Colors.screenBackgroundColor,
  },
  gradientBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
  icon: {
    width: 28,
    height: 28,
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "-1%",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
