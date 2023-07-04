import React, { useState } from 'react';
import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image, ScrollView } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { CommonButton } from '../../theme';

const buttons = {
    CUET: {
        name: 'CUET',
        buttonDetails: [
            { id: 1, title: 'Science' },
            { id: 2, title: 'Commerce' },
            { id: 3, title: 'Humanities' },
            { id: 4, title: 'Compulsary' },
        ]
    },
    CBSE: {
        name: 'CBSE',
        buttonDetails: [
            { id: 5, title: 'Class IX' },
            { id: 6, title: 'Class X' },
        ]
    },
    ICSE: {
        name: 'ICSE',
        buttonDetails: [
            { id: 7, title: 'Class IX' },
            { id: 8, title: 'Class X' },
        ]
    },
    ICSE: {
        name: 'ICSE',
        buttonDetails: [
            { id: 7, title: 'Class IX' },
            { id: 8, title: 'Class X' },
        ]
    },
}

const ChangeYourCategoryBottmsheet = (props) => {

    const { setchangeYourCategoryBottomsheetVisible, changeYourCategoryBottomsheetVisible, text } = props;
    const { Layout, Images, Fonts } = useTheme();

    const handleSlideDown = () => {
        setchangeYourCategoryBottomsheetVisible(false)
    };

    return (
        <View style={styles.container}>
            <Modal
                visible={changeYourCategoryBottomsheetVisible}
                animationType="slide"
                transparent={true}
            // onRequestClose={closeBottomSheet}
            >
                <View style={styles.modalContainer}>
                    {/* Content of the bottom sheet */}
                    <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor }]}>
                        <TouchableOpacity onPress={handleSlideDown} style={{ position: 'absolute', top: '-35', left: "98%" }}>
                            <AntDesign name="close" size={24} color="white" />
                        </TouchableOpacity>
                        <View style={styles.center}>
                            <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                                <AntDesign name="minus" size={24} color="#2F2B3A" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginTop: '5%', paddingBottom: '4%' }}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>{text ? text : 'Change your category'}</Text>
                        </View>
                        <ScrollView contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>{buttons.CUET.name}</Text>
                            {buttons.CUET.buttonDetails.map((ele) =>
                                <View key={ele.id}>
                                    <CommonButton title={ele.title}
                                        // onPress={gotoDropdown}
                                        icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} />}
                                        titleColor={Colors.white}
                                    />
                                </View>
                            )}
                            <View style={{ marginTop: '5%' }}>
                                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>{buttons.CBSE.name}</Text>
                            </View>
                            {buttons.CBSE.buttonDetails.map((ele) =>
                                <View key={ele.id}>
                                    <CommonButton title={ele.title}
                                        subTitle={ele.subtitle}
                                        onPress={() => console.log('category')}
                                        icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                        titleColor={Colors.white}
                                    />
                                </View>
                            )}
                            <View style={{ marginTop: '5%' }}>
                                <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>{buttons.ICSE.name}</Text>
                            </View>
                            <View style={{ paddingBottom: '5%' }}>
                                {buttons.ICSE.buttonDetails.map((ele) =>
                                    <View key={ele.id}>
                                        <CommonButton title={ele.title}
                                            subTitle={ele.subtitle}
                                            onPress={() => console.log('category')}
                                            icon={<AntDesign name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                            titleColor={Colors.white}
                                        />
                                    </View>
                                )}
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    bottomSheetContent: {
        height: '600',
        // borderTopWidth: 1,
        // borderTopColor: Colors.white,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    scrollContentContainer: {
        flexGrow: 1,
        paddingBottom: '5%',
        // backgroundColor: Colors.white
    },
    center: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    slideIndicator: {
        width: 88,
        height: 8,
        backgroundColor: '#2F2B3A',
        borderRadius: 20,
        alignSelf: 'center',
        // marginTop: '3%'
    },
    // line: {
    //     borderBottomWidth: 1,
    //     borderBottomColor: '#fff',
    //     marginVertical: 10,
    //   },
    line: {
        position: 'absolute',
        top: '70%',
        left: 18,
        right: 18,
        borderBottomWidth: 1,
        borderBottomColor: 'white',
    },
    smallBtn: {
        height: 32,
        borderRadius: 9,
        backgroundColor: Colors.buttonBackgroundColor,
        paddingLeft: 20,
        paddingRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default ChangeYourCategoryBottmsheet;