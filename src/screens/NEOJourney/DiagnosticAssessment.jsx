import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, Opacity } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { Timer } from '../../components';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';

const DiagnosticAssessment = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const [selected, setSelected] = useState(null);

    const handleClick = () => {
        setSelected();
    };

    const isRadioSelected = () => {

    };


    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen,]}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { paddingBottom: 0 }]}>
                    <AntDesign name="close" color={'gray'} size={28} onPress={() => navigation.goBack()} />
                    <View style={[Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.row, { width: '55%', height: 'auto', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 16, padding: 10 }]}>
                        <Timer />
                        <View>
                            <TouchableOpacity style={[styles.button,]} >
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>FINISH</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '6%' }]}>C1: Electric Flux</Text>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '2%', paddingTop: 0, paddingBottom: 0 }]}>
                    <TouchableOpacity>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: Colors.white }]}>Question 1</Text>
                    </TouchableOpacity>
                    <TouchableOpacity >
                        <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>A block of mass 2 kg is moving with a speed of 5 m/s on a frictionless surface. It collides with a stationary block of mass 3 kg. After the collision, the two blocks stick together. What is their common velocity after the collision?</Text>
                </View>
                <View>
                    <TouchableOpacity onPress={() => handleClick()} style={{ marginTop: '3%' }}>
                        <View style={[styles.SectionStyle,
                        { borderColor: isRadioSelected() ? '#27D4FA' : "1px solid rgba(255, 255, 255, 0.2);" },]}>
                            <View style={[Layout.row]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, flex: 1, marginLeft: '5%' }]}>A</Text>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, flex: 10 }]}>Data</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={[Layout.row, { margin: 12, marginLeft: 0, paddingTop: 0, paddingBottom: 0 }]}>
                    <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter]}>
                        <Image
                            style={{ width: 15, height: 15, top: -1, tintColor: Colors.streakTextColor }}
                            source={Images.assessment.viewInstructions}
                            resizeMode={'contain'}
                        />
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightTiny, { color: Colors.white,marginLeft:'8%' }]}>View Solution</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[Layout.row, Layout.alignItemsCenter, { marginLeft: '6%' }]}>
                        <Image
                            style={{ width: 17, height: 15, top: -1, tintColor: Colors.streakTextColor }}
                            source={Images.assessment.clearResponse}
                            resizeMode={'contain'}
                        />
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightTiny, { color: Colors.white,marginLeft:'8%' }]}>Clear response</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default DiagnosticAssessment

const styles = StyleSheet.create({
    button: {
        backgroundColor: Colors.buttonBackgroundColor,
        padding: 5,
        paddingTop: '7',
        borderRadius: 9,
        paddingLeft: 25,
        paddingRight: 25,
        alignItems: 'center',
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
})