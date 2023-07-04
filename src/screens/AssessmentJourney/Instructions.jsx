import { StyleSheet, Text, View, StatusBar, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Colors, Opacity } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';



const data = [
    { id: 1, text: 'This assessment consists of 50 questions and 5 sections.' },
    { id: 2, text: 'Each of 4 section consists of total of questions reSpectively. ' },
    { id: 3, text: 'Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.' },
    { id: 4, text: 'No egative marking' },
    { id: 5, text: 'All questions are of different type' },
    { id: 6, text: 'All answers will be autosaved' },
];
const Instructions = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();
    const route = useRoute();
    const { image, title } = route.params;
    // const backToProductInfositeAfterEnrollmentScreen = () => {
    //     navigation.navigate('ProductInfositeAfterEnroll')
    // }
    const backToProductInfositeAfterEnrollmentScreen = (image, title) => {
        navigation.navigate('ProductInfositeAfterEnroll', { image, title });
    }
    const goToCoinScreen = () => {
        navigation.navigate('Coins');
    }
    const openModal = () => {
        navigation.navigate('CountdownScreen')
    }
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={[{ display: 'flex', flex: 1 }]}>
                <View style={[Layout.paddingForFullScreen]}>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex', paddingBottom: '3%' }]}>
                        <TouchableOpacity onPress={() => backToProductInfositeAfterEnrollmentScreen(image, title)}>
                            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                                <Image
                                    style={{ width: 7, height: 11, tintColor: Colors.streakTextColor, top: '-1%' }}
                                    source={Images.header.backArrow}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '10%' }]}>Back</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={goToCoinScreen}>
                            <Image
                                style={{ width: 28, height: 28, }}
                                source={Images.header.coin}
                                resizeMode={'contain'}
                            />
                        </TouchableOpacity>
                    </View>
                    <ScrollView>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>2.1 Science  -  Thermodynamics</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%',opacity:Opacity.opacity }]}>GENERAL INSTRUCTIONS</Text>
                        <View style={[Layout.fullWidth, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, padding: 20, paddingTop: 10, borderRadius: 16, marginTop: 10 }]}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Read the instruction carefully before attempting the questions</Text>
                            <View style={{ marginLeft: '2%', }}>
                                {data.map((ele) =>
                                    <View key={ele.id}>
                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall,
                                        { color: Colors.white, marginLeft: '2%', marginTop: '2%', }]}> {ele.id}. {ele.text}</Text>
                                    </View>
                                )}
                                <View style={[Layout.row, { paddingTop: '5%' }]}>
                                    <View style={{ flex: 2 }}>
                                        <View style={[Layout.row, Layout.alignItemsCenter,]}>
                                            <Image
                                                style={{ width: 28, height: 28, }}
                                                source={Images.instructions.notAnswered}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Not answered</Text>
                                        </View>
                                        <View style={[Layout.row, Layout.alignItemsCenter]}>
                                            <Image
                                                style={{ width: 28, height: 28, marginTop: '6%' }}
                                                source={Images.instructions.notVisited}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Not visited</Text>
                                        </View>
                                        <View style={[Layout.row, Layout.alignItemsCenter]}>
                                            <Image
                                                style={{ width: 28, height: 28, marginTop: '6%' }}
                                                source={Images.instructions.current}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Current</Text>
                                        </View>
                                    </View>
                                    <View style={{ flex: 2 }}>
                                        <View style={[Layout.row, Layout.alignItemsCenter]}>
                                            <Image
                                                style={{ width: 28, height: 28, }}
                                                source={Images.instructions.attempted}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Attempted</Text>
                                        </View>
                                        <View style={[Layout.row, Layout.alignItemsCenter]}>
                                            <Image
                                                style={{ width: 28, height: 28, marginTop: '6%' }}
                                                source={Images.instructions.markedAndAnswered}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Marked & answered</Text>
                                        </View>
                                        <View style={[Layout.row, Layout.alignItemsCenter]}>
                                            <Image
                                                style={{ width: 28, height: 28, marginTop: '6%' }}
                                                source={Images.instructions.marked}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={{ color: Colors.white, marginLeft: '5%' }}>Marked</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </View>

                <View style={[styles.footerContainer,]}>
                    <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={openModal}>
                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>START ASSESSMENT</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default Instructions

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    enrollBtn: {
        width: '100%',
        height: 45,
        borderRadius: 8
    },
    footerContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: '4%',
        paddingRight: '4%',
        paddingBottom: '8%'
    },
})