import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { carouselList } from '../../services/carouselService';
import AsyncStorage from '@react-native-async-storage/async-storage';


const itemWidth = 280;

export default function App() {
    const { Layout, Images, Fonts } = useTheme();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [subjectCarouselData, setSubjecCarouselData] = useState([])

    useEffect(() => {
        getCarouselList()
    }, [])

    const handleIndexSelect = (index) => {
        setSelectedIndex(index);
        flatListRef.current.scrollToIndex({ animated: true, index });
    };

    const handleFlatListScroll = (event) => {
        const { contentOffset } = event.nativeEvent;
        const index = Math.round(contentOffset.x / itemWidth);
        setSelectedIndex(index);
    };

    const getCarouselList = async () => {
        const accessToken = await AsyncStorage.getItem('accessToken');
        try {
            let carouselData = await carouselList(accessToken)
            let data = carouselData.data.content.filter((ele) => ele.imgMobile !== null)
            setSubjecCarouselData(data)
        } catch (error) {
            console.log('carousel', error)
        }
    }

    const renderItem = ({ item }) => {
        return (
            <View>
                <TouchableOpacity>
                    <View style={[styles.item, Layout.alignItemsCenter, Layout.justifyContentCenter]}>
                        <Image source={{ uri: item.imgMobile }} style={{ height: 140, width: itemWidth, borderRadius: 16 }} />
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
                data={subjectCarouselData}
                renderItem={renderItem}
                pagingEnabled
                // keyExtractor={(item) => item.name.toString()}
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
                {subjectCarouselData.map((item, index) => {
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
        height: 140,
        backgroundColor: Colors.white,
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
});

