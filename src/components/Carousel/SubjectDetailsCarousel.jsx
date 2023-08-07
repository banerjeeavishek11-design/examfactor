import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Image,Animated  } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { carouselList } from '../../services/carouselService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import YouTube from 'react-native-youtube-iframe';
import Modal from 'react-native-modal';

const itemWidth = 280;

export default function App() {
    const { Layout, Images, Fonts } = useTheme();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [subjectCarouselData, setSubjecCarouselData] = useState([])
    const [isModalVisible, setModalVisible] = useState(false);
    const [videoId, setVideoId] = useState('');
    // const fadeOutOpacity = new Animated.Value(1);



    useEffect(() => {
        getCarouselList()
    }, [])

    const handleFlatListScroll = (event) => {
        const { contentOffset } = event.nativeEvent;
        const index = Math.round(contentOffset.x / itemWidth);
        setSelectedIndex(index);
    };

    const getCarouselList = async () => {
        const accessToken = await AsyncStorage.getItem('accessToken');
        try {
            let carouselData = await carouselList(accessToken)
            let data = carouselData.data.content.filter((ele) => ele.carouselUrl !== null)
            setSubjecCarouselData(data)
        } catch (error) {
            console.log('carousel', error)
        }
    }

    // const toggleModal = (videoId) => {
    //     setModalVisible(!isModalVisible);
    //     if (videoId) {
    //         setVideoId(videoId);
    //     }
    // };

    // const closeModal = () => {
    //     Animated.timing(fadeOutOpacity, {
    //         toValue: 0,
    //         duration: 400, // Adjust the duration as per your preference
    //         useNativeDriver: true, // Add this line for better performance on native platforms
    //     }).start(() => {
    //         setModalVisible(false);
    //         setVideoId('');
    //     });
    // };
    

    // const toggleModal = (videoId) => {
    //     if (isModalVisible) {
    //         closeModal.start();
    //     } else {
    //         setModalVisible(true);
    //         setVideoId(videoId);
    //     }
    // };

    const renderItem = ({ item }) => {
        if (item.carouselType === 'VIDEO') {
            return (
                <View style={styles.item}>
                    <YouTube
                        videoId={"iee2TATGMyI"}
                        height={140}
                        width={itemWidth}
                    />
                </View>
            );
        } 
        // if (item.carouselType === 'VIDEO') {
        //     return (
        //         <View style={styles.item}>
        //             <TouchableOpacity onPress={() => toggleModal("iee2TATGMyI")}>
        //                 <View style={[styles.videoContainer, Layout.alignItemsCenter, Layout.justifyContentCenter]}>
        //                     {/* Render   a custom play icon here */}
        //                     <Image source={{ uri: 'https://static.vecteezy.com/system/resources/previews/000/630/395/original/play-button-icon-design-illustration-vector.jpg' }} style={styles.playButton} />
        //                 </View>
        //             </TouchableOpacity>
        //         </View>
        //     );
        // }
        else {
            return (
                <View>
                    <TouchableOpacity>
                        <View style={[styles.item, Layout.alignItemsCenter, Layout.justifyContentCenter]}>
                            <Image source={{ uri: item.carouselUrl }} style={{ height: 140, width: itemWidth, borderRadius: 16 }} />
                        </View>
                    </TouchableOpacity>
                </View>
            );
        }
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
                showsHorizontalScrollIndicator={false}
                onScroll={handleFlatListScroll}
                snapToInterval={itemWidth}
                decelerationRate={'fast'}
            />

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

            {/* <Modal isVisible={isModalVisible} onBackdropPress={closeModal}  style={{ opacity: fadeOutOpacity }}>
                <View style={styles.modalContainer}>
                    <YouTube
                        videoId={videoId}
                        height={'60%'}
                        width={'100%'}
                    />
                </View>
            </Modal> */}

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
    videoContainer: {
        width: itemWidth,
        height: 140,
        backgroundColor: Colors.white,
        marginHorizontal: 10,
        borderRadius: 16,
    },

    playIcon: {
        width: 40,
        height: 40,
    },

    modalContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});





