import React, { useState } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  TextInput,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import PrimaryGradient from "../LinearGradient/PrimaryGradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ratingApp } from "../../services/ratingService";
import { useNavigation } from "@react-navigation/native";

const starRatings = [
  { id: 1, selected: false },
  { id: 2, selected: false },
  { id: 3, selected: false },
  { id: 4, selected: false },
  { id: 5, selected: false },
];

const issuesData = [
  { name: "Question quality", isChecked: false },
  { name: "Unclear solutions", isChecked: false },
  { name: "Poor question visibility", isChecked: false },
  { name: "Non-functioned buttons", isChecked: false },
  { name: "High looking time", isChecked: false },
  { name: "No change In question difficulty level", isChecked: false },
];

const ExperienceBottomSheet = (props) => {
  const navigation = useNavigation();
  const {
    setRateUsBottomsheet,
    rateUsBottomSheet,
    assessmentId,
    type,
    totalTime,
    timeSpentForEachQuestion,
    scholarShipName,
    subjectId,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittedRating, setSubmittedRating] = useState(0);
  const [issuess, setIssuess] = useState(issuesData);
  const [comment, setComment] = useState("");
  const [selectedIssues, setSelectedIssues] = useState([]);

  const handleStarPress = (ratingId) => {
    setSelectedRating(ratingId);
  };

  const handleSlideDown = () => {
    setRateUsBottomsheet(false);
    setSelectedRating(0);
  };

  const toggleSelection = (name) => {
    if (selectedIssues.includes(name)) {
      // If the item is already selected, remove it
      setSelectedIssues((prevSelected) =>
        prevSelected.filter((item) => item !== name)
      );
    } else {
      // If the item is not selected, add it
      setSelectedIssues((prevSelected) => [...prevSelected, name]);
    }
  };

  const submitRating = async (rating) => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await ratingApp(accessToken, rating)
      .then((res) => {
        setSubmittedRating(res.data);
        console.log("res.data", res.data);
        if (type === "ASSESSMENT") {
          navigation.navigate("FinishTestSuccess", {
            totalTime,
            timeSpentForEachQuestion,
            scholarShipName,
          });
        } else {
          navigation.navigate("ChapterWiseFinish", { subjectId });
        }
        setRateUsBottomsheet(false);
      })
      .catch((error) => {
        console.log("errorFromRating", error);
      });
    console.log(rating);
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={rateUsBottomSheet}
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
            {/* <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity> */}
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                // onPress={handleSlideDown}
              >
                <Text>-</Text>
              </TouchableOpacity>
            </View>

            <View>
              <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.white },
                  ]}
                >
                  How is your experience so far?
                </Text>
              </View>

              <View style={styles.row}>
                {starRatings.map((rating) => (
                  <TouchableOpacity
                    key={rating.id}
                    onPress={() => handleStarPress(rating.id)}
                  >
                    <Image
                      style={{
                        width: 48,
                        height: 48,
                        tintColor:
                          rating.id <= selectedRating ? "#FFAB48" : "#585868",
                      }}
                      source={Images.profile.rateUsStar}
                      resizeMode={"contain"}
                    />
                  </TouchableOpacity>
                ))}
              </View>

              {selectedRating > 0 && (
                <View style={{ marginTop: "8%" }}>
                  <View
                    style={{
                      flexDirection: "column",
                    }}
                  >
                    {Array.from(
                      { length: Math.ceil(issuess.length / 2) },
                      (_, rowIndex) => (
                        <View
                          key={rowIndex}
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            marginBottom: 10, // Adjust the margin as needed
                          }}
                        >
                          {issuess
                            .slice(rowIndex * 2, (rowIndex + 1) * 2)
                            .map((ele, i) => (
                              <TouchableOpacity
                                key={i}
                                style={{
                                  backgroundColor: Colors.CardBackgroundColor,
                                  width: "48%", // 48% to leave some space between buttons
                                  height: 36,
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  borderRadius: 4,
                                  borderWidth: selectedIssues.includes(ele.name)
                                    ? 2
                                    : 0,
                                  borderColor: Colors.buttonBackgroundColor,
                                }}
                                onPress={() => toggleSelection(ele.name)}
                              >
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightSmall,
                                    Layout.textAlignCenter,
                                    {
                                      color: Colors.streakTextColor,
                                    },
                                  ]}
                                >
                                  {ele.name}
                                </Text>
                              </TouchableOpacity>
                            ))}
                        </View>
                      )
                    )}
                  </View>

                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.alignItemsCenter,
                      styles.inputField,
                      { paddingHorizontal: 10, marginTop: "5%" },
                    ]}
                  >
                    <TextInput
                      style={[
                        Layout.fullWidth,
                        Layout.justifyContentCenter,
                        Fonts.textCenter,
                        Fonts.fontSizeExtraSmall,
                        {
                          color: Colors.inputFieldTextColor,
                          textAlign: "left",
                          paddingLeft: "0%",
                          top: ".6%",
                        },
                      ]}
                      placeholder="Add Comment"
                      placeholderTextColor="#94939B"
                      multiline={true}
                      value={comment}
                      onChangeText={(text) => setComment(text)}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.buttonContainer}
                    onPress={() =>
                      submitRating({
                        rating: selectedRating,
                        comment: comment,
                        feedbacks: selectedIssues,
                        functionPoint: type,
                        functionPointId: assessmentId,
                      })
                    }
                  >
                    <PrimaryGradient styleProp={[styles.button]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.homeScreenSmallBtnText },
                        ]}
                      >
                        SUBMIT
                      </Text>
                    </PrimaryGradient>
                  </TouchableOpacity>
                </View>
              )}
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "5%",
  },
  text: {
    textAlign: "center",
    color: "white",
  },
  buttonContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    padding: 10,
    paddingTop: 11,
    width: "85%",
    borderRadius: 9,
    alignItems: "center",
    marginTop: "5%",
  },
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
});

export default ExperienceBottomSheet;
