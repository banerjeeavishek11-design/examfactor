// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ProductInfositeAfterEnrolling = () => {
//     return (
//         <View>
//             <Text>ProductInfositeAfterEnrolling</Text>
//         </View>
//     )
// }

// export default ProductInfositeAfterEnrolling

// const styles = StyleSheet.create({})


import { StyleSheet, Text, View, Image, StatusBar, TouchableOpacity, Button } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useRoute } from '@react-navigation/native';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import Rightarrow from 'react-native-vector-icons/Ionicons';
import { ScrollView } from 'react-native-gesture-handler';


const ProductInfositeBeforeEnrolling = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();
    const route = useRoute();
    // const { text } = route.params;
    const [buttons, setButtons] = useState([
        { id: 1, text: 'To do', active: true },
        { id: 2, text: 'Completed', active: false },
        { id: 3, text: 'In evaluation', active: false },
    ]);

    const backToLandingAssessmentScreen = () => {
        navigation.navigate('LandingAssessment')
    }
    const handleButtonClick = (buttonId) => {
        // Update the active state of buttons
        const updatedButtons = buttons.map((button) => {
            if (button.id === buttonId) {
                return { ...button, active: true };
            } else {
                return { ...button, active: false };
            }
        });
        setButtons(updatedButtons);
    };


    const goToInstructionsScreen = () => {
        navigation.navigate('Instructions')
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
                    <View style={[Layout.row, { marginTop: '4%' }]}>
                        {buttons.map((button) => (
                            <TouchableOpacity
                                key={button.id}
                                onPress={() => handleButtonClick(button.id)}
                                style={[styles.TabButton, {
                                    padding: 10,
                                    borderWidth: 1,
                                    borderColor: button.active ? '#27D4FA' : 'black',
                                }]}
                            >
                                <Text style={{ color: button.active ? '#27D4FA' : 'white' }}>
                                    {button.text}
                                </Text>
                            </TouchableOpacity>
                        )
                        )}
                    </View>
                    <View>
                        <View style={{ marginTop: '5%' }}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>DIAGNOSTIC</Text>
                        </View>
                        <View>
                            <TouchableOpacity style={[styles.button]} onPress={goToInstructionsScreen}>
                                <View style={[Layout.row, Layout.justifyContentBetween]}>
                                    <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Science  -  Thermodynamics</Text>
                                    <Rightarrow name="arrow-forward" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />
                                </View>
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray, }]}>20 Questions •  30 mins</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.button]}>
                                <View style={[Layout.row, Layout.justifyContentBetween]}>
                                    <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Physics  -  Magnetism</Text>
                                    <Rightarrow name="arrow-forward" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />
                                </View>
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray, }]}>20 Questions •  30 mins</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginTop: '5%' }}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>MOCKS</Text>
                        </View>
                        <View>
                            <TouchableOpacity style={[styles.button]}>
                                <View style={[Layout.row, Layout.justifyContentBetween]}>
                                    <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Conductors and insulators</Text>
                                    <Rightarrow name="arrow-forward" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />
                                </View>
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: '#FFAB48' }]}>Going live on June 22, 2023</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.button]}>
                                <View style={[Layout.row, Layout.justifyContentBetween]}>
                                    <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Electric potential</Text>
                                    <Rightarrow name="arrow-forward" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />
                                </View>
                                <View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: '#FFAB48' }]}>Going live on June 22, 2023</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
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
    },
    TabButton: {
        height: 42,
        borderRadius: 12,
        backgroundColor: '#22222F',
        paddingLeft: 22,
        paddingRight: 22,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 15,
        marginTop: 0,
        marginLeft: 0,
        marginBottom: 0,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        borderColor: '#27D4FA',
    },
    buttonText: {
        color: '#94939B',
    },
    activeButtonText: {
        color: '#27D4FA',
    },
})