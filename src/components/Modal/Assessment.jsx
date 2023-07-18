import { StyleSheet, Text, View, TouchableOpacity, Image, TextInput, Modal } from 'react-native'
import React, { useState } from 'react'
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables'
import { useNavigation } from '@react-navigation/native';
import { sampleQuestion } from './SampleQuestions';
import Timer from '../Timer/Timer';
import Cross from 'react-native-vector-icons/AntDesign';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';
import Flag from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native-gesture-handler';
import FinishAssessmentBottomSheet from '../CustomBottomSheet/FinishAssessmentBottomSheet';
import QuestionGridBottomSheet from '../CustomBottomSheet/QuestionGridBottomSheet';
import BookmarkAndReportBottomSheet from '../CustomBottomSheet/BookmarkAndReportBottomSheet';
import { useSelector } from 'react-redux';


const Questions = (props) => {
    const { Images, Fonts, Layout } = useTheme();
    const navigation = useNavigation();
    const [selected, setSelected] = React.useState(null);
    const { modalVisible } = props;
    const getAssessmentDataFromReduxForAssessment = useSelector((state) => state.assessmentData.assessmentsDataContainer)
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] = useState(false);
    const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
    const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);
    const [saveMarkReview, setSaveMarkReview] = useState(false);
    const [markReviewNext, setMarkReviewNext] = useState(false);
    const [clearResponse, setClearResponse] = useState(false);
    const [saveNext, setSaveNext] = useState(false);


    const getAssessMentData = getAssessmentDataFromReduxForAssessment.map((ele) => ele.assessmentName)

    const goToInstructionsScreen = () => {
        navigation.goBack()
    }

    const handleClick = (value) => {
        setSelected(value);
        // console.log(value)
    };
    const isRadioSelected = (value) => {
        return selected === value;
    };

    // const goToNextQuestion = () => {
    //     let lastQuestionIndex = sampleQuestion.questionsData.length - 1
    //     if (lastQuestionIndex == currentQuestionIndex) {
    //         setCurrentQuestionIndex(currentQuestionIndex);
    //     }
    //     else {
    //         setCurrentQuestionIndex(currentQuestionIndex + 1);
    //     }
    // };
    // const goToPreviousQuestion = () => {
    //     if (currentQuestionIndex == 0) {
    //         setCurrentQuestionIndex(currentQuestionIndex);
    //     }
    //     else {
    //         setCurrentQuestionIndex(currentQuestionIndex - 1);
    //     }
    // };
    const currentQuestion = sampleQuestion.questionsData[currentQuestionIndex];


    const handleSaveMarkReview = () => {
        setSaveMarkReview(true);
        setMarkReviewNext(false);
        setClearResponse(false);
        setSaveNext(false);
    };

    const handleMarkReviewNext = () => {
        setSaveMarkReview(false);
        setMarkReviewNext(true);
        setClearResponse(false);
        setSaveNext(false);
    };

    // const handleClearResponse = () => {
    //     setSaveMarkReview(false);
    //     setMarkReviewNext(false);
    //     setClearResponse(true);
    //     setSaveNext(false);
    // };

    const goToNextQuestion = () => {
        setSaveMarkReview(false);
        setMarkReviewNext(false);
        setClearResponse(false);
        setSaveNext(true);
        let lastQuestionIndex = sampleQuestion.questionsData.length - 1
        if (lastQuestionIndex == currentQuestionIndex) {
            setCurrentQuestionIndex(currentQuestionIndex);
        }
        else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };


    return (
        <Modal visible={modalVisible}>
            <View style={styles.container}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { paddingBottom: 0 }]}>
                    <Cross name="close" color={'gray'} size={28} onPress={goToInstructionsScreen} />
                    <View style={[Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.row, { width: '55%', height: 'auto', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 16, padding: 10 }]}>
                        <Timer />
                        <View>
                            <TouchableOpacity style={[styles.button,]} onPress={() => setFinishAssessmentBottomSheet(true)}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>FINISH</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, Layout.paddingForFullScreen, { color: Colors.white, marginTop: '8%', paddingTop: 0, paddingBottom: 0 }]}>Mathematics Mock Test</Text>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { marginTop: '5%', paddingTop: 0, paddingBottom: 0 }]}>
                    <TouchableOpacity onPress={() => setQuestionGridBottomSheet(true)}>
                        <View style={[Layout.row]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Section 1 - Question 7/50</Text>
                            <Downarrow name="angle-down" color={'#27D4FA'} size={20} style={{ marginLeft: '3%', top: '0%' }} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setbookmarkAndReportBottomSheet(true)}>
                        <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
                    </TouchableOpacity>
                </View>
                <View style={[Layout.row, Layout.paddingForFullScreen, { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 }]}>
                    <View style={[Layout.alignItemsCenter, { width: '22%', height: '25', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 8, padding: 5, }]}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>+ 2 marks</Text>
                    </View>
                    <View style={[Layout.alignItemsCenter, { width: '22%', height: '25', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 8, padding: 5, marginLeft: '2%' }]}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>- 1 mark</Text>
                    </View>
                </View>
                <ScrollView style={[Layout.paddingForFullScreen, { paddingTop: 0, paddingBottom: 10 }]}>
                    {currentQuestion.questionContents.map((ele) => (
                        <Text key={ele} style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%', marginBottom: '3%' }]}>{ele.data}</Text>
                    ))}
                    {currentQuestion.answerChoices.map((item, index) => (
                        <TouchableOpacity key={item.id} onPress={() => handleClick(item.answerChoiceContents[0].data)}>
                            <View style={[styles.SectionStyle,
                            { borderColor: isRadioSelected(item.answerChoiceContents[0].data) ? '#27D4FA' : "1px solid rgba(255, 255, 255, 0.2);" },]}>
                                <View style={[Layout.row]}>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, flex: 1, marginLeft: '5%' }]}>{index === 0 ? 'A' : index === 1 ? 'B' : index === 2 ? 'C' : 'D'} </Text>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, flex: 10 }]}>{item.answerChoiceContents[0].data}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                    {/* <View style={[Layout.row, { marginTop: '5%' }]}>
                        <TouchableOpacity>
                            <View style={[{ display: 'flex' }, Layout.row, Layout.alignItemsCenter,]}>
                                <Flag name="flag" color={'#FFFFFF'} size={22} />
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '8%' }]}>Mark for review</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleClick('')}>
                            <View style={[Layout.row]}>
                                <Image
                                    style={{ width: 25, height: 18, }}
                                    source={Images.assessment.clearResponse}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.textGray, marginLeft: '6%' }]}>Clear response</Text>
                            </View>
                        </TouchableOpacity>
                    </View> */}
                    <FinishAssessmentBottomSheet finishAssessmentBottomSheet={finishAssessmentBottomSheet} setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet} />
                    <QuestionGridBottomSheet questionGridBottomSheet={questionGridBottomSheet} setQuestionGridBottomSheet={setQuestionGridBottomSheet} />
                    <BookmarkAndReportBottomSheet bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet} setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet} />
                </ScrollView>

                {/* <View style={[{ backgroundColor: '#100C17', padding: '2%', paddingLeft: '1%', paddingRight: '1%', height: '160' }]}>
                    <View style={[Layout.row, Layout.justifyContentBetween,]}>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginLeft: '6%' }]}>Save & mark for review</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white }]}>Mark for review & next</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={[Layout.row, Layout.justifyContentBetween,]}>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]} onPress={() => handleClick('')}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { marginLeft: '6%', color: Colors.white }]}>Clear Response</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={goToNextQuestion}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.black }]}>Save & Next</Text>
                        </TouchableOpacity>
                    </View>
                </View> */}

                <View style={{ backgroundColor: '#100C17', padding: '2%', paddingLeft: '1%', paddingRight: '1%', height: 160 }}>
                    <View style={[Layout.row, Layout.justifyContentBetween]}>
                        <TouchableOpacity
                            style={[
                                styles.previousAndNextBtn,
                                Layout.alignItemsCenter,
                                Layout.row,
                                Layout.justifyContentCenter,
                                { backgroundColor: saveMarkReview ? Colors.buttonBackgroundColor : Colors.CardBackgroundColor }
                            ]}
                            onPress={handleSaveMarkReview}
                        >
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: saveMarkReview ? Colors.black : Colors.white, marginLeft: '6%' }]}>Save & mark for review</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.previousAndNextBtn,
                                Layout.alignItemsCenter,
                                Layout.row,
                                Layout.justifyContentCenter,
                                { backgroundColor: markReviewNext ? Colors.buttonBackgroundColor : Colors.CardBackgroundColor }
                            ]}
                            onPress={handleMarkReviewNext}
                        >
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: markReviewNext ? Colors.black : Colors.white }]}>Mark for review & next</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={[Layout.row, Layout.justifyContentBetween]}>
                        <TouchableOpacity
                            style={[
                                styles.previousAndNextBtn,
                                Layout.alignItemsCenter,
                                Layout.row,
                                Layout.justifyContentCenter,
                                { backgroundColor: clearResponse ? Colors.buttonBackgroundColor : Colors.CardBackgroundColor }
                            ]}
                            onPress={() => handleClick('')}
                        >
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { marginLeft: '6%', color: clearResponse ? Colors.black : Colors.white }]}>Clear Response</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.previousAndNextBtn,
                                Layout.alignItemsCenter,
                                Layout.row,
                                Layout.justifyContentCenter,
                                { backgroundColor: saveNext ? Colors.buttonBackgroundColor : Colors.CardBackgroundColor }
                            ]}
                            onPress={goToNextQuestion}
                        >
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: saveNext ? Colors.black : Colors.white }]}>Save & Next</Text>
                        </TouchableOpacity>
                    </View>
                </View>


            </View>
        </Modal>
    )
}
export default Questions

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: Colors.screenBackgroundColor,
        // padding: '4%'
    },
    header: {
        height: 50,
        backgroundColor: 'lightblue',
        justifyContent: 'center',
        alignItems: 'center',
    },

    contentText: {
        fontSize: 16,
    },

    SectionStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        width: '100%',
        height: 50,
        borderRadius: 10,
        margin: 6,
        marginLeft: 0
    },
    ImageStyle: {
        padding: 10,
        margin: 5,
        height: 25,
        width: 25,
        resizeMode: 'stretch',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#F26D0C',
        padding: "10%",
        borderRadius: 5,
        left: '10%'
    },
    touchablebutton: {
        alignItems: 'center',
        backgroundColor: '#DDDDDD',
        padding: 10,
    },
    button: {
        backgroundColor: Colors.buttonBackgroundColor,
        padding: 5,
        paddingTop: '7',
        borderRadius: 9,
        paddingLeft: 25,
        paddingRight: 25,
        alignItems: 'center',
    },
    previousAndNextBtn: {
        width: '49%',
        height: 48,
        borderRadius: 9,
        marginTop: '2%',
        justifyContent: 'center',
        alignItems: 'center',
    },




})



