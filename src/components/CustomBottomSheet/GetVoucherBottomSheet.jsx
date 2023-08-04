import React, { useState } from 'react';
import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, TextInput } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const GatVoucherBottomSheet = (props) => {
    const { setGetVoucherBottomSheetVisible, getVoucherBottomSheetVisible } = props;
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();

    const handleSlideDown = () => {
        setGetVoucherBottomSheetVisible(false)
    };

    return (
        <View style={styles.container}>
            <Modal
                visible={getVoucherBottomSheetVisible}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.modalContainer}>

                    <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor, }]}>
                        <TouchableOpacity onPress={handleSlideDown} style={{ position: 'absolute', top: '-35', left: "98%" }}>
                            <AntDesign name="close" size={24} color="white" />
                        </TouchableOpacity>
                        <View style={styles.center}>
                            <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                                <AntDesign name="minus" size={24} color="#2F2B3A" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginTop: '5%' }}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Enter your email ID to get the Amazon Voucher worth Rs. 150</Text>
                        </View>
                        <View>
                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 12, marginTop: '5%' }]}>
                                <TextInput
                                    style={[
                                        Layout.fullWidth,
                                        Layout.justifyContentCenter,
                                        Fonts.textCenter,
                                        Fonts.fontSizeExtraSmall,
                                        {
                                            color: Colors.inputFieldTextColor,
                                            textAlign: 'left',
                                            paddingLeft: '0%',
                                            top: '.6%'
                                        },
                                    ]}
                                    placeholder="Email*"
                                    placeholderTextColor="#94939B"
                                // value={email}
                                // onChangeText={handleEmailChange}
                                />
                            </View>
                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 12, marginTop: '5%' }]}>
                                <TextInput
                                    style={[
                                        Layout.fullWidth,
                                        Layout.justifyContentCenter,
                                        Fonts.textCenter,
                                        Fonts.fontSizeExtraSmall,
                                        {
                                            color: Colors.inputFieldTextColor,
                                            textAlign: 'left',
                                            paddingLeft: '0%',
                                            top: '.6%'
                                        },
                                    ]}
                                    placeholder="Delivery address*"
                                    placeholderTextColor="#94939B"
                                // value={email}
                                // onChangeText={handleEmailChange}
                                />
                            </View>
                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 12, marginTop: '5%' }]}>
                                <TextInput
                                    style={[
                                        Layout.fullWidth,
                                        Layout.justifyContentCenter,
                                        Fonts.textCenter,
                                        Fonts.fontSizeExtraSmall,
                                        {
                                            color: Colors.inputFieldTextColor,
                                            textAlign: 'left',
                                            paddingLeft: '0%',
                                            top: '.6%',
                                            height:100
                                        },
                                    ]}
                                    placeholder="Please help us with write your valuable feedback for our app*"
                                    placeholderTextColor="#94939B"
                                    multiline={true}
                                // value={email}
                                // onChangeText={handleEmailChange}
                                />
                            </View>
                        </View>

                        <View style={{ marginTop: '10%', marginBottom: '10%' }}>
                            <TouchableOpacity style={[styles.button]} onPress={()=>navigation.navigate('Category')}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>GET VOUCHER</Text>
                            </TouchableOpacity>
                        </View>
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
        height: 450,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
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
    },
    line: {
        position: 'absolute',
        top: '70%',
        left: 18,
        right: 18,
        borderBottomWidth: 1,
        borderBottomColor: 'white',
    },
    button: {
        backgroundColor: Colors.buttonBackgroundColor,
        padding: 10,
        paddingTop: '11',
        borderRadius: 9,
        alignItems: 'center',
        // height:48
    },
    inputField: {
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
    },
});

export default GatVoucherBottomSheet;