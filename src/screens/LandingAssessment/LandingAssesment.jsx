import { StyleSheet, Text, View, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Divider, Badge } from 'react-native-paper';
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { Header } from '../../components'
import { assessmentType } from './AssessmentType';

const LandingAssesment = () => {
    const { Layout, Images, Fonts } = useTheme();
    const [isHorizontal, setIsHorizontal] = useState(true);
    const [isHorizontalProduct, setIsHorizontalProduct] = useState(true);

    const toggleScrollDirection = () => {
        setIsHorizontal(!isHorizontal);
    };

    const toggleScrollDirectionProduct = () => {
        setIsHorizontalProduct(!isHorizontalProduct);
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
            <View style={{ backgroundColor: '#0D0D1B' }}>
                <Header />
            </View>
            <View style={{ paddingLeft: '6%', paddingRight: '6%', marginTop: '4%' }}>
                {/* <View style={[Layout.row, Layout.justifyContentBetween]}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>PRODUCT PURCHASED</Text>
                    <View style={[Layout.row]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                        <Image
                            style={{ width: 7, height: 9, marginTop: '6%', marginLeft: '5%' }}
                            source={Images.assessment.seeAllArrow}
                            resizeMode={'contain'}
                        />
                    </View>
                </View> */}

                <ScrollView>
                    <View>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.PRODUCT_PURCHASED.name}</Text>
                            <TouchableOpacity onPress={toggleScrollDirectionProduct}>
                                <Text style={[Fonts.poppinsMedium, styles.viewAllText, { marginRight: '2%' }]} >{isHorizontalProduct ? (
                                    <TouchableOpacity>
                                        <View style={[Layout.row]}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                            <Image
                                                style={{ width: 7, height: 9, marginTop: '6%', marginLeft: '5%' }}
                                                source={Images.assessment.seeAllArrow}
                                                resizeMode={'contain'}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                ) : 'Close'}</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal={isHorizontalProduct} showsHorizontalScrollIndicator={false}>
                            {assessmentType.PRODUCT_PURCHASED.card.map((item, id) => (
                                <View style={isHorizontalProduct ? styles.card : styles.verticalwidth} key={item.id}>
                                    <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                                        <Text style={styles.description}>{item.content}</Text>
                                        <Image source={{ uri: item.image }} style={styles.image} />
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={{ marginTop: '5%' }}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.RECOMMENDED.name}</Text>
                            <TouchableOpacity onPress={toggleScrollDirection}>
                                <Text style={[Fonts.poppinsMedium, styles.viewAllText, { marginRight: '2%' }]} >{isHorizontal ? (
                                    <TouchableOpacity>
                                        <View style={[Layout.row]}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                            <Image
                                                style={{ width: 7, height: 9, marginTop: '6%', marginLeft: '5%' }}
                                                source={Images.assessment.seeAllArrow}
                                                resizeMode={'contain'}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                ) : 'Close'}</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {assessmentType.RECOMMENDED.card.map((item) => (
                                <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                    <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                                        <Text style={styles.description}>{item.content}</Text>
                                        <Image source={{ uri: item.image }} style={styles.image} />
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={{ marginTop: '5%' }}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                            <TouchableOpacity onPress={toggleScrollDirection}>
                                <Text style={[Fonts.poppinsMedium, styles.viewAllText, { marginRight: '2%' }]} >{isHorizontal ? (
                                    <TouchableOpacity>
                                        <View style={[Layout.row]}>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                            <Image
                                                style={{ width: 7, height: 9, marginTop: '6%', marginLeft: '5%' }}
                                                source={Images.assessment.seeAllArrow}
                                                resizeMode={'contain'}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                ) : 'Close'}</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {assessmentType.COMBOS.card.map((item) => (
                                <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                    <View style={[Layout.row, Layout.justifyContentBetween, { padding: '5%' }]}>
                                        <Text style={styles.description}>{item.content}</Text>
                                        <Image source={{ uri: item.image }} style={styles.image} />
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                </ScrollView >
            </View>
        </View>
    )
}

export default LandingAssesment

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    examTypeText: {
        fontSize: 22,
        color: '#31569A',
        fontStyle: 'normal',
        lineHeight: 33,
        fontWeight: 500,
    },
    viewAllText: {
        fontSize: 14,
        color: '#F26D0C',
        fontStyle: 'normal',
        lineHeight: 21,
        fontWeight: 400,
        textDecorationLine: 'underline'
    },
    card: {
        backgroundColor: '#222230',
        borderRadius: 16,
        margin: 5,
        width: 241,
        height: 'auto',
        borderWidth: 1,
        elevation: 2
    },
    image: {
        width: 69,
        height: 62,
        borderRadius: 12
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 18,
        marginBottom: 10,
        fontFamily: 'Poppins-Regular',
        lineHeight: 27,
        color: "#0A1F44"
    },
    subtitle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: '#69788C',
        fontStyle: 'normal',
        marginLeft: '2%'
    },
    description: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        lineHeight: 21,
        color: '#3A3A3A',
        marginTop: '3%',
        height: '90',
        width: '60%',
        flexWrap: 'wrap'

    },
    verticalwidth: {
        backgroundColor: 'white',
        borderRadius: 5,
        marginTop: '3%',
        width: '100%',
        borderColor: '#E2E2E2',
        borderWidth: 1,
        elevation: 2
    }
})