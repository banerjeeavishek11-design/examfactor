import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
const Header = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const [buttons, setButtons] = useState([
        { id: 1, text: 'All', active: true  },
        { id: 2, text: 'Bundle', active: false },
        { id: 3, text: 'Physics', active: false },
        { id: 4, text: 'Mathematics', active: false },
        { id: 5, text: 'Chemistry', active: false },
    ]);


    const handleOpenDrawer = () => {
        navigation.dispatch(DrawerActions.openDrawer());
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
        <View style={{ paddingBottom: '3%', marginLeft: '4%', marginRight: '4%' }}>
            <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display,]}>
                <View style={[Layout.row]}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.white }]}>CUET Science</Text>
                    <Image
                        style={{ width: 12, height: 8, marginTop: '6%', marginLeft: '5%' }}
                        source={Images.loginScreenImage.dropdown}
                        resizeMode={'contain'}
                    />
                </View>

                <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display, { marginTop: '6%' }]}>
                    <Image
                        style={{ marginRight: '3%', width: 28, height: 28 }}
                        source={Images.header.coin}
                        resizeMode={'contain'}
                    />
                    <TouchableOpacity onPress={handleOpenDrawer}>
                        <Image
                            style={{ width: 23, height: 23 }}
                            source={Images.header.user}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                <View style={[Layout.row]}>
                    {/* <TouchableOpacity style={[styles.button]}>
                        <Text style={[{ color: Colors.buttonTextColor }]}>All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button1]}>
                        <Text style={[{ color: Colors.buttonTextColor }]}>Bundle</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button2]}>
                        <Text style={[{ color: Colors.buttonTextColor }]}>Physics</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button3]}>
                        <Text style={[{ color: Colors.buttonTextColor }]}>Mathematics</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button3]}>
                        <Text style={[{ color: Colors.buttonTextColor }]}>Chemistry</Text>
                    </TouchableOpacity> */}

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
                                ]}
                            >
                                {button.text}
                            </Text>
                        </TouchableOpacity>
                    ))}


                </View>
            </ScrollView>
        </View>

    )
}

export default Header

const styles = StyleSheet.create({
    // button: {
    //     width: 52,
    //     height: 42,
    //     backgroundColor: '#22222F',
    //     borderRadius: 12,
    //     overflow: 'hidden',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     borderColor: Colors.buttonBorderColor,
    // },
    // button1: {
    //     width: 83,
    //     height: 42,
    //     backgroundColor: '#22222F',
    //     borderRadius: 12,
    //     overflow: 'hidden',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     borderColor: Colors.buttonBorderColor,
    //     marginLeft: 6
    // },
    // button2: {
    //     width: 88,
    //     height: 42,
    //     backgroundColor: '#22222F',
    //     borderRadius: 12,
    //     overflow: 'hidden',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     borderColor: Colors.buttonBorderColor,
    //     marginLeft: 6
    // },
    // button3: {
    //     width: 118,
    //     height: 42,
    //     backgroundColor: '#22222F',
    //     borderRadius: 12,
    //     overflow: 'hidden',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     borderColor: Colors.buttonBorderColor,
    //     marginLeft: 6
    // }

    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: '#22222F',
        // padding: 10,
        paddingLeft: 20,
        paddingRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        borderColor: '#27D4FA',
    },
    buttonText: {
        color: '#94939B',
    },
    activeButtonText: {
        color: '#27D4FA',
    },

})