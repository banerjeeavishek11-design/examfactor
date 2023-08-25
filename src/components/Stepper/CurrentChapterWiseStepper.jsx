import { StyleSheet, Text, View, Button } from "react-native";
import React from "react";
import SimpleLineIcons from "react-native-vector-icons/SimpleLineIcons";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useTheme } from "../../hooks";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Colors, Opacity } from "../../theme/Variables";

// const data = [
//     { id: 1, chapterName: 'Introduction to Electric Field', completedStatus: 1 },
//     { id: 2, chapterName: 'Drift of electrons & origin of resistance', observation: 'strong', completedStatus: 1 },
//     { id: 3, chapterName: 'Electric current and voltage', observation: 'strong', completedStatus: 1 },
//     { id: 4, chapterName: 'Resistivity, and Ohms law', completedStatus: 1 },
//     { id: 5, chapterName: 'Electric power and DC circuits', completedStatus: 1 },
//     { id: 6, chapterName: 'Combination of cells', completedStatus: 0 },
//     { id: 7, chapterName: 'Resistivity, and Ohms law', completedStatus: 0 },
//     { id: 8, chapterName: 'Combination of cells', completedStatus: 0 },
// ]

const ChapterWiseStepper = (props) => {
  const { Layout, Images, Fonts } = useTheme();
  const { data } = props;

  return (
    <View>
      <View
        style={[
          Layout.fullWidth,
          Layout.paddingForCard,
          Layout.autoHeight,
          { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14 },
        ]}
      >
        <View style={[{ display: "flex", marginTop: "5%" }, Layout.col]}>
          {data.map((ele, index, arr) => (
            <View
              key={index}
              style={[
                { display: "flex" },
                Layout.row,
                Layout.justifyContentBetween,
              ]}
            >
              <View style={[{ display: "flex", width: "95%" }, Layout.row]}>
                <View style={{ alignItems: "center" }}>
                  {index == 0 ? (
                    <View style={[styles.checkBox]}>
                      <AntDesign name="check" color={"black"} size={15} />
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.stepperBox,
                        {
                          borderColor:
                            ele.completedStatus === 0 ? "#4E4E58" : "#3DD598",
                          backgroundColor:
                            ele.completedStatus === 0 ? "#222230" : "#3DD598",
                        },
                      ]}
                    ></View>
                  )}
                  <View>
                    {index != data.length - 1 ? (
                      <View
                        style={[
                          styles.stepperBoxVerticalLine,
                          {
                            backgroundColor:
                              ele.completedStatus === 1 &&
                              arr.filter((ele) => ele.completedStatus === 1)
                                .length -
                                1 !=
                                index
                                ? "#3DD598"
                                : "#4E4E58",
                          },
                        ]}
                      ></View>
                    ) : null}
                  </View>
                </View>
                {index == 0 ? (
                  <View
                    style={[
                      Layout.row,
                      Layout.justifyContentBetween,
                      { width: "100%" },
                    ]}
                  >
                    <View style={{ marginLeft: "5%", top: -3 }}>
                      <Text style={[styles.stepperText, { color: "#FFFFFF" }]}>
                        {ele.chapterName}
                      </Text>
                    </View>
                    <TouchableOpacity style={{ top: -3 }}>
                      <SimpleLineIcons
                        name="reload"
                        color={Colors.white}
                        size={22}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={[Layout.row]}>
                    <View style={{ marginLeft: "5%" }}>
                      <Text
                        style={[
                          styles.stepperText,
                          Fonts.fontSizeSmall,
                          Fonts.fontWeightSmall,
                          {
                            color:
                              ele.completedStatus === 1 ? "#3DD598" : "#96A7AF",
                          },
                        ]}
                      >
                        {ele.chapterName}
                      </Text>
                    </View>
                    {ele.observation === "strong" ? (
                      <AntDesign
                        name="star"
                        color={"#FFAB48"}
                        size={16}
                        style={{ marginLeft: "2%" }}
                      />
                    ) : null}
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
      {/* 
            <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%' }]}>
                <View style={[{ display: 'flex', marginTop: '3%' }, Layout.col]} >
                    {data.map((ele, index, arr) =>
                        <View key={index} style={[{ display: 'flex', }, Layout.row, Layout.justifyContentBetween,]}>
                            <View style={[{ display: 'flex', width: '95%' }, Layout.row]}>
                                <View style={{ alignItems: 'center' }}>
                                    {index == 0 ? (
                                        <View style={[styles.checkBox,]}>
                                            <AntDesign name="check" color={'black'} size={15} />
                                        </View>
                                    ) : (
                                        <View style={[styles.stepperBox, { borderColor: ele.completedStatus === 0 ? '#4E4E58' : '#3DD598', backgroundColor: ele.completedStatus === 1 ? '#3DD598' : '', }]}>
                                        </View>
                                    )}
                                    <View>
                                        {(index != (data.length - 1)) ? (
                                            <View style={[styles.stepperBoxVerticalLine, { backgroundColor: ele.completedStatus === 1 && arr.filter((ele) => (ele.completedStatus === 1)).length - 1 != index ? "#3DD598" : "#4E4E58" }]}>
                                            </View>
                                        ) : null}
                                    </View>

                                </View>
                                {index == 0 ? (
                                    <View style={[Layout.row, Layout.justifyContentBetween, { width: '100%' }]}>
                                        <View style={{ marginLeft: '5%', top: '-3' }}>
                                            <Text style={[styles.stepperText, { color: '#FFFFFF' }]}>{ele.chapterName}</Text>
                                        </View>
                                        <TouchableOpacity>
                                            <SimpleLineIcons name="reload" color={Colors.white} size={18} />
                                        </TouchableOpacity>
                                    </View>

                                ) : (
                                    <View style={{ marginLeft: '5%', top: '-3' }}>
                                        <Text style={[styles.stepperText, { color: ele.completedStatus === 1 ? '#3DD598' : '#96A7AF' }]}>{ele.chapterName}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    )}
                </View>
            </View> */}
    </View>
  );
};

export default ChapterWiseStepper;

const styles = StyleSheet.create({
  stepperBox: {
    width: 16,
    height: 16,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  stepperBoxVerticalLine: {
    width: 1.5,
    height: 40,
    backgroundColor: "#3DD598",
  },

  checkBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#7AF4FC",
    backgroundColor: "#7AF4FC",
    justifyContent: "center",
    alignItems: "center",
  },
});
