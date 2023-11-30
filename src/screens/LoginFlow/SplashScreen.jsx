// import { StyleSheet, Text, View, Image, Dimensions } from 'react-native'
// import React, { useState, useEffect,useRef } from 'react'
// import { Colors, Opacity } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { useNavigation } from '@react-navigation/native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import Swiper from 'react-native-swiper'

// const SplashScreen = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const navigation = useNavigation();
//     const [autoplay, setAutoplay] = useState(true);

//     const handleIndexChanged = () => {
//         setAutoplay(true);
//     };

//     const handleSlidePress = () => {
//         setAutoplay(false);
//     };

//     return (
//         <View style={[Layout.container]}>
//             <View style={[Layout.display, Layout.rowReverse, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { paddingBottom: '0%' }]}>
//                 <TouchableOpacity onPress={() => navigation.navigate('Login')}>
//                     <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>SKIP</Text>
//                 </TouchableOpacity>
//             </View>
//             <Swiper
//              style={styles.wrapper}
//                 showsButtons={false}
//                 autoplay={autoplay}
//                 autoplayTimeout={10}
//                 dotColor='gray'
//                 activeDotColor='#fff'
//                 dotStyle={styles.dotStyle}
//                 activeDotStyle={styles.activeDotStyle}
//                 onIndexChanged={handleIndexChanged}
//                 onTouchStart={handleSlidePress}
//                 // showsPagination={true}
//             >
//                 <View style={styles.slide1}>
//                     <Image
//                         style={{ width: 275, height: 265,bottom:'15%'}}
//                         source={Images.loginScreenImage.splashScreenLogo}
//                         resizeMode={'contain'}
//                     />
//                     <View style={{ width: '75%', }}>
//                         <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Know yourself!</Text>
//                     </View>
//                     <View style={{ width: '150%', }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
//                     </View>
//                 </View>
//                 <View style={styles.slide1}>
//                     <Image
//                          style={{ width: 275, height: 265,bottom:'15%'}}
//                         source={Images.loginScreenImage.splashScreenLogo}
//                         resizeMode={'contain'}
//                     />
//                     <View style={{ width: '55%'}}>
//                         <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Welcome To ExamFactor</Text>
//                     </View>
//                     <View style={{ width: '80%', }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
//                     </View>
//                 </View>
//                 <View style={styles.slide1}>
//                     <Image
//                        style={{ width: 275, height: 265,bottom:'15%'}}
//                         source={Images.loginScreenImage.splashScreenLogo}
//                         resizeMode={'contain'}
//                     />
//                     <View style={{ width: '55%',}}>
//                         <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Best Online Learning App</Text>
//                     </View>
//                     <View style={{ width: '80%', }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
//                     </View>
//                 </View>
//                 <View style={styles.slide1}>
//                     <Image
//                        style={{ width: 275, height: 265,bottom:'15%'}}
//                         source={Images.loginScreenImage.splashScreenLogo}
//                         resizeMode={'contain'}
//                     />
//                     <View style={{ width: '55%',}}>
//                         <Text style={[Fonts.fontSizeExtraRegular, Fonts.fontWeightLarge, { color: Colors.white, textAlign: 'center', }]}>Grow Your Knowledge</Text>
//                     </View>
//                     <View style={{ width: '80%', }}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Unlock Your Potential through </Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Self-Awareness</Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'center', opacity: Opacity.opacity }]}>Prepare for CUET/CBSE/ICSE </Text>
//                     </View>
//                 </View>
//             </Swiper>
//         </View>
//     )
// }

// export default SplashScreen;

// const styles = StyleSheet.create({
//     slide1: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#09070E'
//     },
//     activeDotStyle: {
//         width: 18,
//         height: 8,
//         marginBottom:'20%'
//     },
//     dotStyle: {
//         width: 8,
//         height: 8,
//         marginBottom:'20%'
//     },
// })

import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  FlatList,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");
const SPACING = 3;
const ITEM_LENGTH = width * 1;
const BORDER_RADIUS = 16;

