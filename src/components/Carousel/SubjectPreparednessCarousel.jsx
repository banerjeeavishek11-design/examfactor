import { View, Dimensions, ActivityIndicator } from "react-native";
import React from "react";
import SubjectPreparednessCard from "../Card/SubjectPreparednessCard";
import Carousel, { Pagination } from "react-native-snap-carousel";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { subjectPreparednessList } from "../../services/subjectPreparednessService";
import { useSelector } from "react-redux";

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

export const SLIDER_WIDTH = Dimensions.get("window").width;
export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

const SubjectPreparednessCarousel = () => {
  const [subjectData, setSubjectData] = React.useState([]);
  const [loader, setLoader] = React.useState(true);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const isCarousel = React.useRef(null);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  React.useEffect(() => {
    getSubjectPreparednessList();
  }, []);

  const getSubjectPreparednessList = async () => {
    setLoader(true);
    const accessToken = await AsyncStorage.getItem("accessToken");
    try {
      const res = await subjectPreparednessList(accessToken);
      const modData = addDisplaySeq(res.data);
      modData.sort((a, b) => a.displaySequence - b.displaySequence);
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
        <View>
          <Carousel
            layoutCardOffset={9}
            ref={isCarousel}
            data={subjectData}
            renderItem={({ item }) => <SubjectPreparednessCard item={item} />}
            sliderWidth={SLIDER_WIDTH}
            itemWidth={ITEM_WIDTH}
            onSnapToItem={(index) => setSelectedIndex(index)}
            useScrollView={true}
          />
          <Pagination
            dotsLength={subjectData.length}
            activeDotIndex={selectedIndex}
            carouselRef={isCarousel}
            containerStyle={{ top: "-5%" }}
            dotStyle={{
              width: 20,
              height: 10,
              borderRadius: 5,
              backgroundColor: "#FFFFFF",
              marginHorizontal: -8,
            }}
            inactiveDotStyle={{
              width: 12,
              height: 12,
              borderRadius: 10,
              backgroundColor: "gray",
              marginHorizontal: -8,
            }}
            inactiveDotOpacity={0.4}
            inactiveDotScale={0.6}
            tappableDots={true}
          />
        </View>
      )}
    </View>
  );
};

export default SubjectPreparednessCarousel;
