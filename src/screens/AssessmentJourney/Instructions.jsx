import { StyleSheet, Text, View, StatusBar, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';

const Instructions = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();


    const backToProductInfositeAfterEnrollmentScreen = () => {
        navigation.navigate('ProductInfositeAfterEnroll')
    }

    const openModal = () => {
        navigation.navigate('CountdownScreen')
    }

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={[{ display: 'flex', flex: 1 }]}>
                <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '4%', }}>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex', paddingBottom: '3%' }]}>
                        <TouchableOpacity onPress={backToProductInfositeAfterEnrollmentScreen}>
                            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                                <Image
                                    style={{ width: 7, height: 11, }}
                                    source={Images.header.backArrow}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginLeft: '10%' }]}>Back</Text>
                            </View>
                        </TouchableOpacity>
                        <Image
                            style={{ width: 28, height: 28, }}
                            source={Images.header.coin}
                            resizeMode={'contain'}
                        />
                    </View>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>2.1 Science  -  Thermodynamics</Text>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray, marginTop: '10%' }]}>GENERAL INSTRUCTIONS</Text>
                    <View style={{ backgroundColor: '#22222D', width: '100%', height: 'auto', padding: 20, paddingTop: 10, borderRadius: 16, marginTop: 10 }}>
                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, { color: Colors.white }]}>Read the instruction carefully before attempting the questions</Text>
                        <View style={{ marginLeft: '2%', marginTop: '4%' }}>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, }]}>1.This assessment consists of 50 questions and 5 sections. </Text>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%' }]}>2.Each of 4 section consists of total of questions reSpectively. </Text>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%' }]}>3.Your clock will be set at the server. The countdown timer at the top right corner of screen will display the remaining time available for you to complete the examination. </Text>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%' }]}>4.Each of 4 section consists of total of questions reSpectively. </Text>
                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '2%' }]}>5.Each of 4 section consists of total of questions reSpectively. </Text>

                        </View>
                    </View>
                </View>
                <View style={[styles.footerContainer,]}>
                    <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={openModal}>
                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular]}>START ASSESSMENT</Text>
                    </TouchableOpacity>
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
        width: '100%',
        height: 45,
        borderRadius: 8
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
        paddingBottom: '8%'
    },
})