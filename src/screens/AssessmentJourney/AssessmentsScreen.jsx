import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';

const Assessments = ({ navigation }) => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const [buttons, setButtons] = useState([
        { id: 1, text: 'All', active: true },
        { id: 2, text: 'Bundle', active: false },
        { id: 3, text: 'Physics', active: false },
        { id: 4, text: 'Mathematics', active: false },
        { id: 5, text: 'Chemistry', active: false },
    ]);

    const handleButtonPress = (id) => {
        setButtons((prevButtons) =>
            prevButtons.map((button) => ({
                ...button,
                active: button.id === id,
            }))
        );
    };

    const backToLandingAssessmentScreen = () => {
        navigation.navigate('LandingAssessment')
    }
    return (
        <View style={styles.container}>
            <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '5%', paddingBottom: '30%' }}>
                <TouchableOpacity onPress={backToLandingAssessmentScreen}>
                    <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex', }]}>
                        <Image
                            style={{ width: 7, height: 11, }}
                            source={Images.header.backArrow}
                            resizeMode={'contain'}
                        />
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginLeft: '2%' }]}>Recommended</Text>
                    </View>
                </TouchableOpacity>
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                    <View style={[Layout.row, { marginTop: '2%', marginBottom: '2%' }]}>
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
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge
                                    ]}
                                >
                                    {button.text}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
                <ScrollView style={{ marginTop: '5%' }}>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%', }]}>
                            {/* <View style={{width:'50%'}}> */}
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>2.1 Science  -  Thermodynamics</Text>
                            {/* </View> */}
                            <Image source={{ uri: 'https://cdn3.vectorstock.com/i/1000x1000/66/77/physics-round-blue-science-and-education-vector-21096677.jpg' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Physics  -  Energy</Text>
                            <Image source={{ uri: 'https://t3.ftcdn.net/jpg/05/64/64/56/360_F_564645692_M04oH6vrCvKclPpl2kSLWbyotulQhewr.jpg' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Science - Thermodynamics & usage of kinetic energy</Text>
                            <Image source={{ uri: 'https://static.scientificamerican.com/blogs/cache/file/FE946D19-DD8A-4F50-968B5E142460AFCE_source.jpg?w=590&h=800&F34CBDA2-EC01-40A3-93FC20A458CC0C05' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>2.1 Science  -  Thermodynamics</Text>
                            <Image source={{ uri: 'https://epi-rsc.rsc-cdn.org/globalassets/05-journals-books-databases/our-journals/00-journal-pages-heros/Chemical-Science-HERO.jpg?version=9e72b3c3' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Physics  -  Energy</Text>
                            <Image source={{ uri: 'https://thumbs.dreamstime.com/b/medical-science-scientific-research-abstract-backdrop-62195483.jpg' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Science - Thermodynamics & usage of kinetic energy</Text>
                            <Image source={{ uri: 'https://cdn5.vectorstock.com/i/1000x1000/61/89/chemistry-colorful-round-vector-12906189.jpg' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Science - Thermodynamics & usage of kinetic energy</Text>
                            <Image source={{ uri: 'data:image/jpeg;base64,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' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.card,]}>
                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>1.1 Science - Thermodynamics & usage of kinetic energy</Text>
                            <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw3UrfP4wdukv8EtsxozMYN8bjrT09YbhXpyCboZQRGA&usqp=CAU&ec=48665701' }} style={styles.image} />
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    )
}

export default Assessments

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    button: {
        height: 52,
        borderRadius: 12,
        backgroundColor: '#22222F',
        paddingLeft: 22,
        paddingRight: 22,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        // borderColor: '#27D4FA',
        backgroundColor: '#27D4FA'
    },
    buttonText: {
        color: '#96A7AF',
    },
    activeButtonText: {
        color: '#31313F',
    },
    card: {
        backgroundColor: '#222230',
        borderRadius: 16,
        margin: 12,
        marginLeft: 0,
        marginTop: 0,
        width: '100%',
        height: 'auto',
        borderWidth: 1,
        elevation: 2
    },
    image: {
        width: 76,
        height: 66,
        borderRadius: 12
    },
    content: {
        padding: 20,
    },
    description: {
        fontFamily: 'Poppins-Regular',
        marginTop: '1%',
        width: '60%',
        flexWrap: 'wrap'
    },
})
