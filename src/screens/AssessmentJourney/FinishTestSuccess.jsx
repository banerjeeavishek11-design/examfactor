import { StyleSheet, Text, View, Image, Dimensions,TouchableOpacity} from 'react-native';
import React from 'react';
import { useTheme } from '../../hooks';
import { Colors, Opacity } from '../../theme/Variables';
import { useNavigation } from '@react-navigation/native';
import { Divider } from 'react-native-paper';
// import { TouchableOpacity } from 'react-native-gesture-handler';

const FinishTestSuccess = () => {
    const { Images, Fonts, Layout } = useTheme();
    const navigation = useNavigation();

    const goToReportScreen = () => {
        navigation.navigate('ReportScreen')
    }
    return (
        <View style={[Layout.container, { flex: 1 }]}>
            <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
                <View style={[Layout.alignItemsCenter]}>
                    <Image
                        style={[{ width: 80, height: 80, marginTop: '20%' }]}
                        source={Images.assessment.finishTestTick}
                        resizeMode={'contain'}
                    />
                </View>
                <View style={[Layout.alignItemsCenter]}>
                    <View style={[Layout.alignItemsCenter, { width: '60%', marginTop: '5%' }]}>
                        <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.white }]}>Assessment submitted successfully!</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, Layout.textAlignCenter, { color: Colors.white, opacity: Opacity.opacity }]}>Your assessment has been submitted successfully</Text>
                    </View>
                </View>
                <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%', }]}>
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Answered</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>24</Text>
                    </View>
                    <Divider style={{ marginTop: '2%' }} />
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '2%' }]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Correct</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>14</Text>
                    </View>
                    <Divider style={{ marginTop: '2%' }} />
                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '2%' }]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Incorrect</Text>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>4</Text>
                    </View>
                </View>
                <View style={{ alignItems: 'center' }}>
                    <View style={[Layout.row, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                        <Image
                            style={{ width: 16, height: 16, top: -1 }}
                            source={Images.header.coin}
                            resizeMode={'contain'}
                        />
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.progresJourneyCardBorderColor, marginLeft: '2%' }]}>50 coins earned </Text>
                    </View>
                </View>

                <View style={[Layout.alignItemsCenter]}>
                    <View style={[Layout.alignItemsCenter, { width: '70%', marginTop: '1%' }]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, Layout.textAlignCenter, { color: Colors.white, opacity: Opacity.opacity }]}>For demonstrating higher accuracy in your test submission. </Text>
                    </View>
                </View>
                <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <View style={[Layout.row, Layout.justifyContentBetween, styles.footerContainer]}>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.categoryScreenbuttonBackgroundColor }]} onPress={() => navigation.navigate('BottomTabNavigator')}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.buttonTextColor, marginLeft: '6%' }]}>Go to home</Text>
                        </TouchableOpacity>
                        <View style={{ width: 10 }}>
                        </View>
                        <TouchableOpacity style={[styles.previousAndNextBtn, Layout.alignItemsCenter, Layout.row, Layout.justifyContentCenter, { backgroundColor: Colors.buttonBackgroundColor }]} onPress={goToReportScreen}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.black }]}>View Report</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default FinishTestSuccess;

const styles = StyleSheet.create({
    previousAndNextBtn: {
        flex: 1,
        height: 50,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
