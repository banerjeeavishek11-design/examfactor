// import React, { useEffect, useState } from "react";
// import { View } from "react-native";
// import Carousel, { Pagination } from "react-native-snap-carousel";
// import { useTheme } from "../../hooks";
// import { useSelector } from "react-redux";
// import { useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { carouselList } from "../../services/carouselService";

// const CarouselCards = () => {
//   const navigation = useNavigation();
//   const [selectedIndex, setSelectedIndex] = React.useState(0);
//   const [subjectCarouselData, setSubjecCarouselData] = useState([]);
//   const isCarousel = React.useRef(null);
//   const { Layout, Images, Fonts } = useTheme();
//   const selectedGoals = useSelector(
//     (state) => state.myGoalData.chooseMyGoalDataContainer
//   );

//   useEffect(() => {
//     getCarouselList();
//   }, []);

//   let params = {
//     active: true,
//     catagoryCode: selectedGoals[0].categoryName,
//     examId: selectedGoals[0].exams[0].examId,
//     carouselType: "IMAGE",
//     displayStatus: "ACTIVE",
//     visibilityType: "ALL",
//   };

//   const getCarouselList = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     await carouselList(accessToken, params)
//       .then((res) => {
//         setSubjecCarouselData(res.data.content);
//       })
//       .catch((error) => {
//         console.log("setSubjecCarouselData", error);
//         if (error.response.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//         }
//         console.log("carousel", error);
//       });
//   };

//   return (
//     <View style={{}}>
//       <Carousel
//         layoutCardOffset={9}
//         ref={isCarousel}
//         data={subjectCarouselData}
//         renderItem={CarouselCardItem}
//         sliderWidth={SLIDER_WIDTH}
//         itemWidth={ITEM_WIDTH}
//         onSnapToItem={(index) => setSelectedIndex(index)}
//         useScrollView={true}
//         // autoplay={true}
//         // autoplayInterval={3000}
//         // loop={true}
//       />
//       <Pagination
//         dotsLength={subjectCarouselData.length}
//         activeDotIndex={selectedIndex}
//         carouselRef={isCarousel}
//         containerStyle={{ top: "-5%" }}
//         dotStyle={{
//           width: 20,
//           height: 10,
//           borderRadius: 5,
//           backgroundColor: "#FFFFFF",
//           marginHorizontal: -8,
//         }}
//         inactiveDotStyle={{
//           width: 12,
//           height: 12,
//           borderRadius: 10,
//           backgroundColor: "gray",
//           marginHorizontal: -8,
//         }}
//         inactiveDotOpacity={0.4}
//         inactiveDotScale={0.6}
//         tappableDots={true}
//       />
//     </View>
//   );
// };

// export default CarouselCards;

// import { StyleSheet, Dimensions, Image, Text } from "react-native";
// import { TouchableOpacity } from "react-native-gesture-handler";
// export const SLIDER_WIDTH = Dimensions.get("window").width;
// export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

// const CarouselCardItem = ({ item, index }) => {
//   return (
//     <View>
//         <TouchableOpacity style={styles.container} key={index}>
//           <Image source={{ uri: item.carouselUrl }} style={styles.image} />
//         </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "white",
//     borderRadius: 16,
//     width: "92%",
//     paddingBottom: 0,
//     shadowOpacity: 0.29,
//     shadowRadius: 4.65,
//     elevation: 7,
//   },
//   image: {
//     width: "100%",
//     height: 150,
//     borderRadius: 16,
//     resizeMode:'stretch'
//   },
//   header: {
//     color: "#222",
//     fontSize: 28,
//     fontWeight: "bold",
//     paddingLeft: 20,
//     paddingTop: 20,
//   },
//   body: {
//     color: "#222",
//     fontSize: 18,
//     paddingLeft: 20,
//     paddingLeft: 20,
//     paddingRight: 20,
//   },
// });

import {
  StyleSheet,
  View,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { carouselList } from "../../services/carouselService";
import { useTheme } from "../../hooks";
import WebEngage from "react-native-webengage";
import { Linking } from "react-native";

var webengage = new WebEngage();
const { width } = Dimensions.get("window");
const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const BORDER_RADIUS = 16;

let intervalId;

const SubjectDetailsCarousel = ({ refresh }) => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const flatListRef = React.useRef(null);
  const { Layout, Images, Fonts } = useTheme();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  useEffect(() => {
    getCarouselList();

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  useEffect(() => {
    if (refresh) getCarouselList();
  }, [refresh]);

  useEffect(() => {
    if (subjectCarouselData.length) {
      intervalId = setInterval(() => {
        setSelectedIndex((prev) =>
          prev < subjectCarouselData.length ? prev + 1 : 0
        );
      }, 5000);
    }
  }, [subjectCarouselData]);

  useEffect(() => {
    if (flatListRef?.current) {
      if (selectedIndex < subjectCarouselData.length) {
        flatListRef.current.scrollToIndex({
          animated: true,
          index: selectedIndex,
        });
      } else {
        flatListRef.current.scrollToIndex({ animated: true, index: 0 });
      }
    }
  }, [selectedIndex]);

  let params = {
    page: 0,
    size: 10,
    active: true,
    categoryId: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
    carouselType: "IMAGE",
    displayStatus: "ACTIVE",
    visibilityType: "ALL",
  };

  const getCarouselList = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await carouselList(accessToken, params)
      .then((res) => {
        console.log("banner carousel", subjectCarouselData);
        setSubjecCarouselData(res.data.content);
      })
      .catch((error) => {
        console.log("setSubjecCarouselData", error);
        if (error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
        console.log("carousel", error);
      });
  };

  const bannerPress = (item) => {
    webengage.track("banner_clicked", {
      banner_name: item.carouselId,
      banner_url: item.carouselUrl,
    });
    if (item.pageName) {
      //Todo: create switch case for pageName
      // navigation.navigate("AssessmentTab");
    } else {
      if (item?.pageUrl) Linking.openURL(item?.pageUrl);
    }
  };

  return (
    <View style={styles.container}>
      {subjectCarouselData.length ? (
        <>
          <FlatList
            ref={flatListRef}
            data={subjectCarouselData}
            renderItem={({ item, index }) => {
              return (
                <View
                  style={{
                    width: ITEM_LENGTH,
                  }}
                >
                  {item.imgMobile ? (
                    <TouchableOpacity
                      style={styles.itemContent}
                      onPress={() => bannerPress(item)}
                      activeOpacity={1}
                    >
                      <Image
                        source={{ uri: item.imgMobile }}
                        style={styles.itemImage}
                      />
                    </TouchableOpacity>
                  ) : null}
                </View>
              );
            }}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => `${item.carouselId}- ${Math.random()}`}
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
            {subjectCarouselData.map((item, index) => {
              return (
                <View
                  key={index}
                  style={{
                    marginTop: 10,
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
        </>
      ) : null}
    </View>
  );
};

export default SubjectDetailsCarousel;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  itemContent: {
    marginHorizontal: SPACING * 3,
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: BORDER_RADIUS + SPACING * 2,
    marginLeft: SPACING * 3,
  },
  itemImage: {
    width: "100%",
    height: 140,
    borderRadius: BORDER_RADIUS,
    resizeMode: "stretch",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "5%",
    marginBottom: "10%",
  },
  paginationItem: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});
