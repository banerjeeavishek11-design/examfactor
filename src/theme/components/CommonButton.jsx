import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useTheme } from '../../hooks';
import { Colors, FontSize } from '../Variables';
import { fonts } from 'mobile-app-rn/@types/theme';

const CommonButton = ({ title, onPress, icon, titleColor, subTitleColor, subTitle }) => {
    // console.log(textstyle)
    const { Layout, Images, Fonts, Common } = useTheme();
    return (
        <View>
            {/* {icon} */}
            <TouchableOpacity style={[Common.button.commonButton]} onPress={onPress}>
                <View style={[Layout.col, Layout.justifyContentCenter, Layout.alignItemsCenter]}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: titleColor }]}>{title}</Text>
                    {subTitle ? (
                        <Text style={{ color: subTitleColor }}>{subTitle}</Text>
                    ) : null}
                </View>
                {/* <Image
                style={styles.image}
                source={icon}
                resizeMode={'contain'}
            /> */}
                {icon}
            </TouchableOpacity>
        </View>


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