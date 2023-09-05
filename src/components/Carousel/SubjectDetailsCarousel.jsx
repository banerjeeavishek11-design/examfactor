import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { carouselList } from "../../services/carouselService";

const CarouselCards = () => {
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([]);
  const isCarousel = React.useRef(null);
  const { Layout, Images, Fonts } = useTheme();

  useEffect(() => {
    getCarouselList();
  }, []);

  const getCarouselList = async () => {
    // const accessToken = await AsyncStorage.getItem("accessToken");
    // try {
    //   let carouselData = await carouselList(accessToken);
    //   let data = carouselData.data.content.filter(
    //     (ele) => ele.carouselUrl !== null
    //   );
    //   setSubjecCarouselData(data);
    // } catch (error) {
    //   console.log("carousel", error);
    // }
    const accessToken = await AsyncStorage.getItem("accessToken");
    await carouselList(accessToken)
      .then((res) => {
        setSubjecCarouselData(res.data.content);
      })
      .catch((error) => {
        console.log("setSubjecCarouselData", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
        console.log("carousel", error);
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

import { StyleSheet, Dimensions, Image, Text } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
export const SLIDER_WIDTH = Dimensions.get("window").width;
export const ITEM_WIDTH = Math.round(SLIDER_WIDTH);

const CarouselCardItem = ({ item, index }) => {
  return (
    <TouchableOpacity style={styles.container} key={index}>
      <Image source={{ uri: item.carouselUrl }} style={styles.image} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 16,
    width: "92%",
    paddingBottom: 0,
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 16,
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
});
