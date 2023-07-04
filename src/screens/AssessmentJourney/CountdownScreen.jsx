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


// import { StyleSheet, Text, View, Animated, Easing } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import { Colors } from '../../theme/Variables'
// import { useTheme } from '../../hooks'
// import { Assessment } from '../../components'

// const CountdownModal = ({ navigation }) => {
//     const { Layout, Images, Fonts } = useTheme()
//     const [time, setTime] = useState(3)
//     const [modalVisible, setModalVisible] = React.useState(false)
//     const animatedValue = new Animated.Value(1)

//     useEffect(() => {
//         timesOut()
//     }, [])

//     const timesOut = () => {
//         setTimeout(() => {
//             setTime(2)
//             startAnimation()
//         }, 2000)
//         setTimeout(() => {
//             setTime(1)
//             startAnimation()
//         }, 3000)
//         setTimeout(() => {
//             setModalVisible(true)
//             setTime(null)
//         }, 3500)
//     }

//     const startAnimation = () => {
//         animatedValue.setValue(1)
//         Animated.timing(animatedValue, {
//             toValue: 1.3,
//             duration: 300,
//             easing: Easing.linear,
//             useNativeDriver: true
//         }).start()
//     }

//     const animatedStyle = {
//         transform: [{ scale: animatedValue }]
//     }

//     return (
//         <View style={styles.container}>
//             <Animated.Text style={[styles.countdownText, animatedStyle]}>
//                 {time}
//             </Animated.Text>
//             <Assessment setModalVisible={setModalVisible} modalVisible={modalVisible} />
//         </View>
//     )
// }

// export default CountdownModal

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: Colors.screenBackgroundColor,
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center'
//     },
//     countdownText: {
//         fontSize: 90,
//         fontWeight: 'bold',
//         color: 'white',
//         textAlign: 'center'
//     }
// })
