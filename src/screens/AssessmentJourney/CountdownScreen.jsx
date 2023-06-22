import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { Assessment } from '../../components';


const CountdownModal = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();
    const [time, setTime] = useState(3)
    const [modalVisible, setModalVisible] = React.useState(false);

    useEffect(() => {
        timesOut()
    }, [])
    const timesOut = () => {
        setTimeout(() => {
            setTime(2)
        }, 2000)
        setTimeout(() => {
            setTime(1)
        }, 3000)
        setTimeout(() => {
            setModalVisible(true)
            setTime(null)
        }, 3500)
    }
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 90, fontWeight: 'bold', color: 'white', textAlign: 'center', }}>{time}</Text>
            <Assessment setModalVisible={setModalVisible} modalVisible={modalVisible} />
        </View>
    )
}

export default CountdownModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
})