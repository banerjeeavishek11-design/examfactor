import { StyleSheet, Text, View, Image, ActivityIndicator } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Badge, Provider, Searchbar } from "react-native-paper";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";
import { MakepaymentBottomSheet } from "../../components";
import { useSelector } from "react-redux";
import { chaptersList } from "../../services/practiceService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getMyPurchasedProducts } from "../../services/studentService";
import Toast from "react-native-toast-message";
import { notifyMessage } from "../../utils/error-toast-API";
import Cross from "react-native-vector-icons/AntDesign";
import WebEngage from "react-native-webengage";

var webengage = new WebEngage();

const ChapterWisePreparation = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const [mainChapList, setMainChapList] = useState([]);
  const [chapterList, setChapterList] = useState([]);
  const [mainLockedChapList, setMainLockedChapList] = useState([]);
  const [lockedChapList, setLockedChapList] = useState([]);
  const [locked, setLocked] = useState(true);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const routeParams = useRoute().params;

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const getCoinFromRedux = useSelector(
    (state) => state.coinStore.coinContainer
  );
  const [selectedSubject, setSelectedSubject] = useState();
  const scrollViewRef = useRef(null);
  let lockedIndex = 1;

  useEffect(() => {
    getProductsList();
  }, []);

  useEffect(() => {
    if (selectedSubject?.subjectId) {
      setChapterList([]);
      setMainChapList([]);
      setMainLockedChapList([]);
      setLockedChapList([]);
      getChapterList();
    }
  }, [selectedSubject]);

  // useEffect(() => {
  //   console.log("chap list", chapterList);
  // }, [chapterList]);
  // useEffect(() => {
  //   console.log("locked chap list", lockedChapList);
  // }, [lockedChapList]);

  const getProductsList = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await getMyPurchasedProducts(accessToken);
      console.log("product data", res.data);
      res.data.forEach((ele) => {
        if (ele.prop)
          ele.prop.product.serviceMapping.forEach((val) => {
            if (val.type === "PRACTICE") {
              setLocked(false);
            }
          });
      });
      manageSelectedSubject();
    } catch (error) {
      console.log("product list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setLoading(false);
        notifyMessage("Token Expired");
      } else {
        notifyMessage("Something went wrong while fetching chapters");
        navigation.goBack();
      }
    }
  };

  const getChapterList = async () => {
    setLoading(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const chapterData = await chaptersList(
        accessToken,
        selectedSubject.subjectId
      );
      chapterData.data.chapters.sort((a, b) => a.displaySeq - b.displaySeq);
      console.log("locked", locked);
      if (locked) {
        setChapterList([chapterData.data.chapters[0]]);
        setMainChapList([chapterData.data.chapters[0]]);
        const slicedAr = chapterData.data.chapters.slice(1);
        setMainLockedChapList(slicedAr);
        setLockedChapList(slicedAr);
      } else {
        setChapterList(chapterData.data.chapters);
        setMainChapList(chapterData.data.chapters);
      }
      setLoading(false);
    } catch (error) {
      console.log("chapter list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setLoading(false);
        notifyMessage("Token Expired");
      } else {
        notifyMessage("Something went wrong while fetching chapters");
        navigation.goBack();
      }
    }
  };

  const manageSelectedSubject = () => {
    if (routeParams?.subjectCode) {
      const subject = selectedGoals[0].exams[0].subjects.filter(
        (val) => val.subjectId === routeParams.subjectCode
      )[0];
      setSelectedSubject(subject);
    } else {
      setSelectedSubject(selectedGoals[0].exams[0].subjects[0]);
    }
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleButtonPress = (subject, index) => {
    console.log("subject", subject);
    webengage.track("course_selected", {
      course_name: subject.subjectId,
      course_url: "",
    });
    setSelectedSubject(subject);
    const buttonWidth = 100; // Adjust this value as needed for your button width
    const scrollX = index * buttonWidth; // Calculate the position to scroll to
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  const onSearchChapters = (search) => {
    setSearchText(search);
    const searchItem = mainChapList.filter((val) =>
      val.chapterDesc.toLowerCase().includes(search.toLowerCase())
    );
    const searchItemLocked = mainLockedChapList.filter((val) =>
      val.chapterDesc.toLowerCase().includes(search.toLowerCase())
    );
    setChapterList(searchItem);
    setLockedChapList(searchItemLocked);
  };

  const handleChapterSelect = (chapter, chapterName) => {
    navigation.navigate("CurrentChapters", {
      subjectId: chapter.subjectId,
      unitId: chapter.unitId,
      chapterId: chapter.chapterId,
      chapterName,
    });
    webengage.track("assessment_initiated", {
      chapter_name: chapterName,
      course_name: chapter.subjectId,
      course_url: "",
      time: new Date(),
    });
  };

  //call this method to show the payment bottom sheet
  const showPaymentModal = () => {
    setmakePaymentBottomSheetVisible(true);
  };

  const openToast = () => {
    Toast.show({
      type: "error",
      text2: "Something went wrong while fetching product details",
      position: "bottom",
    });
  };

  return (
    <View style={[Layout.container]}>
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
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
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
                  { color: Colors.streakTextColor, marginLeft: "3%" },
                ]}
              >
                Chapter-wise Preparation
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
              <View style={styles.coinContainer}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{getCoinFromRedux}</Text>
                </View>
                <Image
                  style={styles.icon}
                  source={Images.header.coin}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View> */}
        </View>
        {/* this is for testing the payment functionality in practice */}
        {/* <TouchableOpacity onPress={openToast}>
          <Text style={{ color: "white" }}>Open Payment</Text>
        </TouchableOpacity> */}
        <ScrollView
          ref={scrollViewRef}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          {!searchText && (
            <View
              style={{
                paddingBottom: "2%",
                marginTop: 10,
                marginBottom: 5,
                flexDirection: "row",
              }}
            >
              {selectedSubject?.subjectId &&
                selectedGoals[0].exams[0].subjects.map((ele, i) => (
                  <TouchableOpacity
                    key={i}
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
          )}
        </ScrollView>
        <View
          style={{
            marginTop: "4%",
            paddingBottom: "4%",
          }}
        >
          <Searchbar
            placeholder="Search Chapters"
            placeholderTextColor="rgba(275, 275, 275, 0.5)"
            iconColor="rgba(275, 275, 275, 0.5)"
            inputStyle={[Fonts.fontSizeTiny, { color: Colors.white }]}
            onChangeText={onSearchChapters}
            style={{
              backgroundColor: "#09070E",
              borderColor: "rgba(275, 275, 275, 0.5)",
              borderWidth: 1,
              borderRadius: 8,
              fontSize: 20,
            }}
            clearButtonMode="while-editing"
            clearIcon={() =>
              searchText ? (
                <Cross name="close" color={"gray"} size={20} />
              ) : (
                <></>
              )
            }
            selectionColor={Colors.buttonTextColor}
          />
        </View>
        {loading ? (
          <View style={[styles.loader]}>
            <ActivityIndicator size="large" color="white" />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View
              style={{
                paddingBottom: "60%",
              }}
            >
              <View>
                {chapterList &&
                  chapterList.map((ele, i) => (
                    <View key={ele.chapterId}>
                      <CommonButton
                        title={`C${i + 1}: ${ele.chapterDesc}`}
                        timeSubTitle={`Estimated time: ${ele.estimatedDuration} mins `}
                        icon={
                          <AntDesign
                            name="arrowright"
                            color={"#27D4FA"}
                            size={20}
                            // style={{ top: -14 }}
                          />
                        }
                        titleColor={Colors.white}
                        timeSubTitleColor={Colors.streakTextColor}
                        onPress={() =>
                          handleChapterSelect(
                            ele,
                            `C${i + 1}: ${ele.chapterDesc}`
                          )
                        }
                      />
                    </View>
                  ))}
                {lockedChapList &&
                  lockedChapList.map((ele) => {
                    lockedIndex += 1;
                    return (
                      <View key={ele.chapterId}>
                        <CommonButton
                          title={`C${lockedIndex}: ${ele.chapterDesc}`}
                          timeSubTitle={`Estimated time: ${ele.estimatedDuration} mins `}
                          icon={
                            <Fontisto
                              name="locked"
                              color={"#27D4FA"}
                              size={15}
                              // style={{ top: -14 }}
                            />
                          }
                          titleColor={Colors.white}
                          timeSubTitleColor={Colors.streakTextColor}
                          onPress={showPaymentModal}
                        />
                      </View>
                    );
                  })}
              </View>

              {/* <View>
                    <View
                      style={[
                        Layout.display,
                        Layout.row,
                        Layout.justifyContentBetween,
                        Layout.alignItemsCenter,
                        { marginTop: "5%" },
                      ]}
                    >
                      <Text
                        style={[
                          Fonts.fontSizeExtraSmall,
                          Fonts.fontWeightLarge,
                          { color: Colors.white, opacity: Opacity.opacity },
                        ]}
                      >
                        GET UNLIMITED ACCESS
                      </Text>
                      <TouchableOpacity
                        onPress={() => setmakePaymentBottomSheetVisible(true)}
                      >
                        <Text
                          style={[
                            Fonts.fontWeightTiny,
                            Fonts.fontWeightLarge,
                            { color: Colors.buttonTextColor, marginRight: 5 },
                          ]}
                        >
                          UPGRADE NOW
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {lockChapters.chapters.buttonDetails.map((ele, i) => (
                      <TouchableOpacity
                        key={i}
                        style={[Common.button.commonButton, {}]}
                      >
                        <View
                          style={[
                            { display: "flex", flex: 12 },
                            Layout.col,
                            Layout.justifyContentCenter,
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              { color: Colors.white, marginTop: "3%" },
                            ]}
                          >
                            {ele.title}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.streakTextColor, marginTop: "2%" },
                            ]}
                          >
                            {ele.timeSubTitle}
                          </Text>
                          <Text
                            style={[
                              Fonts.fontSizeSmall,
                              Fonts.fontWeightSmall,
                              { color: Colors.mocksSubTitleColor, marginTop: "2%" },
                            ]}
                          >
                            4 strong & 5 weak concepts identified with NEO
                          </Text>
                        </View>
                        <View style={{ flex: 1, marginTop: "2%" }}>
                          <Fontisto
                            name="locked"
                            color={"#27D4FA"}
                            size={20}
                            style={{ top: -14 }}
                          />
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View> */}
            </View>
          </ScrollView>
        )}
      </View>
      <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
        keyFeature={"PRACTICE"}
      />
    </View>
  );
};

export default ChapterWisePreparation;

const styles = StyleSheet.create({
  loader: {
    marginTop: "50%",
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
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.white,
    opacity: Opacity.opacity,
  },
  divider: {
    height: 1,
    backgroundColor: "#0B0B18",
  },
  coinContainer: {
    flexDirection: "column",
    alignItems: "center",
  },
  icon: {
    width: 28,
    height: 28,
    marginTop: "-4%",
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
