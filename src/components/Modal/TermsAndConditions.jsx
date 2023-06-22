// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import Modal from 'react-native-modal';
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../../hooks';
// import { ScrollView } from 'react-native-gesture-handler';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// const TermsAndConditions = (props) => {
//     const { Images, Layout, Fonts } = useTheme();
//     const { setModalVisible, modalVisible } = props;

//     return (
//         <Modal isVisible={modalVisible} onBackdropPress={() => setModalVisible(false)} style={styles.modalContainer}>
//             <View style={styles.modalContent}>
//                 <View style={{ backgroundColor: Colors.bottomTabBackgroundColor }}>
//                     <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { borderTopWidth: 1, borderTopColor: Colors.white, height: 56 }]}>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>Terms & Conditions</Text>
//                         <TouchableOpacity onPress={() => setModalVisible(false)}>
//                             <AntDesign name="close" size={28} style={{ color: Colors.white }} />
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//                 <ScrollView contentContainerStyle={[styles.scrollContentContainer, Layout.paddingForFullScreen]}>
//                     <View>
//                         <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>Terms and Conditions</Text>
//                         {/* <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>(“Terms and Conditions”) set out the terms and conditions for use of https://unacademy.com/ (the “Site”), the mobile application(s) (the “Application”) and any features, subdomains, content (except as specified hereunder), functionality</Text> */}
//                         <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</Text>
//                     </View>
//                     <View>
//                         <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800, marginTop: '6%' }]}>Content Provider Content</Text>
//                         <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>(“Terms and Conditions”) set out the terms and conditions for use of https://unacademy.com/ (the “Site”), the mobile application(s) (the “Application”) and any features, subdomains, content (except as specified hereunder), functionality</Text>
//                         <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
//                             The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters,
//                             as opposed to using 'Content here, content here', making it look like readable English.
//                             Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text,
//                             and a search for 'lorem ipsum' will uncover many web sites still in their infancy.
//                             Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
//                             It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
//                             The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters,
//                             as opposed to using 'Content here, content here', making it look like readable English.
//                             Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
//                         </Text>
//                     </View>
//                 </ScrollView>
//             </View>
//         </Modal>
//     );
// };

// const styles = StyleSheet.create({
//     modalContainer: {
//         margin: 0,
//     },
//     modalContent: {
//         flex: 1,
//     },
//     scrollContentContainer: {
//         flexGrow: 1,
//         paddingBottom: '30%',
//         backgroundColor: Colors.white
//     },
// });

// export default TermsAndConditions;




import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import Modal from 'react-native-modal';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { ScrollView } from 'react-native-gesture-handler';
import AntDesign from 'react-native-vector-icons/AntDesign';



const TermsAndConditions = (props) => {
    const { Images, Layout, Fonts } = useTheme();
    const { setModalVisible, modalVisible } = props;


    const translateY = new Animated.Value(0);
    const { height: windowHeight } = Dimensions.get('window');

    const closeModal = () => {
        Animated.timing(translateY, {
            toValue: windowHeight,
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            setModalVisible(false);
            translateY.setValue(0);
        });
    };


    return (
        <Modal isVisible={modalVisible} onBackdropPress={closeModal} style={styles.modalContainer}>
            <Animated.View style={[styles.modalContent,]}>

                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, Layout.paddingForFullScreen, { borderTopWidth: 1, borderTopColor: Colors.white, height: 56 }]}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightTiny, { color: Colors.white }]}>Terms & Conditions</Text>
                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                        <AntDesign name="close" size={28} style={{ color: Colors.white }} />
                    </TouchableOpacity>
                </View>
                <ScrollView contentContainerStyle={styles.scrollContentContainer}>
                    <View style={Layout.paddingForFullScreen}>
                        <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>Terms and Conditions</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</Text>
                        <Text style={[Fonts.fontSizeLarge, Fonts.fontWeightLarge, { color: Colors.textGray800, marginTop: '6%' }]}>Content Provider Content</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray800 }]}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</Text>
                    </View>
                </ScrollView>
            </Animated.View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    modalContent: {
        flex: 1,
        backgroundColor: Colors.bottomTabBackgroundColor,
    },
    scrollContentContainer: {
        flexGrow: 1,
        paddingBottom: '10%',
        backgroundColor: Colors.white
    },
});

export default TermsAndConditions;
