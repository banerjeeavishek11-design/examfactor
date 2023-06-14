// import { View, Text, FlatList, Dimensions, TouchableOpacity, StyleSheet, Image, ImageBackground } from 'react-native';
// import React, { useState } from 'react';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';

// const { height, width } = Dimensions.get('window');

// const carouselData = [
//     {
//         id: 1,
//         image: 'https://www.sydney.edu.au/content/dam/corporate/images/faculty-of-science/schools/school-of-chemistry/molecules.jpg',
//         type: 'image',
//     },
//     {
//         id: 2,
//         image: 'https://t4.ftcdn.net/jpg/05/52/90/05/360_F_552900530_D4WF1c3zGsvIGfLgKaRBrEmbvPlk6O6E.jpg',
//         type: 'image',
//     },
//     {
//         id: 3,
//         image: 'https://www.shutterstock.com/image-illustration/atom-structure-research-artificial-intelligence-260nw-1875654826.jpg',
//         type: 'image',
//     },
//     {
//         id: 4,
//         image: 'https://t3.ftcdn.net/jpg/05/64/64/56/360_F_564645692_M04oH6vrCvKclPpl2kSLWbyotulQhewr.jpg',
//         type: 'image',
//     },
//     {
//         id: 5,
//         image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
//         type: 'image',
//     },
//     {
//         id: 6,
//         image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
//         type: 'image',
//     },
//     {
//         id: 7,
//         image: 'https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg',
//         type: 'image',
//     },
//     {
//         id: 8,
//         image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701',
//         type: 'image',
//     },
//     {
//         id: 9,
//         image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
//         type: 'image',
//     },
//     {
//         id: 10,
//         image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
//         type: 'image',
//     },
// ]

// const TestimonialsCarousel = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const [currentIndex, setCurrentIndex] = useState(0);
//     return (
//         <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//             <View
//                 style={{
//                     height: height / 0 + 100,
//                     justifyContent: 'center',
//                     alignItems: 'center',
//                 }}>
//                 <FlatList
//                     data={carouselData}
//                     showsHorizontalScrollIndicator={false}
//                     pagingEnabled
//                     onScroll={e => {
//                         const x = e.nativeEvent.contentOffset.x;
//                         setCurrentIndex((x / width).toFixed(0));
//                     }}
//                     horizontal
//                     renderItem={({ item, index }) => {
//                         return (
//                             <View
//                                 style={{
//                                     width: width - 50,
//                                     height: height / 0,
//                                     justifyContent: 'center',
//                                     alignItems: 'center',
//                                 }}>
//                                 <View key={item.id} style={{ width: '100%', height: '209', backgroundColor: Colors.CardBackgroundColor, borderRadius: 10, margin: 6, marginLeft: 0, marginRight: 0, padding: 10 }}>
//                                     <View style={styles.backgroundContainerBatch}>
//                                         <ImageBackground
//                                             source={Images.homeScreen.batch}
//                                             style={styles.backgroundImage}
//                                         >
//                                         </ImageBackground>
//                                     </View>
//                                     <Image source={{ uri: item.image }} style={{ height: '50', width: '50', borderRadius: 50, borderWidth: 1, borderColor: Colors.white }} />
//                                 </View>
//                             </View>
//                         );
//                     }}
//                 />
//             </View>
//             <View
//                 style={{
//                     flexDirection: 'row',
//                     width: width,
//                     justifyContent: 'center',
//                     alignItems: 'center',
//                 }}>
//                 {carouselData.map((item, index) => {
//                     return (
//                         <View
//                             key={index}
//                             style={{
//                                 width: currentIndex == index ? 20 : 8,
//                                 height: currentIndex == index ? 10 : 8,
//                                 borderRadius: currentIndex == index ? 5 : 4,
//                                 backgroundColor: currentIndex == index ? 'green' : 'gray',
//                                 marginLeft: 5,
//                             }}></View>
//                     );
//                 })}
//             </View>
//         </View>
//     );
// }

// export default TestimonialsCarousel;

// const styles = StyleSheet.create({
//     backgroundContainerBatch: {
//         position: 'absolute',
//         top: 0,
//         right: 0,
//         width: '62',
//         height: '95',
//     },
// })


import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Text, Image } from 'react-native';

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
    {
        id: 6,
        image: 'https://www.shutterstock.com/image-illustration/atomic-structure-scientific-breakthrough-modern-260nw-1140894395.jpg',
        type: 'image',
    },
    {
        id: 7,
        image: 'https://d2r55xnwy6nx47.cloudfront.net/uploads/2021/12/Physics_Galaxy_Lede_2560-1720x968.jpg',
        type: 'image',
    },
    {
        id: 8,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJsc2BLdyDrpUrsADeSVBLEDlmnTBsvqyQoKYpxJom0w&usqp=CAU&ec=48665701',
        type: 'image',
    },
    {
        id: 9,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
        type: 'image',
    },
    {
        id: 10,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBcZlK9qmlIi6qoxci7wxxFA5FXxKpEY3-yfE1LC4y8g&usqp=CAU&ec=48665701',
        type: 'image',
    },
]

const Carousel = () => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                scrollEventThrottle={16}
            >
                {carouselData.map((item, index) => (
                    <View key={index} style={styles.carouselItem}>
                        {item.type === 'image' && (
                            <Image source={{ uri: item.image }} style={styles.image} />
                        )}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    carouselItem: {
        width: Dimensions.get('window').width,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    image: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 10,
        left: 0,
        right: 0,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#ccc',
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: '#000',
    },
});

export default Carousel;
