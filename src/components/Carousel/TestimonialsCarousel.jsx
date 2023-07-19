// import React, { useState } from 'react';
// import { View, FlatList, StyleSheet,Text, Image, ImageBackground } from 'react-native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import Icon from 'react-native-vector-icons/FontAwesome';

// const carouselData = [
//     {
//         id: 1,
//         image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
//         type: 'image',
//     },
//     {
//         id: 2,
//         image: 'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
//         type: 'image',
//     },
//     {
//         id: 3,
//         image: 'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
//         type: 'image',
//     },
//     {
//         id: 4,
//         image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
//         type: 'image',
//     },
// ]

// const itemWidth = 345;
// const filledStar = 'star';
// const emptyStar = 'star-o';
// const starSize = 15;
// const starColor = '#FFAB48';

// export default function App({ rating }) {
//     const { Layout, Images, Fonts } = useTheme();
//     const [selectedIndex, setSelectedIndex] = useState(0);

//     const handleIndexSelect = (index) => {
//         setSelectedIndex(index);
//         flatListRef.current.scrollToIndex({ animated: true, index });
//     };

//     const handleFlatListScroll = (event) => {
//         const { contentOffset } = event.nativeEvent;
//         const index = Math.round(contentOffset.x / itemWidth);
//         setSelectedIndex(index);
//     };

//     const renderStars = () => {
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
//                             <Image source={{ uri: item.image }} style={{ height: 56, width: 56, borderRadius: 100 }} />
//                             <View style={{ marginLeft: '3%' }}>
//                                 <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Sarthak Chadha</Text>
//                                 <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor,marginTop:'4%' }]}>Student</Text>
//                                 <View style={{ flexDirection: 'row',marginTop:'4%' }}>{renderStars()}</View>
//                             </View>
//                         </View>
//                         <View style={{ width: '100%', marginTop: '7%' }}>
//                             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Super smooth process. I am very thankful that I came across you on Google.
//                                 I was stressed about the Assignment, and the deadline was also very close.
//                                 Thank you very very much! :)</Text>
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
//                 data={carouselData}
//                 renderItem={renderItem}
//                 pagingEnabled
//                 showsHorizontalScrollIndicator={false}
//                 onScroll={handleFlatListScroll}
//                 snapToInterval={itemWidth}
//                 decelerationRate={'fast'}
//             />
//             {/* <View style={styles.dotContainer}>
//                 {carouselData.map((_, index) => (
//                     <TouchableOpacity
//                         key={index}
//                         style={[
//                             styles.dot,
//                             index === selectedIndex && styles.activeDot,
//                         ]}
//                         onPress={() => handleIndexSelect(index)}
//                     />
//                 ))}
//             </View> */}
//             <View
//                 style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentCenter, {}]}>
//                 {carouselData.map((item, index) => {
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
//     item: {
//         width: itemWidth,
//         height: 209,
//         backgroundColor: Colors.CardBackgroundColor,
//         marginHorizontal: 10,
//         borderRadius: 16,
//     },
//     dotContainer: {
//         flexDirection: 'row',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     dot: {
//         width: 10,
//         height: 10,
//         borderRadius: 5,
//         backgroundColor: '#ccc',
//         marginHorizontal: 5,
//         marginTop: '3%'
//     },
//     activeDot: {
//         backgroundColor: '#F26D0C',
//     },
//     backgroundContainerStar: {
//         position: 'absolute',
//         width: '104',
//         height: '87',
//     },
//     backgroundImage: {
//         resizeMode: 'cover',
//     },
// });

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SliderBox } from "react-native-image-slider-box";

const TestimonialsCarousel = () => {

    const images = [
        "https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg",
        "https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg",
        "https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg"
    ];

    return (
        <View>
            <SliderBox
                images={images}
                // sliderBoxHeight={200}
                dotColor="#FFEE58"
                inactiveDotColor="#90A4AE"
                ImageComponentStyle={styles.customImageStyle}
                
            />
        </View>
    )
}

export default TestimonialsCarousel

const styles = StyleSheet.create({
    customImageStyle: {
        width: '90%',
        // height: '100%',
        borderRadius:10,
    },
})


