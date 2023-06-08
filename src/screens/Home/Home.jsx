import { StyleSheet, Text, View, StatusBar, Dimensions, TouchableOpacity, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { Header, Bottomsheet, ChapterStepper, Timer } from '../../components'


const Home = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [content, setContent] = useState([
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
    ])
    // const [activeSlide, setActiveSlide] = React.useState(0);

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={{ backgroundColor: '#0D0D1B' }}>
                <Header />
            </View>
            {/* <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                <View style={[Layout.row, { paddingLeft: '2%', marginTop: '4%', }]}>
                    {content.map((item) => (
                        <View key={item.id} style={{ width: 50, height: 50, padding: 5, borderColor: '#FF575F', borderRadius: 50, borderWidth: 2, marginLeft: 8 }}>
                            <TouchableOpacity>
                                <Image source={{ uri: item.image }} style={{ width: 36, height: 36, borderRadius: 50, borderColor: '#ffffff', borderWidth: 1 }} />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </ScrollView> */}

            {/* <ChapterStepper /> */}
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    carouselImage: {
        width: '100%',
        height: '200',
        resizeMode: 'cover',
    },
    carouselView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    carouselItem: {
        width: 300,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ccc',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginHorizontal: 8,
        // backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backgroundColor: 'white'
    },
})