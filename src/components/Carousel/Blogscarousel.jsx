// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Blogscarousel = () => {
//   return (
//     <View>
//       <Text>Blogscarousel</Text>
//     </View>
//   )
// }

// export default Blogscarousel

// const styles = StyleSheet.create({})


import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, Image, ImageBackground } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { color } from 'react-native-elements/dist/helpers';
const carouselData = [
    {
        id: 1,
        image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        type: 'image',
    },
    {
        id: 2,
        image: 'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
        type: 'image',
    },
    {
        id: 3,
        image: 'https://www.shutterstock.com/image-photo/head-shot-portrait-close-smiling-260nw-1714666150.jpg',
        type: 'image',
    },
    {
        id: 4,
        image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        type: 'image',
    },
    // {
    //     id: 5,
    //     image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
    //     type: 'image',
    // },
    // {
    //     id: 6,
    //     image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
    //     type: 'image',
    // },
    // {
    //     id: 7,
    //     image: 'https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg',
    //     type: 'image',
    // },
    // {
    //     id: 8,
    //     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701',
    //     type: 'image',
    // },
    // {
    //     id: 9,
    //     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
    //     type: 'image',
    // },
    // {
    //     id: 10,
    //     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
    //     type: 'image',
    // },
]

const itemWidth = 345;


export default function App() {

    const { Layout, Images, Fonts } = useTheme();
    const [selectedIndex, setSelectedIndex] = useState(0);

    const handleIndexSelect = (index) => {
        setSelectedIndex(index);
        flatListRef.current.scrollToIndex({ animated: true, index });
    };

    const handleFlatListScroll = (event) => {
        const { contentOffset } = event.nativeEvent;
        const index = Math.round(contentOffset.x / itemWidth);
        setSelectedIndex(index);
    };

    const renderItem = ({ item }) => {
        return (
            <View>
                <TouchableOpacity>
                    <View style={[styles.item, Layout.autoHeight]}>
                        <View style={[Layout.display, Layout.row]}>
                            <Image source={{ uri: item.image }} style={{ height: 120, width: itemWidth, borderRadius: 14, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }} />
                        </View>
                        <View style={[Layout.paddingForCard, { width: '100%', }]}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>3 day ago</Text>
                            <View style={{ width: '60%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Everything you need to know about CUET 2023</Text>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>

            </View>

        );
    };

    const flatListRef = React.useRef(null);

    return (
        <View>
            <FlatList
                ref={flatListRef}
                horizontal={true}
                data={carouselData}
                renderItem={renderItem}
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleFlatListScroll}
                snapToInterval={itemWidth}
                decelerationRate={'fast'}
            />
            {/* <View style={styles.dotContainer}>
                {carouselData.map((_, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            styles.dot,
                            index === selectedIndex && styles.activeDot,
                        ]}
                        onPress={() => handleIndexSelect(index)}
                    />
                ))}
            </View> */}
            <View
                style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentCenter, {}]}>
                {carouselData.map((item, index) => {
                    return (
                        <View
                            key={index}
                            style={{
                                marginTop: '5%',
                                width: selectedIndex == index ? 20 : 8,
                                height: selectedIndex == index ? 10 : 8,
                                borderRadius: selectedIndex == index ? 5 : 4,
                                backgroundColor: selectedIndex == index ? '#FFFFFF' : 'gray',
                                marginLeft: 5,
                            }}></View>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    item: {
        width: itemWidth,
        backgroundColor: Colors.CardBackgroundColor,
        marginHorizontal: 10,
        borderRadius: 16,
    },
    dotContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#ccc',
        marginHorizontal: 5,
        marginTop: '3%'
    },
    activeDot: {
        backgroundColor: '#F26D0C',
    },
    backgroundContainerStar: {
        position: 'absolute',
        width: '104',
        height: '87',
    },
    backgroundImage: {
        resizeMode: 'cover',
    },
});

