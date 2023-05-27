import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';



const ProductInfositeBeforeEnrolling = () => {
    const { Layout, Images, Fonts } = useTheme();
    return (
        <View style={styles.container}>
            <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '4%' }}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
                    <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                        <Image
                            style={{ width: 7, height: 9, }}
                            source={Images.assessment.seeAllArrow}
                            resizeMode={'contain'}
                        />
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.textGray, marginLeft: '12%' }]}>Back</Text>
                    </View>
                    <Image
                        style={{ width: 28, height: 28, marginRight: '5%' }}
                        source={Images.header.coin}
                        resizeMode={'contain'}
                    />
                </View>
            </View>
        </View>
    )
}

export default ProductInfositeBeforeEnrolling

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
})