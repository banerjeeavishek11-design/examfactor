import { StyleSheet, Text, View, } from 'react-native'
import React, { useEffect } from 'react'
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import { ScrollView } from 'react-native-gesture-handler';
import { CommonButton } from '../../theme';
import Rightarrow from 'react-native-vector-icons/AntDesign';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getChooseYourGoalData } from '../../services/chooseYourGoalService';
import { showChooseYourGoalData } from '../../store/chooseYourGoalData';

const Category = ({ navigation }) => {
    const { Layout, Images, Fonts, Common } = useTheme();
    const dispatch = useDispatch();
    const getChooseYourGoalDataFromRedux = useSelector((state) => state.chooseYourGoalData.chooseYourGoalDataContainer)

    useEffect(() => {
        getChooseYourGoalDataByToken()
    }, [])


    const gotoHomeScreen = () => {
        navigation.navigate('AuthorizecStack')
    }


    const getChooseYourGoalDataByToken = async () => {
        try {
            const accessToken = await AsyncStorage.getItem('accessToken');
            let chooseYourGoalData = await getChooseYourGoalData(accessToken);
            let storeChooseYourGoalDataInRedux = chooseYourGoalData.data
            dispatch(showChooseYourGoalData(storeChooseYourGoalDataInRedux))
        } catch (error) {
            console.log('consolefromCategory', error)
        }
    }


    


    // let getChooseExamFromGoal = getChooseYourGoalDataFromRedux.map((ele) => ele.exams)
    // console.log('getChooseExamFromGoal', getChooseExamFromGoal)

    return (
        <View style={styles.container}>
            <ScrollView>
                <View style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '10%' }}>
                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white, fontFamily: 'Poppins-Bold' }]}>Choose your goal</Text>
                </View>
                {getChooseYourGoalDataFromRedux.map((ele, i) => (
                    <View key={i} style={{ paddingRight: '4%', paddingLeft: '4%', marginTop: '5%' }}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.textGray }]}>{ele.displayValue}</Text>
                        {ele.exams.map((item, i) =>
                            <View key={i}>
                                <CommonButton
                                    title={item.displayValue}
                                    onPress={gotoHomeScreen}
                                    icon={<Rightarrow name="arrowright" color={'#27D4FA'} size={20} />}
                                    titleColor={Colors.white}
                                />
                            </View>
                        )}
                    </View>
                ))}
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