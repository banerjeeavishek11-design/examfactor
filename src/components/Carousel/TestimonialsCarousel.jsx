// import React, { useEffect, useState } from 'react';
// import { View, FlatList, StyleSheet, Text, Image, ImageBackground } from 'react-native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { testimonialList } from '../../services/testimonialService';

// const itemWidth = 345;
// const filledStar = 'star';
// const emptyStar = 'star-o';
// const starSize = 15;
// const starColor = '#FFAB48';

// export default function App() {
//     const { Layout, Images, Fonts } = useTheme();
//     const [selectedIndex, setSelectedIndex] = useState(0);
//     const [testimonialDetails, setTestimonialDetails] = useState([])

//     useEffect(() => {
//         getCarouselList()
//     }, [])

//     // const handleIndexSelect = (index) => {
//     //     setSelectedIndex(index);
//     //     flatListRef.current.scrollToIndex({ animated: true, index });
//     // };

//     const handleFlatListScroll = (event) => {
//         const { contentOffset } = event.nativeEvent;
//         const index = Math.round(contentOffset.x / itemWidth);
//         setSelectedIndex(index);
//     };

//     const getCarouselList = async () => {
//         const accessToken = await AsyncStorage.getItem('accessToken');
//         try {
//             let carouselData = await testimonialList(accessToken)
//             let testimonialData = carouselData.data.content
//             setTestimonialDetails(testimonialData)
//         } catch (error) {
//             console.log('testimonial', error)
//         }
//     }

//     const renderStars = (rating) => {
//         const stars = [];
//         for (let i = 1; i <= 5; i++) {
//             const starIconName = i <= rating ? filledStar : emptyStar;
//             stars.push(
//                 <Icon
//                     key={i}
//                     name={starIconName}
//                     size={starSize}
//                     style={{ marginRight: 5 }}
//                     color={starColor}
//                 />
//             );
//         }
//         return stars;
//     };

//     const renderItem = ({ item }) => {
//         return (
//             <View>
//                 <TouchableOpacity>
//                     <View style={[styles.item, Layout.paddingForCard,]}>
//                         <View style={[styles.backgroundContainerStar, Layout.top0, Layout.right0]}>
//                             <ImageBackground
//                                 source={Images.homeScreen.cardBackground}
//                                 style={[styles.backgroundImage, Layout.fill]}
//                             >
//                             </ImageBackground>
//                         </View>
//                         <View style={[Layout.display, Layout.row]}>
//                             <Image source={{ uri: item.imageUrl }} style={{ height: 56, width: 56, borderRadius: 100 }} />
//                             <View style={{ marginLeft: '3%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.name}</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '4%' }]}>{item.testimonialType}</Text>
//                                 <View style={{ flexDirection: 'row', marginTop: '4%' }}>{renderStars(item.rating)}</View>
//                             </View>
//                         </View>
//                         <View style={{ width: '100%', marginTop: '7%' }}>
//                             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>{item.summary}</Text>
//                         </View>
//                     </View>
//                 </TouchableOpacity>
//             </View>

//         );
//     };

//     const flatListRef = React.useRef(null);

//     return (
//         <View>
//             <FlatList
//                 ref={flatListRef}
//                 horizontal={true}
//                 data={testimonialDetails}
//                 renderItem={renderItem}
//                 pagingEnabled
//                 showsHorizontalScrollIndicator={false}
//                 onScroll={handleFlatListScroll}
//                 snapToInterval={itemWidth}
//                 decelerationRate={'fast'}
//             />
//             <View
//                 style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentCenter, {}]}>
//                 {testimonialDetails.map((item, index) => {
//                     return (
//                         <View
//                             key={index}
//                             style={{
//                                 marginTop: '5%',
//                                 width: selectedIndex == index ? 20 : 8,
//                                 height: selectedIndex == index ? 10 : 8,
//                                 borderRadius: selectedIndex == index ? 5 : 4,
//                                 backgroundColor: selectedIndex == index ? '#FFFFFF' : 'gray',
//                                 marginLeft: 5,
//                             }}></View>
//                     );
//                 })}
//             </View>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//   item: {
//     width: itemWidth,
//     height: 200,
//     backgroundColor: Colors.CardBackgroundColor,
//     marginHorizontal: 10,
//     borderRadius: 16,
//   },
//   dotContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: "#ccc",
//     marginHorizontal: 5,
//     marginTop: "3%",
//   },
//   activeDot: {
//     backgroundColor: "#F26D0C",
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

