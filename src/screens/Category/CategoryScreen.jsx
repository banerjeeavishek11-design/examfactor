import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { ScrollView } from 'react-native-gesture-handler';
import BottomTabNavigator from '../../navigators/TabNavigator/BottomTabNavigator';
const Category = ({ navigation }) => {
    const { Layout, Images, Fonts } = useTheme();

    const gotoDropdown = () => {
        navigation.navigate('LandingAssessment')
    }


    return (
        <View style={styles.container}>
            <ScrollView>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Choose your category</Text>
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>CUET</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', }}>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]} onPress={gotoDropdown}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Science</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Commerce</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Humanities</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Compulsory</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>CBSE</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', }}>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Class IX</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Class X</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>ICSE</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', paddingBottom: '5%' }}>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Class IX</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, Layout.row, Layout.justifyContentBetween]}>
                        <Text style={[styles.btnText, Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge]}>Class X</Text>
                        <Image
                            style={styles.image}
                            source={Images.categoryScreenArrow.arrow}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
            </ScrollView>
            {/* <View style={{ height: '100%', backgroundColor: '#1C1827', borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                <BottomTabNavigator />
            </View> */}
        </View>
    )
}

export default Category

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    button: {
        borderRadius: 16,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.categoryScreenbuttonBackgroundColor,
        width: '100%',
        height: 50,
        borderWidth: 1,
        paddingLeft: '4%',
        paddingRight: '4%',
        marginTop: '3%'
    },
    btnText: {
        color: 'white',
    },
    image: {
        width: 25,
        height: 12,
        marginLeft: '4%',

    }

})