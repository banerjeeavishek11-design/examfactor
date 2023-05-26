import { StyleSheet, Text, View, StatusBar } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables';
import { Header } from '../../components'

const Practice = () => {
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={{ backgroundColor: '#0D0D1B' }}>
                <Header />
            </View>
        </View>
    )
}

export default Practice;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
})