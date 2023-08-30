import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { Badge, Provider, Searchbar } from "react-native-paper";
import { ScrollView } from "react-native-gesture-handler";
import { CommonButton } from "../../theme";
import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";
import { MakepaymentBottomSheet } from "../../components";
import { useSelector } from "react-redux";

const ChapterWisePreparation = () => {
  const { Layout, Images, Fonts, Common } = useTheme();
  const navigation = useNavigation();
  const [coinCount, setCoinCount] = useState(200);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showSearchItem, setShowSearchItem] = useState(true);
  const [makePaymentBottomSheetVisible, setmakePaymentBottomSheetVisible] =
    useState(false);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const [selectedSubject, setSelectedSubject] = useState(
    selectedGoals[0].exams[0].subjects[0]
  );

  const [buttons, setButtons] = useState([
    { id: 3, text: "Physics", active: true },
    { id: 4, text: "Mathematics", active: false },
    { id: 5, text: "Chemistry", active: false },
    { id: 6, text: "Chemistry", active: false },
    { id: 7, text: "Chemistry", active: false },
  ]);

  const commonButtons = {
    MOCKS: {
      name: "MOCKS",
      buttonDetails: [
        {
          id: 1,
          title: "C1: Electric Current",
          timeSubTitle: "Estimated time: 12 hours",
          subTitle: "4 strong & 5 weak areas identified with NEO",
        },
        // { id: 2, title: 'C2: Electric Field', timeSubTitle: 'Estimated time: 10 hours', subTitle: '4 strong & 5 weak areas identified with NEO' },
        // { id: 3, title: 'C2: Electric Field', timeSubTitle: 'Estimated time: 10 hours', subTitle: '4 strong & 5 weak areas identified with NEO' },
        // { id: 4, title: 'C2: Electric Field', timeSubTitle: 'Estimated time: 10 hours', subTitle: '4 strong & 5 weak areas identified with NEO' },
        // { id: 5, title: 'C2: Electric Field', timeSubTitle: 'Estimated time: 10 hours', subTitle: '4 strong & 5 weak areas identified with NEO' },
      ],
    },
  };

  const lockChapters = {
    chapters: {
      name: "Physics",
      buttonDetails: [
        {
          id: 1,
          title: "C1: Electric Current",
          timeSubTitle: "Estimated time: 12 hours",
          subTitle: "4 strong & 5 weak areas identified with NEO",
        },
        {
          id: 2,
          title: "C2: Electric Field",
          timeSubTitle: "Estimated time: 10 hours",
          subTitle: "4 strong & 5 weak areas identified with NEO",
        },
        {
          id: 2,
          title: "C2: Electric Field",
          timeSubTitle: "Estimated time: 10 hours",
          subTitle: "4 strong & 5 weak areas identified with NEO",
        },
        {
          id: 2,
          title: "C2: Electric Field",
          timeSubTitle: "Estimated time: 10 hours",
          subTitle: "4 strong & 5 weak areas identified with NEO",
        },
      ],
    },
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const handleButtonPress = (subject) => {
    setSelectedSubject(subject);
  };

  const onSearchChapters = (searchData) => {
    setSearchQuery(searchData);
    setShowSearchItem(searchData);
    console.log(searchData);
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
          <View
            style={[
              Layout.rowHCenter,
              Layout.justifyContentBetween,
              Layout.display,
            ]}
          >
            <TouchableOpacity onPress={goToCoinScreen}>
              <View style={styles.coinContainer}>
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
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{
            paddingBottom: 2,
          }}
        >
          <View
            style={[
              Layout.row,
              {
                marginTop: "2%",
              },
            ]}
          >
            {selectedGoals[0].exams[0].subjects.map((ele, i) => (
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
                  handleButtonPress(ele);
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
            value={searchQuery}
            style={{
              backgroundColor: "#09070E",
              borderColor: "rgba(275, 275, 275, 0.5)",
              borderWidth: 1,
              borderRadius: 8,
              fontSize: 20,
            }}
          />
        </View>
        <ScrollView>
          <View style={{ paddingBottom: "60%" }}>
            {searchQuery === showSearchItem ? null : (
              <View style={[{ paddingTop: "0%" }]}>
                {commonButtons.MOCKS.buttonDetails.map((ele) => (
                  <View key={ele.id}>
                    <CommonButton
                      title={ele.title}
                      subTitle={ele.subTitle}
                      timeSubTitle={ele.timeSubTitle}
                      icon={
                        <AntDesign
                          name="arrowright"
                          color={"#27D4FA"}
                          size={25}
                          style={{ top: -14 }}
                        />
                      }
                      titleColor={Colors.white}
                      timeSubTitleColor={Colors.streakTextColor}
                      subTitleColor={Colors.mocksSubTitleColor}
                      onPress={() => navigation.navigate("CurrentChapters")}
                    />
                  </View>
                ))}
              </View>
            )}

            <View>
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
            </View>
          </View>
        </ScrollView>
      </View>
      {/* <MakePaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
      /> */}
      <MakepaymentBottomSheet
        setmakePaymentBottomSheetVisible={setmakePaymentBottomSheetVisible}
        makePaymentBottomSheetVisible={makePaymentBottomSheetVisible}
      />
    </View>
  );
};

export default ChapterWisePreparation;

const styles = StyleSheet.create({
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
