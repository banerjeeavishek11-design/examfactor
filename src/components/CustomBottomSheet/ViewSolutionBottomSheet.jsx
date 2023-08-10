import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import OptionCard from "../OptionCard/OptionCard";
import { useState } from "react";

const insightData = [
  { id: 1, title: "Difficulty Level", value: "Easy" },
  { id: 2, title: "Total user attempts", value: "45" },
  { id: 3, title: "Got it right", value: "67%" },
  { id: 4, title: "Time spent", value: "1 min 10 secs" },
];

const ViewSolutionBottomSheet = ({
  visible,
  setVisible,
  type,
  reason,
  insights,
  solutionData,
  correctOption,
  incorrectOption,
  nextQuestion,
}) => {
  const { Layout, Images, Fonts } = useTheme();
  const [solutions, setSolutions] = useState(() =>
    solutionData.map((val, index) => {
      if (index == 0) val.isActive = true;
      else val.isActive = false;
      return val;
    })
  );
  const [solutionVal, setSolutionVal] = useState(solutionData[0].content);

  const handleSolutionBtn = (title) => {
    let activeSolution = "";
    const temp = solutions.map((val) => {
      if (val.title === title) {
        activeSolution = val.content;
        val.isActive = true;
      } else val.isActive = false;
      return val;
    });
    setSolutions(temp);
    setSolutionVal(activeSolution);
  };

  const handleSlideDown = () => {
    setVisible(false);
  };

  return (
    <View>
      <Modal visible={visible} animationType="slide" transparent={true}>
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
              style={{ position: "absolute", top: "-35", left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: "10%" }}
            >
              <View style={{ marginTop: "5%" }}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    {
                      color:
                        type === "correct"
                          ? Colors.correctAnswerColor
                          : Colors.othersProgressbarColor,
                    },
                  ]}
                >
                  Your answer is {type === "correct" ? "correct" : "incorrect"}!
                </Text>
              </View>
              <View>
                {type === "incorrect" && (
                  <View>
                    <TouchableOpacity style={{ marginTop: "3%" }}>
                      <OptionCard
                        optionNum={incorrectOption.optionNum}
                        optionValue={incorrectOption.optionValue}
                        type={"incorrect"}
                      />
                    </TouchableOpacity>
                    {reason && (
                      <View
                        style={[
                          styles.cardContainer,
                          { padding: 15, marginBottom: 15, marginTop: 5 },
                        ]}
                      >
                        <Text
                          style={{
                            color: Colors.othersProgressbarColor,
                            paddingBottom: 8,
                          }}
                        >
                          Incorrect Answer
                        </Text>
                        <Text
                          style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                        >
                          {reason}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
                <TouchableOpacity
                  style={{ marginTop: type === "correct" ? "3%" : 0 }}
                >
                  <OptionCard
                    optionNum={correctOption.optionNum}
                    optionValue={correctOption.optionValue}
                    type={"correct"}
                  />
                </TouchableOpacity>
              </View>
              <View style={{ marginTop: 31 }}>
                <View style={{ marginBottom: 10 }}>
                  <Text
                    style={[
                      Fonts.fontSizeTiny,
                      Fonts.fontWeightLarge,
                      { color: Colors.white },
                    ]}
                  >
                    INSIGHTS
                  </Text>
                </View>
                <View style={[styles.cardContainer, styles.insightContainer]}>
                  {insights.map((val, index) => (
                    <View
                      key={val.id}
                      style={[
                        styles.insightContent,
                        index !== insightData.length - 1 && styles.borderBottom,
                      ]}
                    >
                      <Text
                        style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                      >
                        {val.title}
                      </Text>
                      <Text
                        style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                      >
                        {val.value}
                      </Text>
                    </View>
                  ))}
                </View>
                <View style={{ marginTop: 31 }}>
                  <View style={{ marginBottom: 10 }}>
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        { color: Colors.white },
                      ]}
                    >
                      SOLUTION
                    </Text>
                  </View>
                  <View
                    style={[styles.cardContainer, styles.solutionContainer]}
                  >
                    {solutions.length > 1 && (
                      <ScrollView
                        horizontal={true}
                        style={{
                          flexDirection: "row",
                          marginBottom: 15,
                        }}
                      >
                        {solutions.map((val) => (
                          <TouchableOpacity
                            onPress={() => handleSolutionBtn(val.title)}
                            key={val.title}
                            style={[
                              styles.TabButton,
                              Layout.alignItemsCenter,
                              Layout.justifyContentCenter,
                              {
                                padding: 10,
                                borderWidth: 1,
                                borderColor: val.isActive
                                  ? Colors.buttonTextColor
                                  : "1px solid rgba(255, 255, 255, 0.40);",
                                backgroundColor:
                                  Colors.categoryScreenbuttonBackgroundColor,
                              },
                            ]}
                          >
                            <Text
                              style={{
                                color: val.isActive
                                  ? Colors.buttonTextColor
                                  : Colors.textGray,
                              }}
                            >
                              {val.title}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    )}
                    <Text
                      style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                    >
                      {solutionVal}
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>
            <View
              style={{
                paddingTop: 20,
              }}
            >
              <TouchableOpacity
                style={styles.nextQuesBtn}
                onPress={nextQuestion}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    { color: Colors.buttonTextColor, fontWeight: "600" },
                  ]}
                >
                  Next Question
                </Text>
                <Image
                  style={[
                    styles.imageStyleArrow,
                    { tintColor: Colors.buttonTextColor, marginLeft: 10 },
                  ]}
                  source={Images.categoryScreenArrow.arrow}
                  resizeMode={"contain"}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ViewSolutionBottomSheet;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  bottomSheetContent: {
    height: "90%",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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
  imageStyle: {
    width: 25,
    height: 25,
    top: -1,
  },
  imageStyleArrow: {
    width: 16,
    height: 20,
  },
  cardContainer: {
    borderRadius: 14,
    backgroundColor: Colors.CardBackgroundColor,
  },
  insightContainer: {
    paddingHorizontal: 15,
  },
  insightContent: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  borderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.white,
  },
  solutionContainer: {
    padding: 15,
  },
  nextQuesBtn: {
    backgroundColor: Colors.CardBackgroundColor,
    width: "100%",
    paddingVertical: 14,
    borderRadius: 9,
    flexDirection: "row",
    justifyContent: "center",
  },
  TabButton: {
    width: 73,
    height: 42,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 15,
    borderWidth: 1,
  },
});
