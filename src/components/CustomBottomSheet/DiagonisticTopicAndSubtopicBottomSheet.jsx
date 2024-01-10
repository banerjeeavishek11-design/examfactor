import React, { useEffect, useState } from "react";
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  Clipboard,
} from "react-native";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getReferralDetails } from "../../services/studentService";
import {
  notifyMessage,
  notifyWarningMessage,
} from "../../utils/error-toast-API";
import { ScrollView } from "react-native-gesture-handler";

const data = [
  {
    id: 1,
    chapterName: "Electric Flux",
    chapterTopic: [
      {
        id: 1,
        subTopic: "Drift of electrons & origin of resistance",
        completedStatus: true,
      },
      {
        id: 1,
        subTopic: "Electric current and voltage",
        completedStatus: true,
      },
      { id: 1, subTopic: "Resistivity, and Ohm's law" },
      { id: 1, subTopic: "Electric power and DC circuits" },
      // { id: 1, subTopic: "Resistivity, and Ohm's law" },
      // { id: 1, subTopic: "Resistivity, and Ohm's law" },
      // { id: 1, subTopic: "Resistivity, and Ohm's law" },
      // { id: 1, subTopic: "Resistivity, and Ohm's law" },
    ],
    completedStatus: 2,
  },
  {
    id: 2,
    chapterName: "Electric charges and their conservation",
    chapterTopic: [
      { id: 1, subTopic: "Drift of electrons & origin of resistance" },
      { id: 1, subTopic: "Electric current and voltage" },
      { id: 1, subTopic: "Resistivity, and Ohm's law" },
      { id: 1, subTopic: "Electric power and DC circuits" },
    ],
    completedStatus: 1,
  },
  {
    id: 3,
    chapterName: "Electric field",
    chapterTopic: [
      { id: 1, subTopic: "Drift of electrons & origin of resistance" },
      { id: 1, subTopic: "Electric current and voltage" },
      { id: 1, subTopic: "Resistivity, and Ohm's law" },
      { id: 1, subTopic: "Electric power and DC circuits" },
    ],
    completedStatus: 0,
  },
  {
    id: 4,
    chapterName: "Electric potential",
    chapterTopic: [
      { id: 1, subTopic: "Drift of electrons & origin of resistance" },
      { id: 1, subTopic: "Electric current and voltage" },
      { id: 1, subTopic: "Resistivity, and Ohm's law" },
      { id: 1, subTopic: "Electric power and DC circuits" },
    ],
    completedStatus: 0,
  },
];

const DiagonisticTopicAndSubtopicBottomSheet = (props) => {
  const {
    setDiagonisticTopicAndSubTopicBottomSheetVisible,
    diagonisticTopicAndSubTopicBottomSheetVisible,
    chapterName,
  } = props;
  const { Layout, Images, Fonts } = useTheme();

  const handleSlideDown = () => {
    setDiagonisticTopicAndSubTopicBottomSheetVisible(false);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={diagonisticTopicAndSubTopicBottomSheetVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                {chapterName}
              </Text>
            </View>
            <View
              style={[
                Layout.fullWidth,
                Layout.paddingForCard,
                Layout.autoHeight,
                {
                  backgroundColor: Colors.CardBackgroundColor,
                  borderRadius: 14,
                  marginTop: "5%",
                  //   paddingLeft:6
                },
              ]}
            >
              <ScrollView
                contentContainerStyle={[{ flexGrow: 1, paddingBottom: "25%" }]}
                showsVerticalScrollIndicator={false}
              >
                {data.map((ele, index) => {
                  return (
                    <View
                      key={ele.id}
                      style={[
                        { display: "flex", marginLeft: "2%" },
                        Layout.row,
                        Layout.justifyContentBetween,
                      ]}
                    >
                      <View
                        style={[{ display: "flex", width: "90%" }, Layout.row]}
                      >
                        <View style={{ alignItems: "center" }}>
                          <View
                            style={[
                              styles.stepperBox,
                              {
                                borderColor:
                                  ele.completedStatus === 0
                                    ? "#4E4E58"
                                    : "#3DD598",
                                backgroundColor:
                                  ele.completedStatus === 2 ? "#3DD598" : "",
                              },
                            ]}
                          >
                            {ele.completedStatus == 2 ? (
                              <AntDesign
                                name="check"
                                color={"black"}
                                size={18}
                              />
                            ) : ele.completedStatus === 1 ? (
                              <Image
                                source={
                                  Images.practiceJourney.stepperAnimatedIcon
                                }
                                style={[{ width: 60, height: 60 }]}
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
                                      ele.completedStatus === 2
                                        ? "#3DD598"
                                        : "#4E4E58",
                                  },
                                ]}
                              ></View>
                            ) : null}
                          </View>
                        </View>

                        <View style={{ marginLeft: "3%" }}>
                          <Text
                            style={[
                              styles.stepperText,
                              {
                                // color:
                                //   ele.completedStatus === 2
                                //     ? "#3DD598"
                                //     : "#FFFFFF",
                                color:Colors.white
                              },
                            ]}
                          >
                            {ele.chapterName}
                          </Text>

                          {ele?.chapterTopic?.map((item, i) => (
                            <View
                              style={{ marginTop: "5%" }}
                              key={item.subTopic}
                            >
                              <Text
                                style={[
                                  styles.stepperText,
                                  {
                                    color:
                                      item.completedStatus === true
                                        ? "#3DD598"
                                        : Colors.white,

                                    opacity:
                                      item.completedStatus === true ? 1 : 0.5,
                                  },
                                ]}
                              >
                                {item.subTopic}
                              </Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  bottomSheetContent: {
    height: 650,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
  },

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
    minHeight: 220,
    backgroundColor: "#3DD598",
  },
  stepperText: {
    textAlign: "justify",
  },
});

export default DiagonisticTopicAndSubtopicBottomSheet;
