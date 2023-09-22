import {
  View,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
  FlatList,
} from "react-native";
import React from "react";
import SubjectPreparednessCard from "../Card/SubjectPreparednessCard";
import Carousel, { Pagination } from "react-native-snap-carousel";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { subjectPreparednessList } from "../../services/subjectPreparednessService";
import { useSelector } from "react-redux";
import { useTheme } from "../../hooks";
import { useIsFocused } from "@react-navigation/native";

const DATA = [
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_CHEMISTRY",
    subject: "CHEMISTRY",
  },
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_PHYSICS",
    subject: "PHYSICS",
  },
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_ENGLISH",
    subject: "ENGLISH",
  },
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_MATH",
    subject: "MATHEMATICS",
  },
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_BIOLOGY",
    subject: "BIOLOGY",
  },
  {
    completionPercentage: 0,
    achievableScore: 0,
    subjectCode: "CUET_GT",
    subject: "GENERAL TEST",
  },
];

// const SLIDER_WIDTH = Dimensions.get("window").width;
// const ITEM_WIDTH = Math.round(SLIDER_WIDTH);
const { width } = Dimensions.get("window");
const ITEM_LENGTH = width * 0.92;

const SubjectPreparednessCarousel = ({ refresh }) => {
  // const isFocused = useIsFocused();
  const [subjectData, setSubjectData] = React.useState([]);
  const [loader, setLoader] = React.useState(true);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const isCarousel = React.useRef(null);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );
  const { Layout } = useTheme();

  React.useEffect(() => {
    getSubjectPreparednessList();
  }, []);

  React.useEffect(() => {
    if (refresh) getSubjectPreparednessList();
  }, [refresh]);

  const getSubjectPreparednessList = async () => {
    setLoader(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await subjectPreparednessList(accessToken);
      const modData = addDisplaySeq(res.data);
      res.data.sort((a, b) => a.displaySequence - b.displaySequence);
      setSubjectData(modData);
      setLoader(false);
    } catch (error) {
      console.log("Subject prepare list error", error);
      if (error.response.status === 401) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        setLoader(false);
      }
    }
  };

  const addDisplaySeq = (data) => {
    const temp = [...data];
    const subjects = selectedGoals[0].exams[0].subjects;
    for (let i = 0; i < subjects.length; i++) {
      for (let j = 0; j < temp.length; j++) {
        if (temp[j].subjectCode === subjects[i].subjectId) {
          temp[j].displaySequence = subjects[i].displaySequence;
        }
      }
    }
    return temp;
  };

  return (
    <View>
      {loader ? (
        <View
          style={{
            height: 300,
            width: "92%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator />
        </View>
      ) : (
        // <View>
        //   <Carousel
        //     layoutCardOffset={9}
        //     ref={isCarousel}
        //     data={subjectData}
        //     renderItem={({ item }) => <SubjectPreparednessCard item={item} />}
        //     sliderWidth={SLIDER_WIDTH}
        //     itemWidth={ITEM_WIDTH}
        //     onSnapToItem={(index) => setSelectedIndex(index)}
        //     useScrollView={true}
        //   />
        //   <Pagination
        //     dotsLength={subjectData.length}
        //     activeDotIndex={selectedIndex}
        //     carouselRef={isCarousel}
        //     containerStyle={{ top: "-5%" }}
        //     dotStyle={{
        //       width: 20,
        //       height: 10,
        //       borderRadius: 5,
        //       backgroundColor: "#FFFFFF",
        //       marginHorizontal: -8,
        //     }}
        //     inactiveDotStyle={{
        //       width: 12,
        //       height: 12,
        //       borderRadius: 10,
        //       backgroundColor: "gray",
        //       marginHorizontal: -8,
        //     }}
        //     inactiveDotOpacity={0.4}
        //     inactiveDotScale={0.6}
        //     tappableDots={true}
        //   />
        // </View>
        <View style={styles.container}>
          <FlatList
            data={subjectData}
            renderItem={({ item, index }) => {
              return (
                <View
                  style={{
                    width: ITEM_LENGTH,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <SubjectPreparednessCard item={item} />
                </View>
              );
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, i) => `${i}-${Math.random()}`}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.round(
                event.nativeEvent.contentOffset.x / ITEM_LENGTH
              );
              setSelectedIndex(newIndex);
            }}
          />
          <View
            style={[
              Layout.row,
              Layout.alignItemsCenter,
              Layout.justifyContentCenter,
              styles.pagination,
            ]}
          >
            {subjectData.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    marginTop: "5%",
                    width: selectedIndex == index ? 20 : 8,
                    height: selectedIndex == index ? 10 : 8,
                    borderRadius: selectedIndex == index ? 5 : 4,
                    backgroundColor:
                      selectedIndex == index ? "#FFFFFF" : "gray",
                    marginLeft: 5,
                  }}
                ></View>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
};

export default SubjectPreparednessCarousel;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "5%",
    marginBottom: "10%",
  },
});
