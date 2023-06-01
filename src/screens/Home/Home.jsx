import { StyleSheet, Text, View, StatusBar, Dimensions, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables';
import { Header, Bottomsheet } from '../../components'

const Home = () => {
    // const [isOpen, setIsOpen] = useState(false);

    // const handleOpenBottomSheet = () => {
    //     setIsOpen(true);
    // };

    // const handleCloseBottomSheet = () => {
    //     setIsOpen(false);
    // };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={{ backgroundColor: '#0D0D1B' }}>
                <Header />
            </View>
            {/* <View style={styles.content}>
                <TouchableOpacity onPress={handleOpenBottomSheet}>
                    <Text style={{ color: 'white' }}>Open Bottom Modal</Text>
                </TouchableOpacity>
            </View> */}
            {/* <View style={styles.content}>
                <TouchableOpacity onPress={handleCloseBottomSheet}>
                    <Text style={{ color: 'white' }}>Close Bottom Modal</Text>
                </TouchableOpacity>
            </View>
            {isOpen && <Bottomsheet />} */}

        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },

})