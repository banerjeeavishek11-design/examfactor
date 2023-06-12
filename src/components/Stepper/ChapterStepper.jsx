import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useTheme } from '../../hooks';
import { TouchableOpacity } from 'react-native-gesture-handler';


const data = [
    { id: 1, chapterName: 'Electric Flux', chapterTopic: '', completedStatus: 2 },
    { id: 2, chapterName: 'Electric charges and their conservation', chapterTopic: '', completedStatus: 2 },
    { id: 3, chapterName: 'Heating effect of electric current and its applications', chapterTopic: 'Electric field', completedStatus: 1 },
    { id: 4, chapterName: 'Electric potential', chapterTopic: '', completedStatus: 0 },
    { id: 5, chapterName: 'Conductor & insulators', chapterTopic: '', completedStatus: 0 },
    { id: 5, chapterName: 'Electric Flux', chapterTopic: '', completedStatus: 0 },
]

const ChapterStepper = () => {
    const { Layout, Images, Fonts } = useTheme();

    const buttonClick = (index) => {
        console.log(index)
    }

    return (
        <View style={[{ display: 'flex', marginTop: '8%' }, Layout.col]}>
            {data.map((ele, index) =>
                <View key={index} style={[{ display: 'flex', }, { backgroundColor: ele.completedStatus === 1 ? '' : null }, Layout.row, Layout.justifyContentBetween,]}>
                    <View style={[{ display: 'flex', width: '70%' }, Layout.row]}>
                        <View style={{ alignItems: 'center' }}>
                            <View style={[{ display: 'flex', }, Layout.row, Layout.alignItemsCenter]}>
                                <View style={[styles.stepperBox, { borderColor: ele.completedStatus === 0 ? '#4E4E58' : '', backgroundColor: ele.completedStatus === 2 ? '#3DD598' : '', }]}>
                                    {ele.completedStatus == 2 ? (
                                        <AntDesign name="check" color={'black'} size={18} />
                                    ) : ele.completedStatus === 1 ? (
                                        <Image
                                            source={Images.practiceJourney.stepperAnimatedIcon}
                                            style={[
                                                styles.buttonImage,
                                                { width: 70, height: 70, },
                                            ]}
                                        />
                                    ) : null}


                                </View>
                            </View>
                            <View>
                                {(index != (data.length - 1)) ? (
                                    <View style={[styles.stepperBoxVerticalLine, { backgroundColor: ele.completedStatus === 2 ? "#3DD598" : "#4E4E58" }]}>
                                    </View>
                                ) : null}
                            </View>

                        </View>
                        <View style={{ marginLeft: '10%', }}>
                            {ele.chapterTopic ? (
                                <Text style={{ color: ele.completedStatus === 1 ? '#27D4FA' : null }}>{ele.chapterTopic}</Text>
                            ) : null}
                            <Text style={[styles.stepperText, { color: ele.completedStatus === 2 ? '#3DD598' : '#FFFFFF' }]}>{ele.chapterName}</Text>
                        </View>

                    </View>
                    <View>
                        <TouchableOpacity onPress={() => buttonClick(index)}>
                            <AntDesign name="right" color={ele.completedStatus === 2 ? '#3DD598' : ele.completedStatus === 1 ? "#27D4FA" : '#FFFFFF'} size={18} co />
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>

    )
}

export default ChapterStepper

const styles = StyleSheet.create({
    stepperBox: {
        width: 25,
        height: 25,
        borderRadius: 15,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepperBoxVerticalLine: {
        width: 1,
        height: 70,
        backgroundColor: '#3DD598',
    },
    stepperText: {
        textAlign: 'justify'
    }
})




