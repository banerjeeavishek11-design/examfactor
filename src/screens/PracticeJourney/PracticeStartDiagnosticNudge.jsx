import { StyleSheet, Text, View, StatusBar, Image, ScrollView } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState } from 'react'
import { useTheme } from '../../hooks';
import { Circularprogressbar, ChapterStepper } from '../../components';
import { Colors } from '../../theme/Variables'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Divider } from 'react-native-paper';

const PracticeStartDiagnosticNudge = ({ navigation }) => {
    const progress = 10;
    const { Layout, Images, Fonts } = useTheme();
    const [buttons, setButtons] = useState([
        { id: 1, text: 'All', active: true },
        { id: 2, text: 'Bundle', active: false },
        { id: 3, text: 'Physics', active: false },
        { id: 4, text: 'Mathematics', active: false },
        { id: 5, text: 'Chemistry', active: false },
    ]);
    const [activeButton, setActiveButton] = useState("button1");

    const handleButtonPress = (id) => {
        setButtons((prevButtons) =>
            prevButtons.map((button) => ({
                ...button,
                active: button.id === id,
            }))
        );
    };

    const handleButtonClick = (buttonName) => {
        setActiveButton(buttonName);
    };

    return (
        <View>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={{ backgroundColor: '#0D0D1B' }}>
                <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '5%', paddingBottom: "5%" }}>
                    <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display,]}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', }]}>
                                <Image
                                    style={{ width: 7, height: 11, top: -1, tintColor: Colors.streakTextColor }}
                                    source={Images.header.backArrow}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '7%' }]}>NEO Journey</Text>
                            </View>
                        </TouchableOpacity>
                        <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
                            <Image
                                style={{ width: 28, height: 28, marginRight: '5%' }}
                                source={Images.header.coin}
                                resizeMode={'contain'}
                            />
                            <TouchableOpacity>
                                <Image
                                    style={{ width: 23, height: 23, }}
                                    source={Images.header.user}
                                    resizeMode={'contain'}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                        <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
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
                    <View style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween]}>
                        <TouchableOpacity style={{ flex: 1 }}>
                            <AntDesign name="arrowleft" color={'#27D4FA'} size={20} />
                        </TouchableOpacity>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Unit 1: Electrostatics</Text>
                        <TouchableOpacity style={{}}>
                            <AntDesign name="arrowright" color={'#27D4FA'} size={20} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <ScrollView style={{ backgroundColor: '#000312FF', }}>
                <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '5%', paddingBottom: "50%", }}>
                    <View style={styles.subjectCard}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '4%' }]}>
                            <View style={{ width: '65%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontSizeLarge, { color: Colors.white }]}>Ch 1: Electric Flux</Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontSizeSmall, { color: Colors.textGray, marginTop: '3%' }]}>Heating effect of electric current and its applications</Text>
                            </View>
                            <View>
                                <Circularprogressbar progress={progress} />
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween, { padding: '4%' }]}>
                            <View>
                                <TouchableOpacity>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor }]}>START YOUR JOURNEY</Text>
                                </TouchableOpacity>
                            </View>
                            <View>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightTiny, { color: Colors.white, textAlign: 'right' }]}>10/10</Text>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray, textAlign: 'right', }]}>attempts remaining</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.unitProgressCard}>
                        <View style={[Layout.row, Layout.alignItemsCenter, Layout.justifyContentBetween,]}>
                            <View>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>Unit Progress</Text>
                                {activeButton === 'button1' ? (
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>Journey View</Text>
                                ) : (<Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.textGray }]}>List View</Text>)}
                            </View>
                            <View style={[Layout.row]}>
                                <TouchableOpacity
                                    onPress={() => handleButtonClick('button1')}
                                    style={[
                                        styles.button1,
                                        activeButton === 'button1' && styles.activeButton1,
                                    ]}
                                >
                                    <Image
                                        source={Images.practiceJourney.roadStepper}
                                        style={[
                                            styles.buttonImage,
                                            { width: 25, height: 25, },
                                            activeButton === 'button1' && { tintColor: '#27D4FA' },
                                        ]}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleButtonClick('button2')}
                                    style={[
                                        styles.button1,
                                        activeButton === 'button2' && styles.activeButton1,
                                    ]}
                                >
                                    <Image
                                        source={Images.practiceJourney.menuStepper}
                                        style={[
                                            styles.buttonImage,
                                            { width: 25, height: 25, },
                                            activeButton === 'button2' && { tintColor: '#27D4FA' },
                                        ]}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View>
                            {activeButton === 'button1' && <Text style={{ color: 'white' }}>Content 1</Text>}
                            {activeButton === 'button2' &&
                                <View>
                                    <ChapterStepper />
                                </View>
                            }
                        </View>
                    </View>
                    <View style={styles.unitProgressCard}>

                    </View>

                </View>
            </ScrollView>
        </View >
    )
}

export default PracticeStartDiagnosticNudge

const styles = StyleSheet.create({
    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: '#22222F',
        paddingLeft: 22,
        paddingRight: 22,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        marginLeft: 0,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        borderColor: '#27D4FA',
    },
    buttonText: {
        color: '#96A7AF',
    },
    activeButtonText: {
        color: '#27D4FA',
    },
    subjectCard: {
        width: '100%',
        height: '185',
        backgroundColor: Colors.CardBackgroundColor,
        borderRadius: 14,
        paddingBottom: '20%'
    },
    divider: {
        height: 1,
        backgroundColor: '#0B0B18',
    },
    unitProgressCard: {
        width: '100%',
        height: 'auto',
        backgroundColor: Colors.CardBackgroundColor,
        borderRadius: 14,
        marginTop: '3%',
        padding: '4%'
    },

    button1: {
        borderColor: 'lightgray',
        width: 50,
        height: 50,
        borderWidth: 1,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    activeButton1: {
        borderColor: '#27D4FA',
    },

})