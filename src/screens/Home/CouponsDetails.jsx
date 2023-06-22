import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { subjectType } from './SubjectDetails';


const CouponsDetails = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const route = useRoute();
    const { image1, image2, data1, data2 } = route.params;

    const backToHomeScreen = () => {
        navigation.navigate('Home')
    }



    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen]}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
                    <TouchableOpacity onPress={backToHomeScreen}>
                        <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                            <Image
                                style={{ width: 7, height: 11, }}
                                source={Images.header.backArrow}
                                resizeMode={'contain'}
                            />
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '10%' }]}>{data1}</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView>
                <View style={[Layout.paddingForFullScreen]}>
                    <View style={styles.offersCard}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                            <Image source={image1} style={{ width: 20, height: 20 }} />
                            <View style={{ width: '85%' }}>
                                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, }]}>{data1}</Text>
                                    <Image source={image2} style={{ width: 20, height: 20 }} />
                                </View>
                                <View style={{ width: '85%', marginTop: '2%' }}>
                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{data2}</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {subjectType.PRODUCT_PURCHASED.card.map((item, id) => (
                        <TouchableOpacity key={item.id}>
                            <View style={styles.card}>
                                {/* <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { padding: '3%' }]}>
                                    <View>
                                        <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor }]}>{item.duration}</Text>
                                    </View>
                                    <Image source={{ uri: item.image }} style={styles.image} />
                                </View> */}
                                <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                    <View style={{ width: '60%' }}>
                                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                        <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '5%' }]}>{item.duration}</Text>
                                        <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                                            <Image
                                                style={{ width: 14, height: 14, marginRight: '5%' }}
                                                source={Images.header.coin}
                                                resizeMode={'contain'}
                                            />
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.coinTextColor, marginRight: '4%', marginLeft: '-2%' }]}>90</Text>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginRight: '4%' }]}>or</Text>
                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginRight: '4%', marginLeft: '' }]}>₹90</Text>
                                        </View>
                                    </View>
                                    <Image source={{ uri: item.image }} style={styles.image} />
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View >
    )
}

export default CouponsDetails

const styles = StyleSheet.create({
    offersCard: {
        width: '100%',
        height: '90',
        backgroundColor: '#D63BB3',
        borderRadius: 16,
        marginHorizontal: 15,
        marginLeft: 0,
        marginTop: '5%',
        padding: '4%',
        elevation: 5,
    },
    card: {
        backgroundColor: '#222230',
        borderRadius: 16,
        marginLeft: 0,
        marginTop: 15,
        width: '100%',
        height: 'auto',
        padding: '4%',
        borderWidth: 1,
        elevation: 2
    },
    description: {
        fontFamily: 'Poppins-Regular',
        marginTop: '3%',
        height: '90',
        width: '60%',
        flexWrap: 'wrap'
    },
    image: {
        width: 76,
        height: 66,
        borderRadius: 12,
        top: -5
    },
})