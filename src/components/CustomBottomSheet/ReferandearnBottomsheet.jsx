// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ReferandearnBottomsheet = () => {
//     return (
//         <View>
//             <Text>ReferandearnBottomsheet</Text>
//         </View>
//     )
// }

// export default ReferandearnBottomsheet

// const styles = StyleSheet.create({})

import React, { useState } from 'react';
import { View, Button, Modal, StyleSheet } from 'react-native';

const BottomSheetExample = () => {
    const [isVisible, setIsVisible] = useState(false);

    const openBottomSheet = () => {
        setIsVisible(true);
    };

    const closeBottomSheet = () => {
        setIsVisible(false);
    };

    return (
        <View style={styles.container}>
            <Button title="Open Bottom Sheet" onPress={openBottomSheet} />

            <Modal
                visible={isVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={closeBottomSheet}
            >
                <View style={styles.modalContainer}>
                    {/* Content of the bottom sheet */}
                    <View style={styles.bottomSheetContent}>
                        {/* Add your bottom sheet content here */}
                        {/* For example: */}
                        <Button title="Close Bottom Sheet" onPress={closeBottomSheet} />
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
        backgroundColor: '#FFF',
        padding: 16,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
});

export default BottomSheetExample;