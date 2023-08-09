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

const insightData = [
  { id: 1, title: "Difficulty Level", value: "Easy" },
  { id: 2, title: "Total user attempts", value: "45" },
  { id: 3, title: "Got it right", value: "67%" },
  { id: 4, title: "Time spent", value: "1 min 10 secs" },
];

const ViewSolutionBottomSheet = ({ visible, setVisible }) => {
  const { Layout, Images, Fonts } = useTheme();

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
                    { color: Colors.othersProgressbarColor },
                  ]}
                >
                  Your answer is incorrect!
                </Text>
              </View>
              <View>
                <TouchableOpacity style={{ marginTop: "3%" }}>
                  <View
                    style={[
                      styles.SectionStyle,
                      {
                        borderColor: Colors.othersProgressbarColor,
                      },
                    ]}
                  >
                    <View style={[Layout.row]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.white, flex: 1, marginLeft: "8%" },
                        ]}
                      >
                        D
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, flex: 10 },
                        ]}
                      >
                        None of the above
                      </Text>
                    </View>
                    <Image
                      style={[
                        styles.imageStyle,
                        {
                          tintColor: Colors.othersProgressbarColor,
                        },
                      ]}
                      source={Images.report.cross}
                      resizeMode={"contain"}
                    />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity>
                  <View
                    style={[
                      styles.SectionStyle,
                      {
                        borderColor: Colors.correctAnswerColor,
                      },
                    ]}
                  >
                    <View style={[Layout.row]}>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                          { color: Colors.white, flex: 1, marginLeft: "8%" },
                        ]}
                      >
                        A
                      </Text>
                      <Text
                        style={[
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightSmall,
                          { color: Colors.white, flex: 10 },
                        ]}
                      >
                        Electric Dipole
                      </Text>
                    </View>
                    <Image
                      style={[
                        styles.imageStyle,
                        {
                          tintColor: Colors.correctAnswerColor,
                        },
                      ]}
                      source={Images.report.tick}
                      resizeMode={"contain"}
                    />
                  </View>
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
                    {"Insights".toLocaleUpperCase()}
                  </Text>
                </View>
                <View style={[styles.cardContainer, styles.insightContainer]}>
                  {insightData.map((val, index) => (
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
                        { color: Colors.white, textTransform: "uppercase" },
                      ]}
                    >
                      {"Solution".toLocaleUpperCase()}
                    </Text>
                  </View>
                  <View
                    style={[styles.cardContainer, styles.solutionContainer]}
                  >
                    <Text
                      style={[Fonts.fontSizeSmall, { color: Colors.white }]}
                    >
                      Coulomb, unit of electric charge in the
                      metre-kilogram-second-ampere system, the basis of the SI
                      system of physical units. It is abbreviated as C. The
                      coulomb is defined as the quantity of electricity
                      transported in one second by a current of one ampere.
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
              <TouchableOpacity style={styles.nextQuesBtn}>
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
  SectionStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    width: "100%",
    height: 50,
    borderRadius: 10,
    margin: 6,
    marginLeft: 0,
    paddingRight: "6%",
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
});
