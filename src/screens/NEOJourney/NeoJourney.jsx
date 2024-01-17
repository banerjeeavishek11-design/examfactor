import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
// import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import {
  Circularprogressbar,
  UnitProgressChapterStepper,
  ProgressGamify,
  MakepaymentBottomSheet,
  PrimaryGradient,
} from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Badge, Provider } from "react-native-paper";
import { useSelector } from "react-redux";
import { chaptersList } from "../../services/practiceService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { notifyMessage } from "../../utils/error-toast-API";
import { getDiagnosticsDetails } from "../../services/studentService";

const NeoJourney = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const progress = 100;
  const scrollViewRef = useRef(null);
  const [buttons, setButtons] = useState([
    { id: 3, text: "Physics", active: true },
    { id: 4, text: "Mathematics", active: false },
    { id: 5, text: "Chemistry", active: false },
  ]);
  const [activeButton, setActiveButton] = useState("button2");
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chapLoading, setChapLoading] = useState(false);
  const [topicList, setTopicList] = useState();
  const [selectedTopic, setSelectedTopic] = useState();

  // const chapterList = [
  //   chaptersList1,
  //   chaptersList2,
  //   chaptersList3,
  //   chaptersList4,
  // ];
  const [chapListIndex, setChapListIndex] = useState(0);
  const [chapList, setChapList] = useState([]);

  const coinCount = useSelector((state) => state.coinStore.coinContainer);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const [selectedSubject, setSelectedSubject] = useState(
    selectedGoals[0].exams[0].subjects[0]
  );

  const handleButtonPress = (subject, index) => {
    setSelectedSubject(subject);
    const buttonWidth = 100; // Adjust this value as needed for your button width
    const scrollX = index * buttonWidth; // Calculate the position to scroll to
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };
  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleChapterChangePress = (type) => {
    const index = chapListIndex;
    if (type === "right") {
      if (index + 1 >= chapList.length) {
        setChapListIndex(0);
      } else {
        setChapListIndex((prev) => prev + 1);
      }
    } else {
      if (index - 1 < 0) {
        setChapListIndex(chapList.length - 1);
      } else {
        setChapListIndex((prev) => prev - 1);
      }
    }
  };

  const handleStartNeoJourney = () => {
    // navigation.navigate("NEOJourneyInstructions")
  };

  useEffect(() => {
    getChapterList();
  }, []);

  useEffect(() => {
    if (chapList[chapListIndex]?.unitId) {
      getDiagnosticsDetailsByUnitId();
      chapList[chapListIndex].topics.sort(
        (a, b) => a.displaySeq - b.displaySeq
      );
      setTopicList(chapList[chapListIndex].topics);
      setSelectedTopic(chapList[chapListIndex].topics[0]);
    }
  }, [chapList, chapListIndex]);

  const getChapterList = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const chapterData = await chaptersList(
        accessToken,
        selectedSubject.subjectId
      );
      chapterData.data.chapters.sort((a, b) => a.displaySeq - b.displaySeq);
      setChapList(chapterData.data.chapters);
      console.log(chapterData.data.chapters);
      setIsLoading(false);
    } catch (error) {
      console.log("chapter list error", error);
      if (error?.response?.status === 401 || error.code === "invalid_grant") {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setIsLoading(false);
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching chapters");
        navigation.goBack();
      }
    }
  };

  const getDiagnosticsDetailsByUnitId = async () => {
    setChapLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    let queryParams = {
      sort: [],
      subjectId: selectedSubject.subjectId,
      unitId: chapList[chapListIndex]?.unitId,
    };
    getDiagnosticsDetails(accessToken, queryParams)
      .then((res) => {
        console.log("resFrom.Diagnostics", res.data);
        setChapLoading(false);
      })
      .catch((error) => {
        console.log("error From Diagnostics", error);
        if (error?.response?.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          setChapLoading(false);
          notifyMessage("Login required");
        } else {
          notifyMessage(
            "Something went wrong while fetching diagnostics details"
          );
          navigation.goBack();
        }
      });
  };

  const showSelectedTopic = (topicId) => {
    const temp = topicList.find((ele) => ele.id === topicId);
    if (temp) {
      setSelectedTopic(temp);
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={{ backgroundColor: "#0D0D1B" }}>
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
                    { color: Colors.streakTextColor, marginLeft: "4%" },
                  ]}
                >
                  NEO Journey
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
                <View style={[styles.container]}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{coinCount}</Text>
                  </View>
                  <Image
                    style={styles.icon}
                    source={Images.header.coin}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            ref={scrollViewRef}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            <View style={[Layout.row, { marginTop: "2%", marginBottom: "2%" }]}>
              {selectedSubject?.subjectId &&
                selectedGoals[0].exams[0].subjects.map((ele, i) => (
                  <TouchableOpacity
                    key={ele.subject}
                    style={[
                      styles.button,
                      {
                        borderColor: Colors.buttonBorderColor,
                        borderWidth:
                          ele.subjectId === selectedSubject.subjectId ? 1 : 0,
                      },
                    ]}
                    onPress={() => {
                      handleButtonPress(ele, i);
                    }}
                  >
                    <Text
                      style={[
                        ele.subjectId === selectedSubject.subjectId
                          ? styles.activeButton
                          : styles.buttonText,
                        Fonts.fontWeightLarge,
                      ]}
                    >
                      {ele.subject}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          </ScrollView>
          {isLoading ? null : (
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween]}>
              <TouchableOpacity
                onPress={() => handleChapterChangePress("left")}
                disabled={chapListIndex === 0}
                style={{ opacity: chapListIndex === 0 ? 0.5 : 1 }}
              >
                <AntDesign name="arrowleft" color={"#27D4FA"} size={20} />
              </TouchableOpacity>
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white, width: "80%" },
                ]}
              >
                Unit {chapListIndex + 1}: {chapList[chapListIndex]?.chapterDesc}
              </Text>
              <TouchableOpacity
                onPress={() => handleChapterChangePress("right")}
                style={{
                  opacity: chapListIndex === chapList.length - 1 ? 0.5 : 1,
                }}
                disabled={chapListIndex === chapList.length - 1}
              >
                <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* {isLoading || chapLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : ( */}
        <ScrollView>
          <View style={[Layout.paddingForFullScreen]}>
            <View
              style={[
                Layout.fullWidth,
                {
                  height: 220,
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  paddingBottom: "20%",
                },
              ]}
            >
              <View
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { padding: "4%" },
                ]}
              >
                <View style={{ width: "60%" }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontSizeLarge,
                      { color: Colors.white },
                    ]}
                  >
                    Ch 1: fdbfsbfnsffs
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontSizeSmall,
                      {
                        color: Colors.white,
                        marginTop: "3%",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    Heating effect of electric current and its applications
                  </Text>
                </View>
                <View>
                  <Circularprogressbar progress={progress} />
                </View>
              </View>
              <View style={styles.divider} />
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  { padding: "4%" },
                ]}
              >
                <View>
                  <TouchableOpacity onPress={handleStartNeoJourney}>
                    <PrimaryGradient
                      styleProp={[
                        styles.enrollBtn,
                        Layout.alignItemsCenter,
                        Layout.justifyContentCenter,
                      ]}
                    >
                      <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>
                        START YOUR JOURNEY
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightLarge,
                      {
                        color: "#49E1FB",
                        textAlign: "right",
                      },
                    ]}
                  >
                    3/3
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      {
                        color: Colors.white,
                        textAlign: "right",
                        opacity: Opacity.opacity,
                      },
                    ]}
                  >
                    attempts remaining
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.unitProgressCard}>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  Layout.justifyContentBetween,
                  Layout.paddingForCard
                ]}
              >
                <View>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    Unit Progress
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.textGray },
                    ]}
                  >
                    Estimated time:{" "}
                  </Text>
                  <Text
                    style={[
                      Fonts.fontSizeSmall,
                      Fonts.fontWeightSmall,
                      { color: Colors.textGray },
                    ]}
                  >
                    10-30 mins per chapter{" "}
                  </Text>
                </View>
                <View style={[Layout.row]}>
                  {/* <TouchableOpacity
                  onPress={() => handleButtonClick("button1")}
                  style={[
                    styles.button1,
                    activeButton === "button1" && styles.activeButton1,
                  ]}
                >
                  <Image
                    source={Images.practiceJourney.roadStepper}
                    style={[
                      styles.buttonImage,
                      { width: 25, height: 25 },
                      activeButton === "button1" && { tintColor: "#27D4FA" },
                    ]}
                  />
                </TouchableOpacity> */}
                  {/* <TouchableOpacity
                  onPress={() => handleButtonClick("button2")}
                  style={[
                    styles.button1,
                    activeButton === "button2" && styles.activeButton1,
                  ]}
                >
                  <Image
                    source={Images.practiceJourney.menuStepper}
                    style={[
                      styles.buttonImage,
                      { width: 25, height: 25 },
                      activeButton === "button2" && { tintColor: "#27D4FA" },
                    ]}
                  />
                </TouchableOpacity> */}
                </View>
              </View>
              <View>
                {/* {activeButton === "button2" && (
                <View
                  style={{
                    color: "white",
                  }}
                >
                  <ProgressGamify chaptersList={currentChapList} />
                </View>
              )} */}
                {activeButton === "button2" && (
                  <View>
                    <UnitProgressChapterStepper
                      list={topicList?.map((ele) => {
                        return {
                          id: ele.topicId,
                          name: ele.displayNames[0].name,
                          description: ele.topicDesc,
                          completedStatus: 0,
                        };
                      })}
                      handlePress={showSelectedTopic}
                    />
                  </View>
                )}
              </View>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: "auto",
                  borderRadius: 14,
                  marginTop: "4%",
                  paddingLeft: 0,
                  paddingRight: 0,
                },
              ]}
            >
              <View style={{ paddingLeft: "4%", paddingRight: "4%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  Complete the Unit and unlock our custom Unit test feature:
                </Text>
              </View>
              <View
                style={[
                  styles.divider,
                  { marginTop: "3%", marginBottom: "3%" },
                ]}
              />
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { paddingLeft: "4%", paddingRight: "4%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    { color: "#437681" },
                  ]}
                >
                  Spot weak areas
                </Text>
                <AntDesign
                  name="arrowright"
                  color={"#437681"}
                  size={20}
                  style={{ marginLeft: "6%" }}
                />
              </TouchableOpacity>
              <View
                style={[
                  styles.divider,
                  { marginTop: "3%", marginBottom: "3%" },
                ]}
              />
              <TouchableOpacity
                style={[
                  Layout.row,
                  Layout.justifyContentBetween,
                  { paddingLeft: "4%", paddingRight: "4%" },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    { color: "#437681" },
                  ]}
                >
                  Enhance strong areas
                </Text>
                <AntDesign
                  name="arrowright"
                  color={"#437681"}
                  size={20}
                  style={{ marginLeft: "6%" }}
                />
              </TouchableOpacity>
            </View>

            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  height: 100,
                  borderRadius: 14,
                  marginTop: "4%",
                },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                You will earn
              </Text>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "2%" },
                ]}
              >
                <Image
                  style={{ width: 16, height: 16 }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: "2%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  20 coins on chapter completion
                </Text>
              </View>
              <View
                style={[
                  Layout.row,
                  Layout.alignItemsCenter,
                  { marginTop: "2%" },
                ]}
              >
                <Image
                  style={{ width: 16, height: 16 }}
                  source={Images.header.coin}
                  resizeMode={"contain"}
                />
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                      marginLeft: "2%",
                      opacity: Opacity.opacity,
                    },
                  ]}
                >
                  50 coins on unit completion
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      {/* // )} */}

      {/* {isLoading || chapLoading ? null : ( */}
        <View
          style={[
            styles.buttomView,
            Layout.row,
            Layout.alignItemsCenter,
            Layout.justifyContentBetween,
            { backgroundColor: Colors.bottomTabBackgroundColor },
          ]}
        >
          <View
            style={[
              Layout.col,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
            ]}
          >
            <Text
              style={[
                Fonts.fontSizeTiny,
                Fonts.fontWeightSmall,
                { color: Colors.white },
              ]}
            >
              Get unlimited access
            </Text>
            <View style={[Layout.rowCenter]}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                ₹ 2,199
              </Text>
              <Text
                style={[
                  Fonts.fontSizeSmall,
                  Fonts.fontWeightSmall,
                  { color: Colors.white, opacity: Opacity.opacity },
                ]}
              >
                {" "}
                for 3 months
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setmakePaymentBottomSheetVisible(true)}
          >
            <PrimaryGradient
              styleProp={[
                styles.enrollBtn,
                Layout.alignItemsCenter,
                Layout.justifyContentCenter,
              ]}
            >
              <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>
                BUY NOW
              </Text>
            </PrimaryGradient>
          </TouchableOpacity>
        </View>
      {/* // )} */}

      <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={"PRACTICE"}
      />
    </View>
  );
};