import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { useTheme } from "../../hooks";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { testimonialList } from "../../services/testimonialService";
import HTMLView from "react-native-htmlview";

const customStyles = {
  div: {
    // Add your custom styles for the span tag here
    fontSize: 12,
    fontWeight: "400",
    color: "white",
  },
};

const CarouselCards = () => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const isCarousel = React.useRef(null);
  const { Layout, Images, Fonts } = useTheme();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );


  useEffect(() => {
    getCarouselList();
  }, []);

  let params = {
    active: true,
    catagoryCode: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
    status: "ACTIVE",
    testimonialType: "STUDENT"
  };


  const getCarouselList = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await testimonialList(accessToken,params)
      .then((res) => {
        setSubjecCarouselData(res.data.content)
      })
      .catch((error) => {
        console.log(error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      });
  };

  return (
    <View style={{}}>
      <Carousel
        layoutCardOffset={9}
        ref={isCarousel}
        data={subjectCarouselData}
        renderItem={CarouselCardItem}
        sliderWidth={SLIDER_WIDTH}
        itemWidth={ITEM_WIDTH}
        onSnapToItem={(index) => setSelectedIndex(index)}
        useScrollView={true}
        // autoplay={true}
        // autoplayInterval={2000}
        // loop={true}
      />
      {/* <View
        style={[
          Layout.row,
          Layout.alignItemsCenter,
          Layout.justifyContentCenter,
          {},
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
      </View> */}
      <Pagination
        dotsLength={subjectCarouselData.length}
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
  );
};

export default CarouselCards;

import {
  StyleSheet,
  Dimensions,
  Image,
  Text,
  ImageBackground,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/FontAwesome";

export const SLIDER_WIDTH = Dimensions.get("window").width;
export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

const CarouselCardItem = ({ item, index }) => {
  const filledStar = "star";
  const emptyStar = "star-o";
  const starSize = 15;
  const starColor = "#FFAB48";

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

  return (
    <TouchableOpacity style={styles.container} key={index}>
      <View>
        <View style={[styles.backgroundContainerStar, { top: 0, right: 0 }]}>
          <ImageBackground
            source={require("../../theme/assets/images/carouselbackground.png")}
            style={[styles.backgroundImage]}
          ></ImageBackground>
        </View>
        <View style={[{ display: "flex", flexDirection: "row" }]}>
          {/* {item.imageUrl ? (
            <Image
            source={{ uri: item.imageUrl }}
            style={{ height: 56, width: 56, borderRadius: 100 }}
          />
          ):(
            <Image
            source={require("../../theme/assets/images/carouselbackground.png")}
            style={{ height: 56, width: 56, borderRadius: 100 }}
          />
          )} */}
          {item.imageUrl && (
            <Image
              source={{ uri: item.imageUrl }}
              style={{ height: 56, width: 56, borderRadius: 100 }}
            />
          )}

          <View style={{ marginLeft: "3%" }}>
            <Text style={[{ color: "white", fontSize: 14, fontWeight: "700" }]}>
              {item.name}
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
              {item.testimonialType}
            </Text>
            <View style={{ flexDirection: "row", marginTop: "4%" }}>
              {renderStars(item.rating)}
            </View>
          </View>
        </View>
        <View style={{ width: "100%", marginTop: "7%" }}>
          {/* <Text style={[{ fontSize: 14, fontWeight: "700", color: "white" }]}>
            {item.summary}
          </Text> */}
          <HTMLView value={item.summary} stylesheet={customStyles} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#22222D",
    borderRadius: 16,
    width: "92%",
    height: 210,
    padding: "4%",
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  header: {
    color: "#222",
    fontSize: 28,
    fontWeight: "bold",
    paddingLeft: 20,
    paddingTop: 20,
  },
  body: {
    color: "#222",
    fontSize: 18,
    paddingLeft: 20,
    paddingLeft: 20,
    paddingRight: 20,
  },
  backgroundContainerStar: {
    position: "absolute",
    width: 104,
    height: 87,
  },
  backgroundImage: {
    resizeMode: "cover",
  },
});
