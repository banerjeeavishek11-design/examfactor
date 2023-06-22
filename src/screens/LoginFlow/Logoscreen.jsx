import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';


const Logoscreen = () => {
    const { Layout, Images, Fonts } = useTheme();
    return (
        <View style={[Layout.container]}>
            <Text>Logoscreen</Text>
            <View style={{alignItems:'center',justifyContent:'center',top:'20%'}}>
                <Image
                    style={{ width: 223, height: 280 }}
                    source={Images.loginScreenImage.logoScreenLogo}
                    resizeMode={'contain'}
                />
            </View>

        </View>
    )
}

export default Logoscreen

const styles = StyleSheet.create({})