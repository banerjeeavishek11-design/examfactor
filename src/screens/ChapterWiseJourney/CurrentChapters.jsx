import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { Badge } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { UnitProgressChapterStepper, CurrentChapterWiseStepper } from '../../components';


const CurrentChapters = () => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const navigation = useNavigation();
    const [coinCount, setCoinCount] = useState(200);
    const [buttons, setButtons] = useState([
        { id: 3, text: 'All Areas', active: true },
        { id: 4, text: 'Weak Areas', active: false },
        { id: 5, text: 'Strong Areas', active: false },
        { id: 6, text: 'Chemistry', active: false },
        { id: 7, text: 'Chemistry', active: false },
    ]);

    const goToCoinScreen = () => {
        navigation.navigate('Coins');
    };

    const handleButtonPress = (id) => {
        setButtons((prevButtons) =>
            prevButtons.map((button) => ({
                ...button,
                active: button.id === id,
            }))
        );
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
                {/* <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, paddingTop: 0, borderRadius: 14 }]}> */}
                    <CurrentChapterWiseStepper />
                {/* </View> */}
            </ScrollView>

            <View style={[styles.buttomView, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, opacity: Opacity.opacity }]}>Estimated test time: 45 mins 30 secs</Text>
                <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} >
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>START JOURNEY</Text>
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