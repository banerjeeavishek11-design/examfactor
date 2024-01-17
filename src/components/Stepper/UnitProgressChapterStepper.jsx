import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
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

const ChapterStepper = ({ list, handlePress }) => {
  console.log("list", list);
  const { Layout, Images, Fonts } = useTheme();
  const [
    diagonisticTopicAndSubTopicBottomSheetVisible,
    setDiagonisticTopicAndSubTopicBottomSheetVisible,
  ] = useState(false);
  const [selectedId, setSelectedId] = useState();

  useEffect(() => {
    if (list) {
      setSelectedId(list[0]?.id);
    }
  }, [list]);

  const buttonClick = (name) => {
    console.log(name);
    setDiagonisticTopicAndSubTopicBottomSheetVisible(true);
  };

  const handleChapterPress = (id) => {
    setSelectedId(id);
    handlePress(id);
  };

  return (
    <View style={[{ display: "flex", marginTop: "8%" }, Layout.col]}>
      {list?.map((ele, index) => (
        <View
          key={ele.id}
          style={[
            {
              display: "flex",
              // backgroundColor: selectedId === ele.id ? "#445356" : null,
            
            },
            Layout.row,
            Layout.justifyContentBetween,
          ]}
        >
          <View
            style={[
              {
                display: "flex",
                width: "70%",
                paddingLeft: "4%",
                paddingRight: "4%",
              },
              Layout.row,
            ]}
          >
            <View style={{ alignItems: "center" }}>
              <View
                style={[
                  styles.stepperBox,
                  {
                    // borderColor:
                    //   ele.completedStatus === 0 ? "#4E4E58" : "#3DD598",
                    borderColor: "#3DD598",
                    borderWidth:2,  
                    backgroundColor: ele.completedStatus === 1 ? "#3DD598" : "",
                  },
                ]}
              >
                {ele.completedStatus == 1 ? (
                  <AntDesign name="check" color={"black"} size={18} />
                ) : selectedId === ele.id ? (
                  <Image
                    source={Images.practiceJourney.stepperAnimatedIcon}
                    style={[styles.buttonImage, { width: 70, height: 70 }]}
                  />
                ) : null}
              </View>
              <View>
                {index != list?.length - 1 ? (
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
            <Pressable
              style={{ marginLeft: "10%" }}
              onPress={() => handleChapterPress(ele.id)}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightLarge,
                  {
                    color:
                      ele.completedStatus === 1
                        ? "#3DD598"
                        : selectedId === ele.id
                        ? Colors.buttonBorderColor
                        : "#FFFFFF",
                  },
                ]}
              >
                {ele?.name}
              </Text>
              {/* {ele?.description ? (
                <Text
                  numberOfLines={1}
                  style={[
                    Fonts.fontSizeSmall,
                    Fonts.fontWeightSmall,
                    {
                      color: Colors.white,
                    },
                  ]}
                >
                  {ele.description}
                </Text>
              ) : null} */}
            </Pressable>
          </View>
          <View style={{paddingRight:'4%'}}>
            <TouchableOpacity onPress={() => buttonClick(ele.name)}>
              <AntDesign
                name="right"
                color={
                  ele.completedStatus === 1
                    ? "#3DD598"
                    : selectedId === ele.id
                    ? Colors.buttonBorderColor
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
        list={list}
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
});

{
  /* <View style={[styles.stepperBoxVerticalLine, { backgroundColor: ele.completedStatus === 1 && arr.filter((ele) => (ele.completedStatus === 1)).length - 1 ? "#3DD598" : "#4E4E58" }]}>
</View> */
}