export default NeoJourney;

const styles = StyleSheet.create({
  loader: {
    minHeight: "70%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    marginLeft: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    borderColor: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  activeButtonText: {
    color: Colors.buttonBorderColor,
  },
  divider: {
    height: 1,
    backgroundColor: "#0B0B18",
    borderWidth: 1,
  },
  unitProgressCard: {
    width: "100%",
    height: "auto",
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop:'4%',
    paddingBottom:'6%'
  },

  button1: {
    borderColor: "lightgray",
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  activeButton1: {
    borderColor: "#27D4FA",
  },
  buttomView: {
    height: 90,
    borderTopRightRadius: 14,
    borderTopLeftRadius: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.white,
    padding: "5%",
  },
  enrollBtn: {
    height: 42,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  coinContainer: {
    flexDirection: "column",
    alignItems: "center",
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
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
});

const chaptersList1 = [
  {
    id: 1,
    name: "Electric flux",
    completed: false,
    isStarted: false,
  },
  {
    id: 2,
    name: "Electric field",
    completed: false,
    isStarted: false,
  },
  {
    id: 3,
    name: "Electric charges and their conservation",
    completed: false,
    isStarted: false,
  },
  {
    id: 4,
    name: "Electric potential",
    completed: false,
    isStarted: false,
  },
];
const chaptersList2 = [
  {
    id: 1,
    name: "Electric flux",
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: "Electric field",
    completed: true,
    isStarted: false,
  },
  {
    id: 3,
    name: "Electric charges and their conservation",
    completed: false,
    isStarted: true,
  },
  {
    id: 4,
    name: "Electric potential",
    completed: false,
    isStarted: false,
  },
];
const chaptersList3 = [
  {
    id: 1,
    name: "Electric flux",
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: "Electric field",
    completed: true,
    isStarted: false,
  },
  {
    id: 3,
    name: "Electric charges and their conservation",
    completed: true,
    isStarted: false,
  },
  {
    id: 4,
    name: "Electric potential",
    completed: true,
    isStarted: false,
  },
];
const chaptersList4 = [
  {
    id: 1,
    name: "Electric flux",
    completed: true,
    isStarted: false,
  },
  {
    id: 2,
    name: "Electric field",
    completed: true,
    isStarted: false,
  },
];
