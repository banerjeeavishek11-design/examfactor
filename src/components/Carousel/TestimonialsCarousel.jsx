// import React, { useEffect, useState } from "react";
// import { View,FlatList } from "react-native";
// import Carousel, { Pagination } from "react-native-snap-carousel";
// import { useTheme } from "../../hooks";
// import { useSelector } from "react-redux";
// import { useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { testimonialList } from "../../services/testimonialService";
// import HTMLView from "react-native-htmlview";

// const customStyles = {
//   div: {
//     fontSize: 12,
//     fontWeight: "400",
//     color: "white",
//   },
// };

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
//     status: "ACTIVE",
//     testimonialType: "STUDENT",
//   };

//   const getCarouselList = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     await testimonialList(accessToken, params)
//       .then((res) => {
//         setSubjecCarouselData(res.data.content);
//       })
//       .catch((error) => {
//         console.log(error);
//         if (error.response.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//           AsyncStorage.removeItem("accessToken");
//         }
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

// import {
//   StyleSheet,
//   Dimensions,
//   Image,
//   Text,
//   ImageBackground,
// } from "react-native";
// import { TouchableOpacity } from "react-native-gesture-handler";
// import Icon from "react-native-vector-icons/FontAwesome";

// export const SLIDER_WIDTH = Dimensions.get("window").width;
// export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

// const CarouselCardItem = ({ item, index }) => {
//   const filledStar = "star";
//   const emptyStar = "star-o";
//   const starSize = 15;
//   const starColor = "#FFAB48";

//   const renderStars = (rating) => {
//     const stars = [];
//     for (let i = 1; i <= 5; i++) {
//       const starIconName = i <= rating ? filledStar : emptyStar;
//       stars.push(
//         <Icon
//           key={i}
//           name={starIconName}
//           size={starSize}
//           style={{ marginRight: 5 }}
//           color={starColor}
//         />
//       );
//     }
//     return stars;
//   };

//   return (
//     <TouchableOpacity style={styles.container} key={index}>
//       <View>
//         <View style={[styles.backgroundContainerStar, { top: 0, right: 0 }]}>
//           <ImageBackground
//             source={require("../../theme/assets/images/carouselbackground.png")}
//             style={[styles.backgroundImage]}
//           ></ImageBackground>
//         </View>
//         <View style={[{ display: "flex", flexDirection: "row" }]}>
//           {item.imageUrl && (
//             <Image
//               source={{ uri: item.imageUrl }}
//               style={{ height: 56, width: 56, borderRadius: 100 }}
//             />
//           )}
//           <View style={{ marginLeft: "3%" }}>
//             <Text style={[{ color: "white", fontSize: 14, fontWeight: "700" }]}>
//               {item.name}
//             </Text>
//             <Text
//               style={[
//                 {
//                   color: "#96A7AF",
//                   marginTop: "4%",
//                   fontSize: 12,
//                   fontWeight: 400,
//                 },
//               ]}
//             >
//               {item.testimonialType}
//             </Text>
//             <View style={{ flexDirection: "row", marginTop: "4%" }}>
//               {renderStars(item.rating)}
//             </View>
//           </View>
//         </View>
//         <View style={{ width: "100%", marginTop: "7%" }}>
//           <HTMLView value={item.summary} stylesheet={customStyles} />
//         </View>
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "#22222D",
//     borderRadius: 16,
//     width: "92%",
//     height: 210,
//     padding: "4%",
//     shadowOpacity: 0.29,
//     shadowRadius: 4.65,
//     elevation: 7,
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
//   backgroundContainerStar: {
//     position: "absolute",
//     width: 104,
//     height: 87,
//   },
//   backgroundImage: {
//     resizeMode: "cover",
//   },
// });

