import { StyleSheet, Text, View,Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React from 'react'
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import AntDesign from 'react-native-vector-icons/AntDesign';
const ChapterwisePreparation = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();

    const backToReportScreen = () => {
        navigation.goBack()
    }
    const goToCoinScreen = () => {
        navigation.navigate('Coins');
    }
    const buttons = {
        DIAGNOSTIC: {
            name: '2.1 Science  -  Thermodynamics',
            buttonDetails: [
                { id: 1, title: 'Science  -  Thermodynamics', subTitle: '20 Questions •  30 mins', concepts: '4 strong & 5 weak concepts identified with NEO' },
                { id: 2, title: 'Physics  -  Magnetism', subTitle: '20 Questions •  30 mins', concepts: '4 strong & 5 weak concepts identified with NEO' },
                { id: 2, title: 'Physics  -  Magnetism', subTitle: '20 Questions •  30 mins', concepts: '4 strong & 5 weak concepts identified with NEO' },
                { id: 2, title: 'Physics  -  Magnetism', subTitle: '20 Questions •  30 mins', concepts: '4 strong & 5 weak concepts identified with NEO' },

            ]
        },
    }

    return (
        <View style={[Layout.container]}>
            <View style={[Layout.paddingForFullScreen,]}>
                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter,]}>
                    <TouchableOpacity onPress={backToReportScreen}>
                        <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                            <Image
                                style={{ width: 7, height: 11, }}
                                source={Images.header.backArrow}
                                resizeMode={'contain'}
                            />
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '5%' }]}>Chapter-wise Report</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={goToCoinScreen}>
                        <Image
                            style={{ width: 28, height: 28, }}
                            source={Images.header.coin}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <ScrollView>
                <View style={[Layout.paddingForFullScreen,{paddingTop:'0%'}]}>
                    <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.white,}]}>{buttons.DIAGNOSTIC.name}</Text>
                    <View>
                        {buttons.DIAGNOSTIC.buttonDetails.map((ele,index) =>
                            <View key={index}>
                                <CommonButton title={ele.title}
                                    subTitle={ele.subTitle}
                                    concepts={ele.concepts}
                                    icon={ <AntDesign name="arrowright"  size={20} style={{color:Colors.buttonBackgroundColor}}/>}
                                    titleColor={Colors.white}
                                    subTitleColor={Colors.white}
                                    conceptsColor={Colors.progresJourneyCardBorderColor}
                                />
                                <View style={styles.progressBar}>
                                </View>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
            <View style={[Layout.paddingForFullScreen,]}>

            </View>
        </View>
    )
}

export default ChapterwisePreparation

const styles = StyleSheet.create({})