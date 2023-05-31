import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables'
import Cross from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import Timer from '../Timer/Timer';
import Downarrow from 'react-native-vector-icons/FontAwesome';
import Tripledot from 'react-native-vector-icons/Entypo';

const Assessment = (props) => {
    const { Images, Layout, Fonts } = useTheme();
    const { setModalVisible, modalVisible } = props;
    const navigation = useNavigation()

    const goToInstructionsScreen = () => {
        navigation.navigate('Instructions')
    }

    return (
        <Modal visible={modalVisible} >
            <View style={styles.container}>
                <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '4%', paddingBottom: '15%' }}>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                        <Cross name="close" color={'gray'} size={28} onPress={goToInstructionsScreen} />
                        <View style={[Layout.alignItemsCenter, Layout.justifyContentBetween, Layout.row, { width: '55%', height: 'auto', backgroundColor: Colors.categoryScreenbuttonBackgroundColor, borderRadius: 16, padding: 10 }]}>
                            <Timer />
                            <TouchableOpacity style={[styles.enrollBtn, Layout.alignItemsCenter, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge]}>FINISH</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginTop: '8%' }]}>Mathematics Mock Test</Text>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                        <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightRegular, { color: '#27D4FA' }]}>Section 1 - Question 7/50</Text>
                            <Downarrow name="angle-down" color={'#27D4FA'} size={20} style={{ marginLeft: '2%' }} />
                        </View>
                        <View>
                            <Tripledot name="dots-three-vertical" color={'#FFFFFF'} size={20} />
                        </View>
                    </View>
                </View>
            </View>
            <View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
        // backgroundColor:'lightblue',
        width: '100%'
    },
    enrollBtn: {
        width: '50%',
        height: 32,
        borderRadius: 9
    },
});

export default Assessment;
