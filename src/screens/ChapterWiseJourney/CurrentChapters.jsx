import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { Badge } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import {CurrentChapterWiseStepper } from '../../components';

let buttonId;

const CurrentChapters = () => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const navigation = useNavigation();
    const [coinCount, setCoinCount] = useState(200);
    const [chapteData, setChapterData] = useState([])


    const [buttons, setButtons] = useState([
        { id: 1, text: 'All Areas', active: true },
        { id: 2, text: 'Weak Areas', active: false },
        { id: 3, text: 'Strong Areas', active: false },
        { id: 4, text: 'Chemistry', active: false },
        { id: 5, text: 'Chemistry', active: false },
    ]);

    const data = [
        { id: 1, chapterName: 'Introduction to Electric Field', completedStatus: 1 },
        { id: 2, chapterName: 'Drift of electrons & origin of resistance', observation: 'strong', completedStatus: 1 },
        { id: 3, chapterName: 'Electric current and voltage', observation: 'strong', completedStatus: 1 },
        { id: 4, chapterName: 'Resistivity, and Ohms law', completedStatus: 1, observation: 'weak' },
        { id: 5, chapterName: 'Electric power and DC circuits', completedStatus: 1, observation: 'weak' },
        { id: 6, chapterName: 'Combination of cells', completedStatus: 0, observation: 'weak' },
        { id: 7, chapterName: 'Resistivity, and Ohms law', completedStatus: 0, observation: 'strong' },
        { id: 8, chapterName: 'Combination of cells', completedStatus: 0, observation: 'strong', },
    ]

    useEffect(() => {
        handleButtonPress(1)
    }, [])

    const goToCoinScreen = () => {
        navigation.navigate('Coins');
    };

    const handleButtonPress = (id) => {
        setButtons(buttons.map((item) => ({
            ...item,
            active: item.id === id,
        })))
        if (id == 1) {
            setChapterData(data)
        }
        else if (id == 2) {
            setChapterData(data.filter((ele) => ele.observation === 'weak'))
        }
        else if (id == 3) {
            setChapterData(data.filter((ele) => ele.observation === 'strong'))
        }
        buttonId = id
        console.log(buttonId)
    };

    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen]}>
                <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display,]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', }]}>
                            <Image
                                style={{ width: 7, height: 11, top: -1, tintColor: Colors.streakTextColor }}
                                source={Images.header.backArrow}
                                resizeMode={'contain'}
                            />
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '3%' }]}>C1: Electric Current</Text>
                        </View>
                    </TouchableOpacity>
                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
                        <TouchableOpacity onPress={goToCoinScreen}>
                            <View>
                                <Image
                                    style={{ width: 28, height: 28, marginTop: '20%' }}
                                    source={Images.header.coin}
                                    resizeMode={'contain'}
                                />
                                <Badge
                                    style={{ position: 'absolute', top: -1, height: '17', width: '27', right: 0, backgroundColor: '#E53777', fontSize: 12, fontWeight: '600', }}
                                    visible={coinCount > 0}
                                    size={17}
                                >
                                    {coinCount}
                                </Badge>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} >
                    <View style={[Layout.row, { marginTop: '2%', marginBottom: '0%', paddingBottom: '1%' }]}>
                        {buttons.map((button) => (
                            <TouchableOpacity
                                key={button.id}
                                style={[
                                    styles.button,
                                    button.active && styles.activeButton,
                                ]}
                                onPress={() => handleButtonPress(button.id)}
                            >
                                <Text
                                    style={[
                                        styles.buttonText,
                                        button.active && styles.activeButtonText,
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge
                                    ]}
                                >
                                    {button.text}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </View>

            <ScrollView contentContainerStyle={[Layout.paddingForFullScreen, { paddingTop: '0%' }]}>
                <CurrentChapterWiseStepper data={chapteData} />
            </ScrollView>
            <View style={[styles.buttomView, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>Estimated test time: 45 mins 30 secs</Text>
                <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={() => navigation.navigate('ChapterWiseJourneyInstructions')}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>START PRACTICE</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default CurrentChapters

const styles = StyleSheet.create({
    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: Colors.CardBackgroundColor,
        paddingLeft: 22,
        paddingRight: 22,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        marginLeft: 0,
        marginTop: 0,
        borderWidth: 1,
        borderColor: Colors.CardBackgroundColor,
    },
    activeButton: {
        borderColor: Colors.buttonBorderColor,
    },
    buttonText: {
        color: Colors.white,
        opacity: Opacity.opacity
    },
    activeButtonText: {
        color: Colors.buttonBorderColor,
    },
    divider: {
        height: 1,
        backgroundColor: '#0B0B18',
    },
    buttomView: {
        height: 110,
        borderTopWidth: 1,
        padding: '4%',
    },
    enrollBtn: {
        height: 48,
        borderRadius: 7,
        backgroundColor: Colors.buttonBackgroundColor,
        paddingLeft: 20,
        paddingRight: 20,
        marginTop: 10,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%'

    },
})