import { StyleSheet, Text, View, StatusBar, Image, Dimensions } from 'react-native'
import React from 'react'
import { Colors, Opacity } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';


const data = [
    { id: 1, text: 'This assessment consists of 50 questions and 5 sections.' },
    { id: 2, text: 'Each of 4 section consists of total of questions reSpectively. ' },
    { id: 3, text: 'Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination.' },
    { id: 4, text: 'No Negative marking' },
    { id: 5, text: 'All questions are of different type' },
    { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
    // { id: 6, text: 'All answers will be autosaved' },
];

const windowWidth = Dimensions.get('window').width;


const Instructions = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();
    const route = useRoute();
    const { productId } = route.params;
    const getAssessmentDataFromReduxForAssessment = useSelector((state) => state.assessmentData.assessmentsDataContainer)

    const backToProductInfositeAfterEnrollmentScreen = () => {
        navigation.navigate('ProductInfositeAfterEnroll', { productId });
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
                        <TouchableOpacity onPress={() => backToProductInfositeAfterEnrollmentScreen()}>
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
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>2.1 Science  -  Thermodynamics</Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%', opacity: Opacity.opacity }]}>GENERAL INSTRUCTIONS</Text>
                    <ScrollView>
                        <View style={[Layout.fullWidth, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, padding: 20, paddingTop: 10, borderRadius: 16, marginTop: 10, }]}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Read the instruction carefully before attempting the questions</Text>
                            <View style={{ marginLeft: '2%', }}>
                                {data.map((ele, index) => (
                                    <View key={index}>
                                        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginRight: '2%' }]}>
                                                {index}.
                                            </Text>
                                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>
                                                {ele.text}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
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
                    {/* <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={openModal}>
                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>START ASSESSMENT</Text>
                    </TouchableOpacity> */}

                    <TouchableOpacity
                        style={[
                            styles.enrollBtn,
                            Layout.alignItemsCenter,
                            Layout.justifyContentCenter,
                            { backgroundColor: Colors.buttonBackgroundColor },
                            { width: windowWidth - 32 }
                        ]}
                        onPress={openModal}
                    >
                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>START ASSESSMENT</Text>
                    </TouchableOpacity>
                    {/* <TouchableOpacity
                        style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { width: windowWidth - 32 }]}
                        onPress={openModal}
                    >
                        <LinearGradient
                            colors={['#FF8008', '#FFC837']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.gradientBackground}
                        >
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: 'white' }]}>
                                START ASSESSMENT
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity> */}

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
        // width: '100%',
        height: 48,
        borderRadius: 10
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
        paddingBottom: '3%',
    },
    gradientBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        overflow: 'hidden',
    },
})