import { StyleSheet, Text, View, Image } from "react-native";
import React, { useState } from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useTheme } from "../../hooks";
import { TouchableOpacity } from "react-native-gesture-handler";
import DiagonisticTopicAndSubtopicBottomSheet from "../CustomBottomSheet/DiagonisticTopicAndSubtopicBottomSheet";
import { Colors, Opacity } from "../../theme/Variables";

const data = [
  { id: 1, chapterName: "Electric Flux", chapterTopic: "", completedStatus: 2 },
  {
    id: 2,
    chapterName: "Electric charges and their conservation",
    chapterTopic: "",
    completedStatus: 2,
  },
  {
    id: 3,
    chapterName: "Electric field ",
    chapterTopic: "Heating effect of electric current and its applications",
    completedStatus: 1,
  },
  {
    id: 4,
    chapterName: "Electric potential",
    chapterTopic: "",
    completedStatus: 0,
  },
  {
    id: 5,
    chapterName: "Conductor & insulators",
    chapterTopic: "",
    completedStatus: 0,
  },
  { id: 6, chapterName: "Electric Flux", chapterTopic: "", completedStatus: 0 },
];

const ChapterStepper = () => {
  const { Layout, Images, Fonts } = useTheme();
  const [
    diagonisticTopicAndSubTopicBottomSheetVisible,
    setDiagonisticTopicAndSubTopicBottomSheetVisible,
  ] = useState(false);
  const [chapterName, setChapterName] = useState("");

  const buttonClick = (name) => {
    console.log(name);
    setDiagonisticTopicAndSubTopicBottomSheetVisible(true);
    setChapterName(name);
  };

  return (
    <View style={[{ display: "flex", marginTop: "8%" }, Layout.col]}>
      {data.map((ele, index) => (
        <View
          key={index}
          style={[
            { display: "flex" },
            Layout.row,
            Layout.justifyContentBetween,
          ]}
        >
          <View style={[{ display: "flex", width: "70%" }, Layout.row]}>
            <View style={{ alignItems: "center" }}>
              <View
                style={[
                  styles.stepperBox,
                  {
                    borderColor:
                      ele.completedStatus === 0 ? "#4E4E58" : "#3DD598",
                    backgroundColor: ele.completedStatus === 2 ? "#3DD598" : "",
                  },
                ]}
              >
                {ele.completedStatus == 2 ? (
                  <AntDesign name="check" color={"black"} size={18} />
                ) : ele.completedStatus === 1 ? (
                  <Image
                    source={Images.practiceJourney.stepperAnimatedIcon}
                    style={[styles.buttonImage, { width: 70, height: 70 }]}
                  />
                ) : null}
              </View>
              <View>
                {index != data.length - 1 ? (
                  <View
                    style={[
                      styles.stepperBoxVerticalLine,
                      {
                        backgroundColor:
                          ele.completedStatus === 2 ? "#3DD598" : "#4E4E58",
                      },
                    ]}
                  ></View>
                ) : null}
              </View>
            </View>
            <View style={{ marginLeft: "10%" }}>
              <Text
                style={[
                  styles.stepperText,
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color:
                      ele.completedStatus === 2
                        ? "#3DD598"
                        : "#FFFFFF"
                       
                  },
                ]}
              >
                {ele.chapterName}
              </Text>
              {ele.chapterTopic ? (
                <Text
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                    },
                  ]}
                >
                  {ele.chapterTopic}
                </Text>
              ) : null}
            </View>
          </View>
          <View>
            <TouchableOpacity onPress={() => buttonClick(ele.chapterName)}>
              <AntDesign
                name="right"
                color={
                  ele.completedStatus === 2
                    ? "#3DD598"
                    : ele.completedStatus === 1
                    ? "#27D4FA"
                    : "#FFFFFF"
                }
                size={18}
              />
            </TouchableOpacity>
          </View>
        </View>
      ))}
      <DiagonisticTopicAndSubtopicBottomSheet
        setDiagonisticTopicAndSubTopicBottomSheetVisible={
          setDiagonisticTopicAndSubTopicBottomSheetVisible
        }
        diagonisticTopicAndSubTopicBottomSheetVisible={
          diagonisticTopicAndSubTopicBottomSheetVisible
        }
        chapterName={chapterName}
      />
    </View>
  );
};

export default ChapterStepper;

const styles = StyleSheet.create({
  stepperBox: {
    width: 25,
    height: 25,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  stepperBoxVerticalLine: {
    width: 1,
    height: 70,
    backgroundColor: "#3DD598",
  },
  stepperText: {
    textAlign: "justify",
  },
});

{
  /* <View style={[styles.stepperBoxVerticalLine, { backgroundColor: ele.completedStatus === 1 && arr.filter((ele) => (ele.completedStatus === 1)).length - 1 ? "#3DD598" : "#4E4E58" }]}>
</View> */
}