import {
  StyleSheet,
  Text,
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
import { testimonialList } from "../../services/testimonialService";
import HTMLView from "react-native-htmlview";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";
import Icon from "react-native-vector-icons/FontAwesome";
import RenderHTML from "react-native-render-html";
import { notifyMessage } from "../../utils/error-toast-API";

const { width } = Dimensions.get("window");
const SPACING = 3;
const ITEM_LENGTH = width * 0.92;
const BORDER_RADIUS = 16;

const filledStar = "star";
const emptyStar = "star-o";
const starSize = 15;
const starColor = "#FFAB48";

// const customStyles = {
//   div: {
//     fontSize: 12,
//     fontWeight: "400",
//     color: "white",
//   },
// };

const TestimonialsCarousel = ({ rating, refresh }) => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const { Layout, Images, Fonts } = useTheme();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  useEffect(() => {
    getCarouselList();
  }, []);
  useEffect(() => {
    if (refresh) getCarouselList();
  }, [refresh]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const starIconName = i <= rating ? filledStar : emptyStar;
      stars.push(
        <Icon
          key={i}
          name={starIconName}
          size={starSize}
          style={{ marginRight: 5 }}
          color={starColor}
        />
      );
    }
    return stars;
  };

  let params = {
    page: 0,
    size: 10,
    active: true,
    categoryId: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
    // status: "ACTIVE",
    // testimonialType: "STUDENT",
  };

  const getCarouselList = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await testimonialList(accessToken, params)
      .then((res) => {
        setSubjecCarouselData(res.data.content);
        console.log("res.data.content", res.data.content);
      })
      .catch((error) => {
        console.log(error);
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Login required");
        } else {
          notifyMessage("Something went wrong while fetching testimonials");
        }
      });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={subjectCarouselData}
        renderItem={({ item, index }) => {
          result = item.summary?.replace(/(<([^>]+)>)/gi, "");
          const capitalizedTesimonialTypeName =
            item?.testimonialType?.charAt(0).toUpperCase() +
            item?.testimonialType?.slice(1).toLowerCase();
          return (
            <View
              style={{
                width: ITEM_LENGTH,
                height: 200,
                backgroundColor: Colors.CardBackgroundColor,
                justifyContent: "center",
                borderRadius: BORDER_RADIUS,
                padding: "4%",
                paddingTop: "0%",
                // marginLeft: SPACING * 2,
                // marginLeft: 2,
                // margin: 10,
                // marginTop: 0,
                // marginBottom: 0,
              }}
            >
              <View
                style={[
                  {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  },
                ]}
              >
                {item.imageUrl && (
                  <Image
                    source={{ uri: item.imageUrl }}
                    style={{ height: 56, width: 56, borderRadius: 100 }}
                  />
                )}
                <View style={{ marginLeft: "3%" }}>
                  <Text
                    style={[
                      { color: "white", fontSize: 14, fontWeight: "700" },
                    ]}
                  >
                    {item?.name}
                  </Text>
                  <Text
                    style={[
                      {
                        color: "#96A7AF",
                        marginTop: "4%",
                        fontSize: 12,
                        fontWeight: 400,
                      },
                    ]}
                  >
                    {capitalizedTesimonialTypeName}
                  </Text>
                  <View style={{ flexDirection: "row", marginTop: "4%" }}>
                    {renderStars(item?.rating)}
                  </View>
                </View>
              </View>
              <View
                style={{
                  width: "100%",
                  marginTop: "3%",
                }}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightTiny,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  {result}
                </Text>
                {/* <HTMLView value={item.summary} stylesheet={customStyles} /> */}
                {/* <RenderHTML
                  source={{
                    html: result,
                  }}
                  baseStyle={styles.htmlContent}
                  contentWidth={300}
                /> */}
              </View>
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, i) => `${item.testimonialId}-${Math.random()}`}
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
                marginTop: "5%",
                width: selectedIndex == index ? 20 : 8,
                height: selectedIndex == index ? 10 : 8,
                borderRadius: selectedIndex == index ? 5 : 4,
                backgroundColor: selectedIndex == index ? "#FFFFFF" : "gray",
                marginLeft: 5,
              }}
            ></View>
          );
        })}
      </View>
    </View>
  );
};

export default TestimonialsCarousel;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "0%",
    marginBottom: "10%",
  },
  paginationItem: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  htmlContent: {
    fontSize: 14,
    fontWeight: "400",
    color: "white",
    fontFamily: "Poppins-Regular",
    // width:'95%'
  },
});
