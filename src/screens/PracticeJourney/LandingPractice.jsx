// import { StyleSheet, Text, View, StatusBar } from 'react-native'
// import React from 'react'
// import { Colors } from '../../theme/Variables';
// import { Header } from '../../components'

// const Practice = () => {
//     return (
//         <View style={styles.container}>
//             <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
//             <View style={{ backgroundColor: '#0D0D1B' }}>
//                 <Header />
//             </View>
//         </View>
//     )
// }

// export default Practice;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: Colors.screenBackgroundColor,
//     },
// })


import { StyleSheet, Text, View, Button } from 'react-native'
import React, { useState } from 'react'
import Modal from 'react-native-modal'
import Cross from 'react-native-vector-icons/AntDesign';

const Bottomsheet = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    // console.log(isModalVisible)s

    const toggleModal = () => {
        setIsModalVisible(!isModalVisible)
        // console.log('click')
    }

    return (
        <View style={styles.flexView}>
            <Text style={{ color: 'white' }}>Bottomsheet</Text>
            <View style={styles.btnContainer}>
                <Button title="Show modal" onPress={toggleModal} />
            </View>
            <Modal
                onBackButtonPress={() => setIsModalVisible(false)}
                onBackdropPress={() => setIsModalVisible(false)}
                isVisible={isModalVisible}
                swipeDirection='down'
                onSwipeComplete={toggleModal}
                animationIn='slideInUp'
                animationOut='slideOutDown'
                animationInTiming={900}
                animationOutTiming={500}
                backdropTransitionInTiming={1000}
                backdropTransitionOutTiming={500}
                style={styles.modal}
            >
                <View style={{ marginLeft: '90%', bottom: 5 }}>
                    <Cross name="close" color={'gray'} size={28} onPress={toggleModal} />
                </View>
                <View style={styles.modalContent}>
                    <View style={styles.center}>
                        <View style={styles.barIcon}></View>
                        <Text style={styles.text}>Welcome to bottom sheet</Text>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default Bottomsheet

const styles = StyleSheet.create({
    flexView: {
        flex: 1,
        backgroundColor: 'white'
    },
    modal: {
        justifyContent: 'flex-end',
        margin: 0
    },
    modalContent: {
        backgroundColor: '#161616',
        paddingTop: 12,
        paddingHorizontal: 12,
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        minHeight: 400,
        paddingBottom: 20
    },
    center: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    barIcon: {
        width: 60,
        height: 5,
        backgroundColor: '#bbb',
        borderRadius: 3
    },
    text: {
        color: '#bbb',
        fontSize: 24,
        marginTop: 100
    },
    btnContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 500
    }
})