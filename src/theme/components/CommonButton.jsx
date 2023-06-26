import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useTheme } from '../../hooks';
import { Colors, FontSize } from '../Variables';


const CommonButton = ({ title, onPress, icon, titleColor, subTitleColor, subTitle }) => {
    // console.log(textstyle)
    const { Layout, Images, Fonts, Common } = useTheme();
    return (
        <TouchableOpacity style={[Common.button.commonButton]} onPress={onPress}>
            <View style={[{ display: 'flex', flex: 17 }, Layout.col, Layout.justifyContentCenter,]}>
                <Text style={[Fonts.fontSizeTiny,Fonts.fontWeightLarge, { color: titleColor,marginTop:'3%' }]}>{title}</Text>
                {subTitle ? (
                    <Text style={{ color: subTitleColor, marginTop: '2%' }}>{subTitle}</Text>
                ) : null}
            </View>
            <View style={{ flex: 1 }}>
                {icon}
            </View>
        </TouchableOpacity>
    )
}


export default CommonButton

const styles = StyleSheet.create({
    image: {
        width: 25,
        height: 12,
        marginLeft: '4%',
    },
})