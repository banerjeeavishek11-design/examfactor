import {
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import Downarrow from "react-native-vector-icons/FontAwesome";
import Rightarrow from "react-native-vector-icons/AntDesign";
import Arrow from "react-native-vector-icons/AntDesign";
import Star from "react-native-vector-icons/FontAwesome";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import { getProductsByProductId } from "../../services/productService";
import moment from "moment";
import HTMLView from "react-native-htmlview";
import { useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { notifyMessage } from "../../utils/error-toast-API";
import { userActivity } from "../../utils/userActivity";
import { host, productService } from "../../environment/Environment";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { generateUniqueFilename } from "../../utils/utility-methods";
import RNFetchBlob from "rn-fetch-blob";

const buttons = {
  DIAGNOSTIC: {
    name: "DIAGNOSTIC",
    buttonDetails: [
      {
        id: 1,
        title: "Science  -  Thermodynamics",
        subTitle: "20 Questions •  30 mins",
      },
      {
        id: 2,
        title: "Physics  -  Magnetism",
        subTitle: "20 Questions •  30 mins",
      },
    ],
  },
  MOCKS: {
    name: "MOCKS",
    buttonDetails: [
      {
        id: 1,
        title: "Conductors and insulators",
        subTitle: "Going live on June 22, 2023",
      },
      {
        id: 2,
        title: "Electric potential",
        subTitle: "Going live on June 22, 2023",
      },
    ],
  },
  Frequently_Asked_Question: {
    name: "Frequently asked questions",
    buttonDetails: [
      {
        id: 1,
        title: "What kind of question will be there?",
        subTitle:
          "The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online. These tests will be available till 3 months from unlocking the test. 1 Mock & 1 Diagnostic is already Live",
      },
      { id: 2, title: "How long is this course?" },
      { id: 3, title: "Will there be a report after completion?" },
      { id: 4, title: "How long is this course?" },
    ],
  },
};

const htmlstyle = {
  p: { color: "white" },
  div: { color: "white" },
};

const ProductInfositeAfterEnrolling = () => {
  const { Layout, Images, Fonts } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const [productInfo, setProductInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewDetails, setViewDetails] = useState(false);
  const [filteredInprogressAssessments, setFilteredInprogressAssessments] =
    useState([]);
  const [filteredCompletedAssessments, setFilteredCompletedAssessments] =
    useState([]);
  const { productId } = route.params;
  console.log("productIdFromAfterEnroll", productId);
  const launchDate = moment(productInfo?.launchDate).format("LL");

  const [tabButtons, setTabButtons] = useState([
    { id: 1, text: "To do", active: true },
    { id: 2, text: "Completed", active: false },
  ]);

  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );

  useFocusEffect(
    React.useCallback(() => {
      getProductById();
      const tabPath = `/post-login/AssessmentTab/ProductInfositeBeforeEnroll/${productId}`;
      userActivity(tabPath);
    }, [])
  );

  // const backToProductInfositeBeforeEnrollScreen = () => {
  //   navigation.navigate("ProductInfositeBeforeEnroll", {  });
  // };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const goToInstructionsScreen = (element) => {
    let assessmentId = element.assessmentId;
    let assessmentName = element.assessmentName;
    navigation.navigate("Instructions", {
      assessmentId,
      assessmentName,
      productId,
    });
  };

  const goToReportScreen = (sessionId, assessmentId) => {
    if (sessionId) {
      navigation.navigate("ReportScreen", {
        sessionId,
        assessmentId,
      });
    }
  };

  const handleClick = (buttonId) => {
    // Update the active state of buttons
    const updatedButtons = tabButtons.map((button) => {
      if (button.id === buttonId) {
        return { ...button, active: true };
      } else {
        return { ...button, active: false };
      }
    });
    setTabButtons(updatedButtons);
  };

  const getProductById = async () => {
    setIsLoading(true);
    getProductsByProductId(productId)
      .then((res) => {
        setProductInfo(res.data);
        setIsLoading(false);
        console.log("productInfo", res.data);
        console.log("mock redux data", mockDetails);
        handleInprogress(res.data);
        handleCompleted(res.data);
      })
      .catch((error) => {
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching product details");
        }
        console.log("productError", error);
      });
  };

  const mockDetails = useSelector(
    (state) => state.purchasedProduct.purchasedProductContainer
  );

  const handleInprogress = (product) => {
    const temp = product.linkedAssessment?.filter((ele) => {
      let assessmentState;
      for (let i = 0; i < mockDetails.length; i++) {
        if (
          mockDetails[i]?.assessmentsState &&
          mockDetails[i]?.assessmentsState[ele.assessmentId]
        ) {
          assessmentState = mockDetails[i]?.assessmentsState[ele.assessmentId];
          // console.log('assessmentStateInprogress', assessmentState);
        }
      }
      return (
        (assessmentState && assessmentState?.state === "INPROGRESS") ||
        assessmentState?.state === "NOT_STARTED"
      );
    });
    setFilteredInprogressAssessments(temp);
  };

  const handleCompleted = (product) => {
    const temp = product.linkedAssessment?.filter((ele) => {
      let assessmentState;
      for (let i = 0; i < mockDetails.length; i++) {
        if (
          mockDetails[i]?.assessmentsState &&
          mockDetails[i]?.assessmentsState[ele.assessmentId]?.sessionId
        ) {
          assessmentState = mockDetails[i]?.assessmentsState[ele.assessmentId];
          console.log("assessmentStateCompleted", assessmentState);
        }
      }
      if (assessmentState && assessmentState.state === "COMPLETED") {
        ele.sesessionId = assessmentState.sessionId;
      }
      return assessmentState && assessmentState.state === "COMPLETED";
    });

    setFilteredCompletedAssessments(temp);
  };

  const downloadSyllabus = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const { dirs } = RNFetchBlob.fs;
    const dirToSave =
      Platform.OS == "ios" ? dirs.DocumentDir : dirs.DownloadDir;
    const filename = productInfo.syllabusFileName
      ? productInfo.syllabusFileName
      : "file.pdf";
    const uniqueFilename = generateUniqueFilename(filename);
    console.log("unique filename", uniqueFilename);
    try {
      const pdfData = await RNFetchBlob.config({
        fileCache: true,
        ios: {
          fileCache: true,
          title: uniqueFilename,
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: "pdf",
        },
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          title: uniqueFilename,
          mediaScannable: true,
          mime: "application/pdf",
          path: `${dirToSave}/${uniqueFilename}`,
          appendExt: "pdf",
        },
      }).fetch("GET", `${productService}/v1/products/${productId}/syllabus`, {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${accessToken}`,
        Host: host,
      });
      const filePath = `${dirToSave}/${uniqueFilename}`;
      if (Platform.OS === "ios") {
        await RNFetchBlob.fs.mv(pdfData.path(), filePath);
        await RNFetchBlob.fs.writeFile(filePath, pdfData.data, "base64");
        RNFetchBlob.ios.previewDocument(filePath);
      }
      console.log("saved in ", pdfData.path());
      Toast.show({
        type: "success",
        text1: "Syllabus downloaded",
        position: "bottom",
      });
      console.log("PDF downloaded successfully");
    } catch (error) {
      console.log("Error from downloadSyllabus", error);
      Toast.show({
        type: "error",
        text1: "There is some issue while downloading the syllabus",
        position: "bottom",
      });
    }
  };

  const showDetails = () => {
    setViewDetails((viewDetails) => !viewDetails);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
      <View style={[Layout.paddingForFullScreen, { paddingBottom: "15%" }]}>
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color={Colors.buttonBackgroundColor}
            />
          </View>
        ) : (
          <View>
            <View
              style={[
                Layout.rowHCenter,
                Layout.justifyContentBetween,
                Layout.display,
                { paddingBottom: "4%" },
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
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{getCoinFromRedux}</Text>
                  </View>
                  <Image
                    style={styles.icon}
                    source={Images.header.coin}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: "25%" }}
            >
              {productInfo?.imageUrl ? (
                <Image
                  style={{ width: "100%", height: 140, borderRadius: 6 }}
                  source={{ uri: productInfo?.infoSiteImageUrl }}
                  resizeMode={"contain"}
                />
              ) : null}
              <View style={{ marginTop: 12 }}>
                <Text
                  style={[
                    Fonts.fontSizeLarge,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  {productInfo?.productName}
                </Text>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  {productInfo?.studentTenure} months Course • English
                </Text>
                <View style={[Layout.row, Layout.alignItemsCenter]}>
                  <Star name="star" color={"#FFAB48"} size={10} />
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: Colors.white, marginTop: "1%" },
                    ]}
                  >
                    {" "}
                    {productInfo?.prodctRating} •
                  </Text>
                  {/* <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightSmall,
                      { color: '#FFAB48', marginTop: '1%' },
                    ]}
                  >
                    {" "}
                    {productInfo?.noOfReview} students{" "}
                  </Text>
                  {productInfo?.reviewComment ? (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginTop: '1%' },
                      ]}
                    >
                      {' '}
                      {productInfo?.reviewComment} bought this pack
                    </Text>
                  ) : (
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightSmall,
                        { color: Colors.white, marginTop: '1%' },
                      ]}
                    >
                      bought this pack
                    </Text>
                  )} */}
                </View>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    Fonts.poppinsItalic,
                    {
                      color: Colors.white,
                      marginTop: "1%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  Launching on {launchDate}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { display: "flex", marginTop: "3%" },
                ]}
                onPress={showDetails}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightRegular,
                    { color: "#27D4FA" },
                  ]}
                >
                  View Details
                </Text>
                <Downarrow
                  name="angle-down"
                  color={"#27D4FA"}
                  size={20}
                  style={{ marginLeft: "1%", top: -2 }}
                />
              </TouchableOpacity>
              {viewDetails && (
                <View>
                  <View style={{ marginTop: "3%" }}>
                    {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                      <HTMLView
                        value={productInfo?.summary.replace(/\n|&nbsp;/g, "")}
                        stylesheet={htmlstyle}
                      />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginTop: "2%" },
                        ]}
                      >
                        {productInfo?.summary}
                      </Text>
                    )}
                  </View>

                  <View style={{ marginTop: "3%" }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      Description
                    </Text>
                    {/<[a-z][\s\S]*>/i.test(productInfo?.summary) ? (
                      <HTMLView
                        value={productInfo?.productDescription}
                        stylesheet={htmlstyle}
                      />
                    ) : (
                      <Text
                        style={[
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, marginTop: "2%" },
                        ]}
                      >
                        {productInfo?.productDescription}
                      </Text>
                    )}
                  </View>

                  <View style={{ marginTop: "5%" }}>
                    <TouchableOpacity
                      style={[
                        {
                          width: 166,
                          height: 40,
                          borderColor: Colors.buttonBorderColor,
                          borderWidth: 1,
                          borderRadius: 8,
                          justifyContent: "center",
                        },
                      ]}
                      onPress={downloadSyllabus}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          {
                            color: Colors.buttonBorderColor,
                            textAlign: "center",
                          },
                        ]}
                      >
                        Download Syllabus
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View
                    style={[
                      styles.card,
                      Layout.fullWidth,
                      Layout.autoHeight,
                      {
                        backgroundColor:
                          Colors.categoryScreenbuttonBackgroundColor,
                        padding: 15,
                        borderRadius: 12,
                      },
                    ]}
                  >
                    <View>
                      {/<[a-z][\s\S]*>/i.test(productInfo?.tableofContents) ? (
                        <HTMLView
                          value={productInfo?.tableofContents}
                          stylesheet={htmlstyle}
                        />
                      ) : (
                        <Text
                          style={[
                            Fonts.fontSizeSmall,
                            Fonts.fontWeightSmall,
                            { color: Colors.white, marginTop: "2%" },
                          ]}
                        >
                          {productInfo?.tableofContents}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>
              )}
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  Layout.alignItemsCenter,
                  { display: "flex", marginTop: "5%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeExtraSmall,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Contents
                </Text>
                {/* <View
                  style={[
                    Layout.row,
                    Layout.alignItemsCenter,
                    Layout.justifyContentBetween,
                  ]}
                >
                  <View style={{ marginLeft: "2%" }}>
                    <Text
                      style={[
                        Fonts.fontSizeExtraSmall,
                        Fonts.fontWeightSmall,
                        { color: Colors.white },
                      ]}
                    >
                      All
                    </Text>
                  </View>
                  <View>
                    <Downarrow
                      name="angle-down"
                      color={Colors.downArrowColor}
                      size={20}
                      style={{ top: -3 }}
                    />
                  </View>
                </View> */}
              </View>
              <View style={{ marginTop: "2%" }}>
                {productInfo?.serviceMapping?.map((ele, i) =>
                  ele.serviceItems?.map((item) => (
                    <View key={i} style={[Layout.row, { width: "92%" }]}>
                      <View style={[Layout.rowCenter, { width: "92%" }]}>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor },
                          ]}
                        >
                          {item.itemCount}
                        </Text>
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightSmall,
                            { color: Colors.streakTextColor, marginLeft: "2%" },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, " ")} •
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
              <View style={[Layout.row, { marginTop: "4%" }]}>
                {tabButtons.map((button) => (
                  <TouchableOpacity
                    key={button.id}
                    // onPress={() => handleButtonClick(button.id)}
                    onPress={() => {
                      handleClick(button.id);
                      // handleButtonClick(button.id);
                    }}
                    style={[
                      styles.TabButton,
                      Layout.alignItemsCenter,
                      Layout.justifyContentCenter,
                      {
                        borderWidth: 1,
                        borderColor: button.active
                          ? Colors.buttonTextColor
                          : "#22222F",
                        backgroundColor:
                          Colors.categoryScreenbuttonBackgroundColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        {
                          color: button.active
                            ? Colors.buttonTextColor
                            : Colors.textGray,
                        },
                      ]}
                    >
                      {button.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{ marginTop: "2%" }}>
                {productInfo?.serviceMapping?.map((ele, i) =>
                  ele.serviceItems?.map((item) => (
                    <View key={i} style={[Layout.row, { width: "92%" }]}>
                      <View
                        style={[
                          Layout.rowCenter,
                          { width: "92%", marginTop: "4%" },
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.textGray },
                          ]}
                        >
                          {item.itemCode.replace(/_/g, " ")}
                        </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
              {tabButtons[0].active ? (
                <View>
                  {/* <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.textGray },
                  ]}
                >
                  {buttons.DIAGNOSTIC.name}
                </Text>
              </View> */}
                  {/* <View>
                {buttons.DIAGNOSTIC.buttonDetails.map((ele) => (
                  <View key={ele.id}>
                    <CommonButton
                      title={ele.title}
                      subTitle={ele.subTitle}
                      icon={
                        <Rightarrow
                          name="arrowright"
                          color={"#27D4FA"}
                          size={25}
                        />
                      }
                      titleColor={Colors.white}
                      subTitleColor={Colors.white}
                      subTitleOpacity={Opacity.opacity}
                      onPress={() => goToInstructionsScreen()}
                    />
                    <View style={styles.progressBar}></View>
                  </View>
                ))}
              </View> */}

                  {/* <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.textGray },
                  ]}
                >
                  {buttons.MOCKS.name}
                </Text>
              </View> */}

                  {/* <View>
                {buttons.MOCKS.buttonDetails.map((ele) => (
                  <View key={ele.id}>
                    <CommonButton
                      title={ele.title}
                      subTitle={ele.subTitle}
                      icon={
                        <Rightarrow
                          name="arrowright"
                          color={"#27D4FA"}
                          size={25}
                          style={{ marginTop: "2%" }}
                        />
                      }
                      titleColor={Colors.white}
                      subTitleColor={Colors.lastWeekProgressBarColor}
                    />
                  </View>
                ))}
              </View> */}

                  <View>
                    {filteredInprogressAssessments?.map((ele, i) => (
                      <View key={i}>
                        <CommonButton
                          title={ele.assessmentName}
                          subTitle={ele.totalNoOfQuestions}
                          Question={<Text>Questions • </Text>}
                          time={ele.totalTime}
                          icon={
                            <Rightarrow
                              name="arrowright"
                              color={"#27D4FA"}
                              size={25}
                              style={{ marginTop: "2%" }}
                            />
                          }
                          titleColor={Colors.white}
                          subTitleColor={Colors.white}
                          subTitleOpacity={Opacity.opacity}
                          onPress={() => goToInstructionsScreen(ele)}
                        />
                      </View>
                    ))}
                    {!filteredInprogressAssessments.length && (
                      <Text
                        style={[
                          Fonts.fontSizeRegular,
                          Fonts.fontWeightSmall,
                          {
                            color: Colors.white,
                            textAlign: "center",
                            marginTop: "10%",
                          },
                        ]}
                      >
                        No Data Found
                      </Text>
                    )}
                  </View>
                </View>
              ) : tabButtons[1].active ? (
                <View>
                  {filteredCompletedAssessments?.map((ele, i) => {
                    console.log("ele", ele);
                    return (
                      <View key={i}>
                        <CommonButton
                          title={ele.assessmentName}
                          subTitle={ele.totalNoOfQuestions}
                          Question={<Text>Questions • </Text>}
                          time={ele.totalTime}
                          text={
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightSmall,
                                { color: Colors.buttonTextColor },
                              ]}
                            >
                              View Report
                            </Text>
                          }
                          titleColor={Colors.white}
                          subTitleColor={Colors.white}
                          subTitleOpacity={Opacity.opacity}
                          onPress={() =>
                            goToReportScreen(ele?.sesessionId, ele.assessmentId)
                          }
                        />
                      </View>
                    );
                  })}
                  {!filteredCompletedAssessments.length && (
                    <Text
                      style={[
                        Fonts.fontSizeRegular,
                        Fonts.fontWeightSmall,
                        {
                          color: Colors.white,
                          textAlign: "center",
                          marginTop: "10%",
                        },
                      ]}
                    >
                      No Data Found
                    </Text>
                  )}
                </View>
              ) : //  tabButtons[2].active ? (
              //   <Text
              //     style={{
              //       textAlign: "center",
              //       marginVertical: "20%",
              //       color: "white",
              //     }}
              //   >
              //     Blank Screen
              //   </Text>
              // ) :
              null}
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};

export default ProductInfositeAfterEnrolling;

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
  indicatorText: {
    fontSize: 18,
    marginTop: 12,
    color: "white",
  },
  card: {
    borderRadius: 6,
    width: "100%",
    height: "auto",
    borderWidth: 1,
    elevation: 2,
    marginTop: 15,
  },
  TabButton: {
    height: 42,
    borderRadius: 12,
    paddingLeft: 22,
    paddingRight: 22,
    margin: 15,
    marginTop: 0,
    marginLeft: 0,
    marginBottom: 0,
    borderWidth: 1,
  },
  progressBar: {
    position: "absolute",
    bottom: 0,
    marginLeft: "5%",
    marginRight: "4%",
    height: 2,
    backgroundColor: Colors.progressbarBackgroundColor,
    width: "18.4%",
  },
  icon: {
    width: 38,
    height: 38,
    marginTop: "-12%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "5%",
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
