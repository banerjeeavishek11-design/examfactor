import { StyleSheet, Text, View, Button, TouchableOpacity, Animated, ScrollView } from 'react-native'
import React, { useState } from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';


const Bottomsheet = ({ isVisible, onClose, height }) => {
    const { Layout, Images, Fonts } = useTheme();
    const bottomSheetHeight = React.useMemo(() => new Animated.Value(0), []);
    const overlayOpacity = React.useMemo(() => new Animated.Value(0), []);

    React.useEffect(() => {
        if (isVisible) {
            Animated.timing(bottomSheetHeight, {
                toValue: 600,
                duration: 300,
                useNativeDriver: false,
            }).start();
        } else {
            Animated.timing(bottomSheetHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false,
            }).start();
        }
    }, [isVisible, bottomSheetHeight, height]);

    const handleSlideDown = () => {
        onClose();
    };

    return (
        <View style={styles.container}>
            {isVisible && (
                <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
                    <Animated.View style={[styles.overlayBackground, { opacity: overlayOpacity }]} />
                </TouchableOpacity>
            )}
            <Animated.View style={[styles.bottomSheet, { height: bottomSheetHeight }]} >
                <View style={styles.center}>
                    <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                        <AntDesign name="minus" size={24} color="#2F2B3A" />
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </View>
    );
};

export default Bottomsheet;

const styles = {
    container: {
        flex: 1,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    overlayBackground: {
        flex: 1,
        backgroundColor: 'black',
    },
    bottomSheet: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -50,
        backgroundColor: '#1C1827',
        padding: 16,
        // minheight: '30%',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        // borderTopWidth: 1,
        // borderTopColor: '#FFFFFF',
    },
    center: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    barIcon: {
        width: 88,
        height: 8,
        backgroundColor: '#2F2B3A',
        borderRadius: 3
    },
    slideIndicator: {
        width: 88,
        height: 8,
        backgroundColor: '#2F2B3A',
        borderRadius: 3,
        alignSelf: 'center',
        marginBottom: 10,
    },
    closeButton: {
        borderRadius: 20,
        padding: 8,
        marginLeft: '90%'
    },
    button: {
        borderRadius: 16,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
        width: '100%',
        height: 50,
        borderWidth: 1,
        paddingLeft: '4%',
        paddingRight: '4%',
        marginTop: '3%'
    },
    btnText: {
        color: 'white',
    },
    image: {
        width: 25,
        height: 12,
        marginLeft: '4%',
    },
    textstyle: {
        fontSize: 14,
        fontWeight: 700,
        color: Colors.white
    }
};
