import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import Lock from 'react-native-vector-icons/MaterialIcons';

const buttons = {
    DIAGNOSTIC: {
        name: 'DIAGNOSTIC',
        buttonDetails: [
            { id: 1, title: 'Science  -  Thermodynamics', subTitle: '20 Questions •  30 mins' },
            { id: 2, title: 'Physics  -  Magnetism', subTitle: '20 Questions •  30 mins' },
        ]
    },
    MOCKS: {
        name: 'MOCKS',
        buttonDetails: [
            { id: 1, title: 'Conductors and insulators', subTitle: '20 Questions •  30 mins' },
            { id: 2, title: 'Electric potential', subTitle: '20 Questions •  30 mins' },
        ]
    },
    Frequently_Asked_Question: {
        name: 'Frequently asked questions',
        buttonDetails: [
            { id: 1, title: 'What kind of question will be there?', },
            { id: 2, title: 'How long is this course?' },
            { id: 3, title: 'Will there be a report after completion?' },
            { id: 4, title: 'How long is this course?' },
        ]
    },
    ICSE: {
        name: 'ICSE',
        buttonDetails: [
            { id: 1, title: 'Class IX' },
            { id: 2, title: 'Class X' },
        ]
    },
}
const ProductInfositeBeforeEnrolling = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();
    const route = useRoute();
    // const { text } = route.params;
    const [expanded, setExpanded] = useState(false);

    const backToLandingAssessmentScreen = () => {
        navigation.navigate('LandingAssessment')
    }
    const toggleExpanded = () => {
        setExpanded(!expanded);
    };

    const goToProductInfositeAfterEnrollScreen = () => {
        navigation.navigate('ProductInfositeAfterEnroll')
    }

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <ScrollView>
                <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '4%', paddingBottom: '15%' }}>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
                        <TouchableOpacity onPress={backToLandingAssessmentScreen}>
                            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                                <Image
                                    style={{ width: 7, height: 11, }}
                                    source={Images.header.backArrow}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginLeft: '12%' }]}>Back</Text>
                            </View>
                        </TouchableOpacity>
                        <Image
                            style={{ width: 28, height: 28, marginRight: '2%' }}
                            source={Images.header.coin}
                            resizeMode={'contain'}
                        />
                    </View>

                    <View style={styles.card}>
                        <Image
                            style={{ width: 340, height: 145, }}
                            source={Images.assessment.physics}
                            resizeMode={'contain'}
                        />
                    </View>
                    <View style={{ marginTop: 10 }}>
                        <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.white }]}>Physics Diagnosis Kit</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '2%' }]}>90 Days Course . English</Text>
                        <View style={[Layout.row]}>
                            <Text></Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: '#FFAB48' }]}>224 students </Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}> bought this pack</Text>
                        </View>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.textGray }]}>Launching on May 20, 2022</Text>
                    </View>
                    <View>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '8%' }]}>The Questions in pack umbrella all the Topics & concepts of Physics as per the CUET syllabus.
                            The test has questions varying in levels from Easy to moderate to difficult. Live test will be scheduled online.
                            These tests will be available till 3 months from unlocking the test.
                            1 Mock & 1 Diagnostic is already Live</Text>
                    </View>
                    <View style={styles.textCard}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Highlights</Text>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '2%', marginTop: '2%' }]}>. Complete CUET Syllabus will be covered. </Text>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '2%', marginTop: '2%' }]}>. We will cover Physics </Text>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '2%', marginTop: '2%' }]}>. Scheduled tests will be held.  </Text>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '2%', marginTop: '2%' }]}>.The complete course will be accessible to all the students until the CUET 2024 exams. </Text>
                    </View>
                    <View style={[Layout.row, Layout.justifyContentBetween, { marginTop: '8%' }]}>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Contents</Text>
                        <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>All</Text>
                            <Downarrow name="angle-down" color={'white'} size={20} style={{ marginRight: '2%' }} />
                        </View>
                    </View>
                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray, marginTop: '2%' }]}>2 Diagnostic ∙ 2 Mocks ∙ 1 Live </Text>
                    <View>
                        <View style={{ marginTop: '5%' }}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.DIAGNOSTIC.name}</Text>
                        </View>
                        <View>
                            {buttons.DIAGNOSTIC.buttonDetails.map((ele) =>
                                <View key={ele.id}>
                                    <CommonButton title={ele.title}
                                        subTitle={ele.subTitle}
                                        icon={<Lock name="lock-outline" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                        titleColor={Colors.white}
                                        subTitleColor={Colors.buttonTextColor}
                                    />
                                </View>
                            )}
                        </View>
                        <View style={{ marginTop: '5%' }}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.MOCKS.name}</Text>
                        </View>

                        <View>
                            {buttons.MOCKS.buttonDetails.map((ele) =>
                                <View key={ele.id}>
                                    <CommonButton title={ele.title}
                                        subTitle={ele.subTitle}
                                        icon={<Lock name="lock-outline" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                        titleColor={Colors.white}
                                        subTitleColor={Colors.buttonTextColor}
                                    />
                                </View>
                            )}
                        </View>
                    </View>
                    <View style={{ marginTop: '5%' }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.Frequently_Asked_Question.name}</Text>
                    </View>

                    <View>
                        {buttons.Frequently_Asked_Question.buttonDetails.map((ele) =>
                            <View key={ele.id}>
                                <CommonButton title={ele.title}
                                    subTitle={ele.subTitle}
                                    icon={<Downarrow name="angle-down" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                    titleColor={Colors.white}
                                    subTitleColor={Colors.buttonTextColor}
                                />
                            </View>
                        )}
                    </View>

                    {/* <View style={[styles.arrowView]}>
                        <View style={[Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall,]}>What kind of question will be there?</Text>
                            <TouchableOpacity onPress={toggleExpanded}>
                                {expanded ? <Downarrow name="angle-up" color={'#27D4FA'} size={25} /> : <Downarrow name="angle-down" color={'#27D4FA'} size={25} />}
                            </TouchableOpacity>
                        </View>
                        <View>
                            {expanded ? (
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>The test has questions varying in levels from Easy to moderate to difficult.
                                        Live test will be scheduled online. These tests will be available till 3 months from unlocking the test.
                                        1 Mock & 1 Diagnostic is already Live</Text>
                                </View>
                            ) : null}
                        </View>
                    </View> */}
                    {/* <View style={[styles.arrowView]}>
                        <View style={[Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall,]}>How long is this course?</Text>
                            <TouchableOpacity onPress={toggleExpanded}>
                                {expanded ? <Downarrow name="angle-up" color={'#27D4FA'} size={25} /> : <Downarrow name="angle-down" color={'#27D4FA'} size={25} />}
                            </TouchableOpacity>
                        </View>
                        <View>
                            {expanded ? (
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>The test has questions varying in levels from Easy to moderate to difficult.
                                        Live test will be scheduled online. These tests will be available till 3 months from unlocking the test.
                                        1 Mock & 1 Diagnostic is already Live</Text>
                                </View>
                            ) : null}
                        </View>
                    </View> */}
                    {/* <View style={[styles.arrowView]}>
                        <View style={[Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall,]}>Will there be a report after completion?</Text>
                            <TouchableOpacity onPress={toggleExpanded}>
                                {expanded ? <Downarrow name="angle-up" color={'#27D4FA'} size={25} /> : <Downarrow name="angle-down" color={'#27D4FA'} size={25} />}
                            </TouchableOpacity>
                        </View>
                        <View>
                            {expanded ? (
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>The test has questions varying in levels from Easy to moderate to difficult.
                                        Live test will be scheduled online. These tests will be available till 3 months from unlocking the test.
                                        1 Mock & 1 Diagnostic is already Live</Text>
                                </View>
                            ) : null}
                        </View>
                    </View> */}
                    {/* <View style={[styles.arrowView]}>
                        <View style={[Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightSmall,]}>How long is this course?</Text>
                            <TouchableOpacity onPress={toggleExpanded}>
                                {expanded ? <Downarrow name="angle-up" color={'#27D4FA'} size={25} /> : <Downarrow name="angle-down" color={'#27D4FA'} size={25} />}
                            </TouchableOpacity>
                        </View>
                        <View>
                            {expanded ? (
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>The test has questions varying in levels from Easy to moderate to difficult.
                                        Live test will be scheduled online. These tests will be available till 3 months from unlocking the test.
                                        1 Mock & 1 Diagnostic is already Live</Text>
                                </View>
                            ) : null}
                        </View>
                    </View> */}
                </View>
            </ScrollView>
            <View style={[styles.buttomView, Layout.row, Layout.justifyContentBetween]}>
                <View style={[Layout.row, { marginTop: '3%' }]}>
                    <Image
                        style={{ width: 28, height: 28, marginRight: '2%' }}
                        source={Images.header.coin}
                        resizeMode={'contain'}
                    />
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '3%', marginLeft: '4%' }]}>120</Text>
                </View>

                <TouchableOpacity style={styles.enrollBtn} onPress={goToProductInfositeAfterEnrollScreen}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>ENROLL NOW</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default ProductInfositeBeforeEnrolling

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    card: {
        backgroundColor: '#222230',
        borderRadius: 6,
        // margin: 5,
        width: '100%',
        height: 'auto',
        borderWidth: 1,
        elevation: 2,
        marginTop: 25
    },
    textCard: {
        backgroundColor: '#222230',
        borderRadius: 12,
        // margin: 5,
        width: '100%',
        height: '148',
        borderWidth: 1,
        elevation: 2,
        marginTop: 25,
        padding: 15
    },
    button: {
        borderRadius: 16,
        overflow: 'hidden',
        // alignItems: 'center',
        // justifyContent: 'center',
        backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
        width: '100%',
        height: 67,
        borderWidth: 1,
        paddingTop: '3%',
        paddingLeft: '4%',
        paddingRight: '4%',
        marginTop: '3%'
    },
    btnText: {
        color: 'white',
    },
    image: {
        width: 9,
        height: 12,
        marginLeft: '4%',
        marginTop: '5%'
    },
    arrowView: {
        borderRadius: 16,
        overflow: 'hidden',
        // alignItems: 'center',
        // justifyContent: 'center',
        backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
        width: '100%',
        height: 'auto',
        borderWidth: 1,
        // paddingTop: '3%',
        // paddingLeft: '4%',
        // paddingRight: '4%',
        padding: '4%',
        marginTop: '3%'
    },
    buttomView: {
        backgroundColor: '#1C1827',
        height: 90,
        // borderRadius: 14,
        borderTopRightRadius: 14,
        borderTopLeftRadius: 14,
        borderTopWidth: 2,
        borderTopColor: 'gray',
        // padding: '7%'
        paddingTop: '5%',
        paddingLeft: '5%',
        paddingRight: '5%'
    },
    enrollBtn: {
        backgroundColor: '#27D4FA',
        alignItems: 'center',
        justifyContent: 'center',
        width: '45%',
        height: 45,
        borderRadius: 7
    }
})