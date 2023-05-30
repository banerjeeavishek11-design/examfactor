import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useTheme } from '../../hooks';
import { Colors, FontSize } from '../Variables';


const CommonButton = ({ title, onPress, icon, titleColor, subTitleColor, subTitle }) => {
    // console.log(textstyle)
    const { Layout, Images, Fonts, Common } = useTheme();
    return (
        <TouchableOpacity style={[Common.button.commonButton]} onPress={onPress}>
            <View style={[{ display: 'flex' }, Layout.col, Layout.alignItemsCenter,]}>
                <Text style={[Fonts.fontSizeTiny, { color: titleColor }]}>{title}</Text>
                {subTitle ? (
                    <Text style={{ color: subTitleColor, marginTop: '5%' }}>{subTitle}</Text>
                ) : null}
            </View>
            <View>
                {icon}
            </View>
            {/* <View style={styles.progressBar}>

            </View> */}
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
    progressBar: {
        position: 'absolute',
        bottom: 0,
        // left:0,
        marginLeft:'2%',
        height: 2,
        backgroundColor: Colors.error,
        width: '20%'
    }
})