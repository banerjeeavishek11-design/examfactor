<<<<<<<<< Temporary merge branch 1
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import React, { useState } from "react";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import {
  Circularprogressbar,
  ChapterStepper,
  ProgressGamify,
} from "../../components";
import { Colors, Opacity } from "../../theme/Variables";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Badge, Provider } from "react-native-paper";
=========
import { StyleSheet, Text, View, StatusBar, Image, ScrollView } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState } from 'react'
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { Circularprogressbar, UnitProgressChapterStepper } from '../../components';
import { Colors, Opacity } from '../../theme/Variables'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Badge, Provider } from 'react-native-paper';
>>>>>>>>> Temporary merge branch 2

const NeoJourney = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [coinCount, setCoinCount] = useState(200);
  const progress = 10;
  const [buttons, setButtons] = useState([
    { id: 3, text: "Physics", active: true },
    { id: 4, text: "Mathematics", active: false },
    { id: 5, text: "Chemistry", active: false },
  ]);
  const [activeButton, setActiveButton] = useState("button1");

  const chapterList = [
    chaptersList1,
    chaptersList2,
    chaptersList3,
    chaptersList4,
  ];
  const [chapListIndex, setChapListIndex] = useState(0);
  const [currentChapList, setCurrentChapList] = useState(
    chapterList[chapListIndex]
  );

  const handleButtonPress = (id) => {
    setButtons((prevButtons) =>
      prevButtons.map((button) => ({
        ...button,
        active: button.id === id,
      }))
    );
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
      if (index + 1 >= chapterList.length) {
        setChapListIndex(0);
      } else {
        setChapListIndex((prev) => prev + 1);
      }
    } else {
      if (index - 1 < 0) {
        setChapListIndex(chapterList.length - 1);
      } else {
        setChapListIndex((prev) => prev - 1);
      }
    }
  };

  useEffect(() => {
    setCurrentChapList([...chapterList[chapListIndex]]);
  }, [chapListIndex]);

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
                    { color: Colors.streakTextColor, marginLeft: "7%" },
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
                      height: "17",
                      width: "27",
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
<<<<<<<<< Temporary merge branch 1
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={[Layout.row, { marginTop: "2%", marginBottom: "2%" }]}>
              {buttons.map((button) => (
                <TouchableOpacity
                  key={button.id}
                  style={[styles.button, button.active && styles.activeButton]}
                  onPress={() => handleButtonPress(button.id)}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      button.active && styles.activeButtonText,
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                    ]}
                  >
                    {button.text}
                  </Text>
=========
            <ScrollView>
                <View style={[Layout.paddingForFullScreen]}>
                    <View style={[Layout.fullWidth, styles.subjectCard, { height: 175, backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, paddingBottom: '20%' }]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '4%' }]}>
                            <View style={{ width: '65%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontSizeLarge, { color: Colors.white }]}>Ch 1: Electric Flux</Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontSizeSmall, { color: Colors.white, marginTop: '3%', opacity: Opacity.opacity }]}>Heating effect of electric current and its applications</Text>
                            </View>
                            <View>
                                <Circularprogressbar progress={progress} />
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { padding: '4%' }]}>
                            <View>
                                <TouchableOpacity onPress={()=>navigation.navigate('NEOJourneyInstructions')}>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor }]}>START YOUR JOURNEY</Text>
                                </TouchableOpacity>
                            </View>
                            <View>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightTiny, { color: Colors.white, textAlign: 'right', opacity: Opacity.opacity }]}>3/3</Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'right', opacity: Opacity.opacity }]}>attempts remaining</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.unitProgressCard}>
                        <View style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween,]}>
                            <View>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Unit Progress</Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Estimated time: </Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>10-30 mins per chapter </Text>
                            </View>
                            <View style={[Layout.row]}>
                                <TouchableOpacity
                                    onPress={() => handleButtonClick('button1')}
                                    style={[
                                        styles.button1,
                                        activeButton === 'button1' && styles.activeButton1,
                                    ]}
                                >
                                    <Image
                                        source={Images.practiceJourney.roadStepper}
                                        style={[
                                            styles.buttonImage,
                                            { width: 25, height: 25, },
                                            activeButton === 'button1' && { tintColor: '#27D4FA' },
                                        ]}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleButtonClick('button2')}
                                    style={[
                                        styles.button1,
                                        activeButton === 'button2' && styles.activeButton1,
                                    ]}
                                >
                                    <Image
                                        source={Images.practiceJourney.menuStepper}
                                        style={[
                                            styles.buttonImage,
                                            { width: 25, height: 25, },
                                            activeButton === 'button2' && { tintColor: '#27D4FA' },
                                        ]}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View>
                            {activeButton === 'button1' && <Text style={{ color: 'white' }}>Map</Text>}
                            {activeButton === 'button2' &&
                                <View>
                                    <UnitProgressChapterStepper />
                                </View>
                            }
                        </View>
                    </View>
                    <View style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, height: "auto", borderRadius: 14, marginTop: '4%', paddingLeft: 0, paddingRight: 0 }]}>
                        <View style={{ paddingLeft: '4%', paddingRight: '4%', }}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Complete the Unit and unlock our custom Unit test feature:</Text>
                        </View>
                        <View style={[styles.divider, { marginTop: '3%', marginBottom: '3%' }]} />
                        <TouchableOpacity style={[Layout.row, Layout.justifyContentBetween, { paddingLeft: '4%', paddingRight: '4%', }]}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>Spot weak areas</Text>
                            <AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginLeft: '6%' }} />
                        </TouchableOpacity>
                        <View style={[styles.divider, { marginTop: '3%', marginBottom: '3%' }]} />
                        <TouchableOpacity style={[Layout.row, Layout.justifyContentBetween, { paddingLeft: '4%', paddingRight: '4%', }]}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>Enhance strong areas</Text>
                            <AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginLeft: '6%' }} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, height: 100, borderRadius: 14, marginTop: '4%' }]}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>You will earn</Text>
                        <View style={[Layout.row, Layout.alignItemsCenter,{marginTop:'2%'}]}>
                            <Image
                                style={{ width: 16, height: 16, }}
                                source={Images.header.coin}
                                resizeMode={'contain'}
                            />
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white,marginLeft:'2%' }]}>20 coins on chapter completion</Text>
                        </View>
                        <View style={[Layout.row, Layout.alignItemsCenter,{marginTop:'2%'}]}>
                            <Image
                                style={{ width: 16, height: 16, }}
                                source={Images.header.coin}
                                resizeMode={'contain'}
                            />
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white,marginLeft:'2%' }]}>50 coins on unit completion</Text>
                        </View>
                    </View>


                </View>
            </ScrollView>
            <View style={[styles.buttomView, Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
                <View style={[Layout.col, Layout.alignItemsCenter, Layout.justifyContentCenter,]}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, }]}>Get unlimited access</Text>
                    <View style={[Layout.rowCenter]}>
                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white, }]}>₹ 2,199</Text>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>  for 3 months</Text>
                    </View>
                </View>
                <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} >
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>BUY NOW</Text>
>>>>>>>>> Temporary merge branch 2
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          <View
            style={[
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentBetween,
            ]}
          >
            <TouchableOpacity style={{ flex: 1 }}>
              <AntDesign name="arrowleft" color={"#27D4FA"} size={20} />
            </TouchableOpacity>
            <Text
              style={[
                Fonts.fontSizeExtraSmall,
                Fonts.fontWeightLarge,
                { color: Colors.white },
              ]}
            >
              Unit 1: Electrostatics
            </Text>
            <TouchableOpacity style={{}}>
              <AntDesign name="arrowright" color={"#27D4FA"} size={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <ScrollView>
        <View style={[Layout.paddingForFullScreen]}>
          <View
            style={[
              Layout.fullWidth,
              styles.subjectCard,
              {
                height: 175,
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
              <View style={{ width: "65%" }}>
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontSizeLarge,
                    { color: Colors.white },
                  ]}
                >
                  Ch 1: Electric Flux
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
                <TouchableOpacity
                  onPress={() => navigation.navigate("NEOJourneyInstructions")}
                >
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.buttonTextColor },
                    ]}
                  >
                    START YOUR JOURNEY
                  </Text>
                </TouchableOpacity>
              </View>
              <View>
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightTiny,
                    {
                      color: Colors.white,
                      textAlign: "right",
                      opacity: Opacity.opacity,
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
                <TouchableOpacity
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
                </TouchableOpacity>
                <TouchableOpacity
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
                </TouchableOpacity>
              </View>
            </View>
            <View>
              {activeButton === "button1" && (
                <Text style={{ color: "white" }}>
                  <ProgressGamify chaptersList={chaptersList} />
                </Text>
              )}
              {activeButton === "button2" && (
                <View>
                  <ChapterStepper />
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
              style={[styles.divider, { marginTop: "3%", marginBottom: "3%" }]}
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
                  { color: Colors.buttonTextColor },
                ]}
              >
                Spot weak areas
              </Text>
              <AntDesign
                name="arrowright"
                color={"#27D4FA"}
                size={20}
                style={{ marginLeft: "6%" }}
              />
            </TouchableOpacity>
            <View
              style={[styles.divider, { marginTop: "3%", marginBottom: "3%" }]}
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
                  { color: Colors.buttonTextColor },
                ]}
              >
                Enhance strong areas
              </Text>
              <AntDesign
                name="arrowright"
                color={"#27D4FA"}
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
              style={[Layout.row, Layout.alignItemsCenter, { marginTop: "2%" }]}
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
                  { color: Colors.white, marginLeft: "2%" },
                ]}
              >
                20 coins on chapter completion
              </Text>
            </View>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { marginTop: "2%" }]}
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
                  { color: Colors.white, marginLeft: "2%" },
                ]}
              >
                50 coins on unit completion
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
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
          style={[
            styles.enrollBtn,
            Layout.alignItemsCenter,
            Layout.justifyContentCenter,
            { backgroundColor: Colors.buttonBackgroundColor },
          ]}
        >
          <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>
            BUY NOW
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NeoJourney;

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
  },
  unitProgressCard: {
    width: "100%",
    height: "auto",
    backgroundColor: Colors.CardBackgroundColor,
    borderRadius: 14,
    marginTop: "3%",
    padding: "4%",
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