const CarouselCards = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [subjectCarouselData, setSubjecCarouselData] = useState([
    ...carouselData,
  ]);
  const isCarousel = useRef(null);
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();

  //   const handleAutoScroll = () => {
  //     const newIndex = (selectedIndex + 1) % subjectCarouselData.length;
  //     setSelectedIndex(newIndex);

  //     // Auto slide the images
  //     if (isCarousel.current) {
  //       isCarousel.current.scrollToIndex({ index: newIndex });
  //     }
  //   };

  //   useEffect(() => {
  //     // Set up auto slide interval (adjust the duration as needed)
  //     const interval = setInterval(handleAutoScroll, 2000);

  //     // Clear interval on component unmount
  //     return () => clearInterval(interval);
  //   }, [selectedIndex]);

  return (
    <View>
      <View
        style={[
          Layout.display,
          Layout.rowReverse,
          Layout.justifyContentBetween,
          Layout.alignItemsCenter,
          Layout.paddingForFullScreen,
          { paddingBottom: "0%" },
        ]}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text
            style={[
              Fonts.fontSizeExtraSmall,
              Fonts.fontWeightLarge,
              { color: Colors.buttonTextColor },
            ]}
          >
            SKIP
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={subjectCarouselData}
        renderItem={({ item, index }) => {
          return (
            <View
              key={index}
              style={{
                width: ITEM_LENGTH,
              }}
            >
              <CarouselCardItem item={item} />
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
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
                width: selectedIndex == index ? 20 : 8,
                height: selectedIndex == index ? 10 : 8,
                borderRadius: selectedIndex == index ? 5 : 4,
                backgroundColor: selectedIndex == index ? "#FFFFFF" : "gray",
                marginLeft: 5,
                // marginTop:'5%'
              }}
            ></View>
          );
        })}
      </View>
    </View>
  );
};

export default CarouselCards;

const CarouselCardItem = ({ item }) => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  return (
    <View>
      <View
        style={[
          { justifyContent: "center", alignItems: "center", marginTop: "20%" },
        ]}
      >
        <Image
          source={item.source}
          style={{
            height: 335,
            width: "100%",
            borderRadius: 14,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
      </View>
      <View
        style={[
          {
            width: "100%",
            marginTop: "10%",
          },
        ]}
      >
        <View
          style={{
            width: "80%",
            marginTop: "3%",
            minHeight: 50,
            alignSelf: "center",
          }}
        >
          <Text
            style={[
              Fonts.fontSizeLarge,
              Fonts.fontWeightLarge,
              { color: Colors.white, textAlign: "center" },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {item.text}
          </Text>
        </View>
        <View
          style={{
            width: "70%",
            marginTop: "3%",
            minHeight: 50,
            alignSelf: "center",
          }}
        >
          <Text
            style={[
              Fonts.fontSizeTiny,
              Fonts.fontWeightSmall,
              {
                color: Colors.white,
                textAlign: "center",
                opacity: Opacity.opacity,
              },
            ]}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {item.subTitle}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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

const carouselData = [
  {
    id: 1,
    source: require("../../theme/assets/images/splashimg1.png"),
    type: "image",
    url: "https://www.examfactor.com/blog/Unlocking-the-Potential.html",
    text: "CUET Mastery – Your Goal, Our Commitment!",
    subTitle: "Comprehensive CUET preparation for assured success.",
  },
  {
    id: 2,
    source: require("../../theme/assets/images/splashimg2.png"),
    type: "image",
    url: "https://www.examfactor.com/blog/A-Roadmap-to-Crack-the-CUET-2024-with-ExamFactor.html",
    text: "In-Depth Performance Insights that Inspire Success",
    subTitle: "In-depth feedback for strategic academic improvement.",
  },
  {
    id: 3,
    source: require("../../theme/assets/images/splashimg3.png"),
    type: "image",
    url: "https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html",
    text: "5000+ aspirants believe in ExamFactor.",
    subTitle:
      "Unlock Your Potential through Self-Awarenes sPrepare for CUET/CBSE/ICSE",
  },
  {
    id: 4,
    source: require("../../theme/assets/images/splashimg4.png"),
    type: "image",
    url: "https://www.examfactor.com/blog/Bouncing-Back-A-Guide-for-Class-12-Students-Reappearing-in-the-CUET-Examination-2024.html",
    text: "Your Personalised Learning Path, Our AI-Driven Approach",
    subTitle:
      "Unlock Your Potential through Self-Awarenes sPrepare for CUET/CBSE/ICSE",
  },
];
