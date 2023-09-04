import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Badge } from "react-native-paper";
import { ScrollView } from "react-native-gesture-handler";
import { CurrentChapterWiseStepper, PrimaryGradient } from "../../components";
import { chapterProgress, topicsList } from "../../services/practiceService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";

const CurrentChapters = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [coinCount, setCoinCount] = useState(200);
  const [topicData, setTopicData] = useState([]);
  const [duration, setDuration] = useState(0);

  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const route = useRoute();
  const { chapterName } = route.params;

  const data = [
    {
      id: 1,
      chapterName: "Introduction to Electric Field",
      completedStatus: 1,
    },
    {
      id: 2,
      chapterName: "Drift of electrons & origin of resistance",
      observation: "strong",
      completedStatus: 1,
    },
    {
      id: 3,
      chapterName: "Electric current and voltage",
      observation: "strong",
      completedStatus: 1,
    },
    {
      id: 4,
      chapterName: "Resistivity, and Ohms law",
      completedStatus: 1,
      observation: "weak",
    },
    {
      id: 5,
      chapterName: "Electric power and DC circuits",
      completedStatus: 1,
      observation: "weak",
    },
    {
      id: 6,
      chapterName: "Combination of cells",
      completedStatus: 0,
      observation: "weak",
    },
    {
      id: 7,
      chapterName: "Resistivity, and Ohms law",
      completedStatus: 0,
      observation: "strong",
    },
    {
      id: 8,
      chapterName: "Combination of cells",
      completedStatus: 0,
      observation: "strong",
    },
  ];

  useEffect(() => {
    getTopicsList();
  }, []);

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const getTopicsList = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    const { subjectId, unitId, chapterId } = route.params;
    try {
      const topicsData = await topicsList(
        accessToken,
        subjectId,
        unitId,
        chapterId
      );
      const progressData = await chapterProgress(
        accessToken,
        selectedGoals[0].categoryId,
        selectedGoals[0].exams[0].examId,
        subjectId,
        unitId,
        chapterId
      );
      console.log("chapter progress", progressData.data);
      loadTopicsList(topicsData.data);
    } catch (error) {
      console.log("topic list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
      }
    }
  };

  const loadTopicsList = (chap) => {
    let time = 0;
    const temp = chap.topics.map((topic) => {
      let val = {
        name: topic.displayNames[0].name,
        id: topic.topicId,
        completedStatus: false,
      };
      time += topic.topicDuration;
      const subTemp = topic.subTopics.map((subTopic) => {
        return {
          name: subTopic.displayNames[0].name,
          id: subTopic.subTopicId,
          completedStatus: false,
        };
      });
      return { id: val.id, data: [val, ...subTemp] };
    });
    setDuration(time);
    setTopicData(temp);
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
                {chapterName}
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
        {/* <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View
            style={[
              Layout.row,
              { marginTop: "2%", marginBottom: "0%", paddingBottom: "1%" },
            ]}
          >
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
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView> */}
      </View>

      <ScrollView
        contentContainerStyle={[
          Layout.paddingForFullScreen,
          { paddingTop: "0%" },
        ]}
      >
        {topicData.map((topic) => (
          <View key={topic.id} style={{ marginBottom: 10 }}>
            <CurrentChapterWiseStepper data={topic.data} />
          </View>
        ))}
      </ScrollView>
      <View
        style={[
          styles.buttomView,
          { backgroundColor: Colors.bottomTabBackgroundColor },
        ]}
      >
        <Text
          style={[
            Fonts.fontSizeSmall,
            Fonts.fontWeightSmall,
            { color: Colors.white, opacity: Opacity.opacity },
          ]}
        >
          Estimated test time: {duration} mins
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("ChapterWiseJourneyInstructions")}
        >
          <PrimaryGradient
            styleProp={[
              styles.enrollBtn,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
            ]}
          >
            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>
              START PRACTICE
            </Text>
          </PrimaryGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CurrentChapters;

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
  buttomView: {
    height: 110,
    borderTopWidth: 1,
    padding: "4%",
  },
  enrollBtn: {
    height: 48,
    borderRadius: 7,
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
});
