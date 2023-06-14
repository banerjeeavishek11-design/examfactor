import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
const Coins = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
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
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginLeft: '10%' }]}>Back</Text>
                        </View>
                    </TouchableOpacity>
                    <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor }]}>SHARE</Text>
                </View>
            </View>

        </View>
    )
}

export default Coins

const styles = StyleSheet.create({})