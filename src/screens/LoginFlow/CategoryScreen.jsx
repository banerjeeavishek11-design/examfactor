import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import Rightarrow from 'react-native-vector-icons/AntDesign';

const buttons = {
    CUET: {
        name: 'CUET',
        buttonDetails: [
            { id: 1, title: 'Science' },
            { id: 2, title: 'Commerce' },
            { id: 3, title: 'Humanities' },
            { id: 4, title: 'Compulsary' },
        ]
    },
    CBSE: {
        name: 'CBSE',
        buttonDetails: [
            { id: 5, title: 'Class IX' },
            { id: 6, title: 'Class X' },
        ]
    },
    ICSE: {
        name: 'ICSE',
        buttonDetails: [
            { id: 7, title: 'Class IX' },
            { id: 8, title: 'Class X' },
        ]
    },
    ICSE: {
        name: 'ICSE',
        buttonDetails: [
            { id: 7, title: 'Class IX' },
            { id: 8, title: 'Class X' },
        ]
    },
}

const Category = ({ navigation }) => {
    const { Layout, Images, Fonts, Common } = useTheme();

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
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.CUET.name}</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', }}>
                    {buttons.CUET.buttonDetails.map((ele) =>
                        <View key={ele.id}>
                            <CommonButton title={ele.title}
                                subTitle={ele.subtitle}
                                onPress={gotoDropdown}
                                icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                titleColor={Colors.white}
                            // subTitleColor={Colors.buttonTextColor}
                            />
                        </View>
                    )}
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.CBSE.name}</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', }}>
                    {buttons.CBSE.buttonDetails.map((ele) =>
                        <View key={ele.id}>
                            <CommonButton title={ele.title}
                                subTitle={ele.subtitle}
                                onPress={() => console.log('category')}
                                icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                titleColor={Colors.white}
                            />
                        </View>
                    )}
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.ICSE.name}</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', paddingBottom: '5%' }}>
                    {buttons.ICSE.buttonDetails.map((ele) =>
                        <View key={ele.id}>
                            <CommonButton title={ele.title}
                                subTitle={ele.subtitle}
                                onPress={() => console.log('category')}
                                icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                titleColor={Colors.white}
                            />
                        </View>
                    )}
                </View>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{buttons.ICSE.name}</Text>
                </View>
                <View style={{ paddingRight: '5%', paddingLeft: '5%', paddingBottom: '5%' }}>
                    {buttons.ICSE.buttonDetails.map((ele) =>
                        <View key={ele.id}>
                            <CommonButton title={ele.title}
                                subTitle={ele.subtitle}
                                onPress={() => console.log('category')}
                                icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} style={{ marginTop: '2%' }} />}
                                titleColor={Colors.white}
                            />
                        </View>
                    )}
                </View>
            </ScrollView>
        </View>
    )
}

export default Category;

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
    },
    textstyle: {
        fontSize: 14,
        fontWeight: 700,
        color: Colors.white
    }

})