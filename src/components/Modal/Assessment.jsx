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

const Questions = (props) => {
    const { Images, Fonts, Layout } = useTheme();
    const navigation = useNavigation();
    const [selected, setSelected] = React.useState(null);
    const { setModalVisible, modalVisible, } = props;
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [finishAssessmentBottomSheet, setFinishAssessmentBottomSheet] = useState(false);
    const [questionGridBottomSheet, setQuestionGridBottomSheet] = useState(false);
    const [bookmarkAndReportbottomSheet, setbookmarkAndReportBottomSheet] = useState(false);

    const goToInstructionsScreen = () => {
        navigation.navigate('Instructions')
    }

    const handleClick = (value) => {
        setSelected(value);
        // console.log(value)
    };
    const isRadioSelected = (value) => {
        return selected === value;
    };
    const goToNextQuestion = () => {
        let lastQuestionIndex = sampleQuestion.questionsData.length - 1
        if (lastQuestionIndex == currentQuestionIndex) {
            setCurrentQuestionIndex(currentQuestionIndex);
        }
        else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };
    const goToPreviousQuestion = () => {
        if (currentQuestionIndex == 0) {
            setCurrentQuestionIndex(currentQuestionIndex);
        }
        else {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };
    const currentQuestion = sampleQuestion.questionsData[currentQuestionIndex];

    return (
        <Modal visible={modalVisible}>
            <View style={styles.container}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                    <Cross name="close" color={'gray'} size={28} onPress={goToInstructionsScreen} />
                    <View style={[Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.row, { width: '55%', height: 'auto', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 16, padding: 10 }]}>
                        <Timer />
                        <TouchableOpacity style={[styles.finishBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={() => setFinishAssessmentBottomSheet(true)}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>FINISH</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '8%' }]}>Mathematics Mock Test</Text>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                    <TouchableOpacity onPress={() => setQuestionGridBottomSheet(true)}>
                        <View style={[Layout.row]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Section 1 - Question 7/50</Text>
                            <Downarrow name="angle-down" color={'#27D4FA'} size={20} style={{ marginLeft: '3%',top:'-2%' }} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setbookmarkAndReportBottomSheet(true)}>
                        <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
                    </TouchableOpacity>
                </View>
                <View style={[Layout.row, { margin: 12, marginLeft: 0 }]}>
                    <View style={[Layout.alignItemsCenter, { width: '22%', height: '25', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 8, padding: 5, }]}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>+ 2 marks</Text>
                    </View>
                    <View style={[Layout.alignItemsCenter, { width: '22%', height: '25', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 8, padding: 5,marginLeft:'2%' }]}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>- 1 mark</Text>
                    </View>
                </View>
                <ScrollView>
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
                    <View style={[Layout.row, { marginTop: '5%' }]}>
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
                    </View>
                    <FinishAssessmentBottomSheet finishAssessmentBottomSheet={finishAssessmentBottomSheet} setFinishAssessmentBottomSheet={setFinishAssessmentBottomSheet} />
                    <QuestionGridBottomSheet questionGridBottomSheet={questionGridBottomSheet} setQuestionGridBottomSheet={setQuestionGridBottomSheet} />
                    <BookmarkAndReportBottomSheet bookmarkAndReportbottomSheet={bookmarkAndReportbottomSheet} setbookmarkAndReportBottomSheet={setbookmarkAndReportBottomSheet} />
                </ScrollView>

                <View style={styles.footerContainer}>
                    <View style={styles.footer}>
                        <View style={[Layout.row, Layout.justifyContentBetween, styles.footerContainer,]}>
                            <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]} onPress={goToPreviousQuestion}>
                                <AntDesign name="arrowleft" color={'#27D4FA'} size={20} />
                                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.buttonTextColor, marginLeft: '6%' }]}>Previous</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]} onPress={goToNextQuestion}>
                                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.buttonTextColor }]}>Save & Next</Text>
                                <AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginLeft: '6%' }} />
                            </TouchableOpacity>
                        </View>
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
        padding: '4%'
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
    finishBtn: {
        width: '50%',
        height: 32,
        borderRadius: 9
    },
    // footerContainer: {
    //     // position: 'absolute',
    //     bottom: 0,
    //     left: 0,
    //     right: 0,
    // },
    previousAndNextBtn: {
        width: '49%',
        height: 50,
        borderRadius: 9,
        marginTop: '5%',
        justifyContent: 'center',
        alignItems: 'center',
    },




})



