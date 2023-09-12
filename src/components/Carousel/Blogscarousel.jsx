import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { useTheme } from "../../hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const isCarousel = React.useRef(null);
  const { Layout, Images, Fonts } = useTheme();

  //   useEffect(() => {
  //     getCarouselList();
  //   }, []);

  //   const getCarouselList = async () => {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     try {
  //       let carouselData = await testimonialList(accessToken);
  //       let data = carouselData.data.content.filter(
  //         (ele) => ele.carouselUrl !== null
  //       );
  //       setSubjecCarouselData(data);
  //     } catch (error) {
  //       console.log("carousel", error);
  //     }
  //   };

  return (
    <View style={{}}>
      <Carousel
        layoutCardOffset={4}
        ref={isCarousel}
        data={carouselData}
        renderItem={CarouselCardItem}
        sliderWidth={SLIDER_WIDTH}
        itemWidth={ITEM_WIDTH}
        onSnapToItem={(index) => setSelectedIndex(index)}
        // useScrollView={true}
        // autoplay={true} 
        // autoplayInterval={2000} 
        // loop={true} 
      />
      <View
        style={[
          Layout.row,
          Layout.alignItemsCenter,
          Layout.justifyContentCenter,
          {},
        ]}
      >
        <Pagination
          dotsLength={carouselData.length}
          activeDotIndex={selectedIndex}
          carouselRef={isCarousel}
          containerStyle={{top:'-25%'}}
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
    </View>
  );
};

export default CarouselCards;

import { StyleSheet, Dimensions, Image, Text } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

export const SLIDER_WIDTH = Dimensions.get("window").width;
export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

const CarouselCardItem = ({ item, index }) => {
  return (
    <TouchableOpacity style={styles.container} key={index}>
      <View style={[{ display: "flex", flexDirection: "row" }]}>
        <Image
          source={{ uri: item.image }}
          style={{
            height: 120,
            width: "100%",
            borderRadius: 14,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
      </View>
      <View style={[{ width: "100%", padding: "4%" }]}>
        <Text style={[{ color: "#96A7AF", fontSize: 12, fontWeight: "400" }]}>
          3 day ago
        </Text>
        <View style={{ width: "60%", marginTop: "3%" }}>
          <Text style={[{ color: "white", fontSize: 14, fontWeight: "700" }]}>
            Everything you need to know about CUET 2023
          </Text>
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
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  header: {
    color: "#222",
    fontSize: 28,
    fontWeight: "bold",
    paddingLeft: 20,
    paddingTop: 10,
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

const carouselData = [
  {
    id: 1,
    image:
      "https://imgd.aeplcdn.com/1056x594/n/cw/ec/44686/activa-6g-right-front-three-quarter.jpeg?q=75",
    type: "image",
  },
  {
    id: 2,
    image:
      "https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg",
    type: "image",
  },
  {
    id: 3,
    image:
      "https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg",
    type: "image",
  },
  {
    id: 4,
    image:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    type: "image",
  },
  {
    id: 5,
    image:
      "https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg",
    type: "image",
  },
  {
    id: 6,
    image:
      "https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg",
    type: "image",
  },
  {
    id: 7,
    image:
      "https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg",
    type: "image",
  },
  {
    id: 8,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701",
    type: "image",
  },
  {
    id: 9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701",
    type: "image",
  },
  {
    id: 10,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701",
    type: "image",
  },
];
