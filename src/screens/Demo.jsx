import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CommonButton } from '../theme';

const Demo = () => {
    return (
        <View style={{ marginTop: '10%' }}>
            <CommonButton title="Submit" onPress={() => console.log('data')} />
        </View>
    )
}

export default Demo

const styles = StyleSheet.create({})