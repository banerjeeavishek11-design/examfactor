import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { Badge } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { ChapterStepper } from '../../components';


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
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                    <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%', paddingBottom: '6%' }]}>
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
                <ScrollView>
                    <View style={{ paddingBottom: '30%', marginTop: '2%' }}>
                        <View style={[Layout.fullWidth, Layout.paddingForCard,Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor,borderRadius: 14 }]}>
                            <ChapterStepper />
                        </View>
                        <View style={[Layout.fullWidth, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, height: '300', borderRadius: 14,marginTop:'4%' }]}>

                        </View>
                    </View>

                </ScrollView>
            </View>
            {/* <View style={{ backgroundColor: '#100C17', padding: '2%', paddingLeft: '1%', paddingRight: '1%', height: 150 }}>
                <View style={[Layout.row, Layout.justifyContentBetween]}>
                    <TouchableOpacity
                        style={[
                            styles.previousAndNextBtn,
                            Layout.alignItemsCenter,
                            Layout.row,
                            Layout.justifyContentCenter,
                            { backgroundColor: Colors.CardBackgroundColor }
                        ]}
                    >
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white, marginLeft: '6%' }]}>Save & mark for review</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.previousAndNextBtn,
                            Layout.alignItemsCenter,
                            Layout.row,
                            Layout.justifyContentCenter,
                            { backgroundColor: Colors.CardBackgroundColor }
                        ]}
                    >
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}>Mark for review & next</Text>
                    </TouchableOpacity>
                </View>
            </View> */}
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
    previousAndNextBtn: {
        width: '49%',
        height: 48,
        borderRadius: 9,
        marginTop: '2%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})