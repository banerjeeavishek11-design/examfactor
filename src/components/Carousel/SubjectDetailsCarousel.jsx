import React, { useState } from 'react';
import { View, FlatList, StyleSheet,Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
const carouselData = [
    {
        id: 1,
        image: 'https://www.sydney.edu.au/content/dam/corporate/images/faculty-of-science/schools/school-of-chemistry/molecules.jpg',
        type: 'image',
    },
    {
        id: 2,
        image: 'https://t4.ftcdn.net/jpg/05/52/90/05/360_F_552900530_D4WF1c3zGsvIGfLgKaRBrEmbvPlk6O6E.jpg',
        type: 'image',
    },
    {
        id: 3,
        image: 'https://www.shutterstock.com/image-illustration/atom-structure-research-artificial-intelligence-260nw-1875654826.jpg',
        type: 'image',
    },
    {
        id: 4,
        image: 'https://t3.ftcdn.net/jpg/05/64/64/56/360_F_564645692_M04oH6vrCvKclPpl2kSLWbyotulQhewr.jpg',
        type: 'image',
    },
    {
        id: 5,
        image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
        type: 'image',
    },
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

const itemWidth = 280;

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
                    <View style={[styles.item, Layout.alignItemsCenter, Layout.justifyContentCenter]}>
                        <Image source={{ uri: item.image }} style={{ height: 140, width: itemWidth, borderRadius: 16 }} />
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

