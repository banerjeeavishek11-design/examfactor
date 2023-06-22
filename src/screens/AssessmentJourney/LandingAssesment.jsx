import { StyleSheet, Text, View, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Divider, Badge, Provider } from 'react-native-paper';
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { Header, Bottomsheet } from '../../components'
import { assessmentType } from './AssessmentType';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import Rightarrow from 'react-native-vector-icons/FontAwesome5';
import { CommonButton } from '../../theme';

const LandingAssesment = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const [isHorizontal, setIsHorizontal] = useState(true);
    const [isHorizontalProduct, setIsHorizontalProduct] = useState(true);
    const [isBottomSheetVisible, setBottomSheetVisible] = React.useState(true);
    const [buttons, setButtons] = useState([
        { id: 1, text: 'All', active: true },
        { id: 2, text: 'Bundle', active: false },
        { id: 3, text: 'Physics', active: false },
        { id: 4, text: 'Mathematics', active: false },
        { id: 5, text: 'Chemistry', active: false },
    ]);
    // const buttonsData = [
    //     { id: 1, text: 'All', active: true },
    //     { id: 2, text: 'Bundle', active: false },
    //     { id: 3, text: 'Physics', active: false },
    //     { id: 4, text: 'Mathematics', active: false },
    //     { id: 5, text: 'Chemistry', active: false },

    // ];
    const handleOpenDrawer = () => {
        console.log('open drawer')
        navigation.dispatch(DrawerActions.openDrawer());
    };
    // const openBottomSheet = () => {
    //     setBottomSheetVisible(true);
    // };
    const closeBottomSheet = () => {
        setBottomSheetVisible(false);
    };
    const toggleScrollDirection = () => {
        setIsHorizontal(!isHorizontal);
    };
    const toggleScrollDirectionProduct = () => {
        setIsHorizontalProduct(!isHorizontalProduct);
    };
    // const handleButtonPress = (id) => {
    //     if (id === 1) {
    //         navigation.navigate('LandingAssessment');
    //     } else if (id === 2) {
    //         navigation.navigate('Practice');
    //     } else if (id === 3) {
    //         navigation.navigate('Home');
    //     }
    // };
    const handleButtonPress = (id) => {
        setButtons((prevButtons) =>
            prevButtons.map((button) => ({
                ...button,
                active: button.id === id,
            }))
        );
    };

    // const handleAnotherFunction = (id) => {
    //     if (id === 1) {
    //         navigation.navigate('SubjectInsights');
    //     } else if (id === 2) {
    //         navigation.navigate('Practice');
    //     } else if (id === 3) {
    //         navigation.navigate('Home');
    //     }
    //     console.log('data')
    // }


    const goToProductInfositeBeforeEnrollingscreen = () => {
        navigation.navigate('ProductInfositeBeforeEnroll');
    }
    const goToAssessmentsScreen = () => {
        navigation.navigate('AssessmentsScreen')
    }



    return (
        <Provider>
            <View style={styles.container}>
                <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
                <View style={{ backgroundColor: '#0D0D1B', paddingBottom: '1%' }}>
                    {/* <Header /> */}
                    <View>
                        <View style={{ paddingLeft: '4%', paddingRight: '4%', marginTop: '5%' }}>
                            <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display,]}>
                                <TouchableOpacity onPress={() => setBottomSheetVisible(true)}>
                                    <View style={[Layout.row]}>
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightRegular, { color: Colors.white }]}>CUET Science</Text>
                                        <Image
                                            style={{ width: 12, height: 8, marginTop: '6%', marginLeft: '6%' }}
                                            source={Images.loginScreenImage.dropdown}
                                            resizeMode={'contain'}
                                        />
                                    </View>
                                </TouchableOpacity>
                                <View style={[Layout.rowHCenter, Layout.justifyContentBetween, Layout.display]}>
                                    <Image
                                        style={{ width: 28, height: 28, marginRight: '5%' }}
                                        source={Images.header.coin}
                                        resizeMode={'contain'}
                                    />
                                    <TouchableOpacity onPress={handleOpenDrawer}>
                                        <Image
                                            style={{ width: 23, height: 23, }}
                                            source={Images.header.user}
                                            resizeMode={'contain'}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>

                    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                        <View style={[Layout.row, { paddingLeft: '2%', marginTop: '4%', }]}>
                            {/* {buttonsData.map((button) => (
                            <TouchableOpacity
                                key={button.id}
                                style={[styles.button, button.active && styles.activeButton]}
                                onPress={() => handleButtonPress(button.id)}
                            >
                                <Text style={[styles.buttonText, button.active && styles.activeButtonText]}>
                                    {button.text}
                                </Text>
                            </TouchableOpacity>
                        ))} */}
                            {buttons.map((button) => (
                                <TouchableOpacity
                                    key={button.id}
                                    style={[
                                        styles.button,
                                        button.active && styles.activeButton,
                                    ]}
                                    // onPress={() => handleButtonPress(button.id)}
                                    onPress={() => {
                                        handleButtonPress(button.id);
                                        // handleAnotherFunction(button.id); // Add your second function here
                                    }}

                                >
                                    <Text
                                        style={[
                                            styles.buttonText,
                                            button.active && styles.activeButtonText,
                                        ]}
                                    >
                                        {button.text}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </View>
                <ScrollView>
                    <View style={{ paddingLeft: '4%', marginTop: '4%', paddingBottom: '25%' }}>
                        <View>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.PRODUCT_PURCHASED.name}</Text>
                                <TouchableOpacity onPress={toggleScrollDirectionProduct}>
                                    <Text style={[Fonts.poppinsMedium, styles.viewAllText,]} >{isHorizontalProduct ? (
                                        <TouchableOpacity >
                                            <View style={[Layout.row]}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                                <Image
                                                    style={{ width: 7, height: 9, marginTop: '8%', marginLeft: '5%' }}
                                                    source={Images.assessment.seeAllArrow}
                                                    resizeMode={'contain'}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    ) : 'Close'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal={isHorizontalProduct} showsHorizontalScrollIndicator={false}>
                                {assessmentType.PRODUCT_PURCHASED.card.map((item, id) => (
                                    <TouchableOpacity key={item.id}>
                                        <View style={isHorizontalProduct ? styles.card : styles.verticalwidth}>
                                            <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                                                <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                                <Image source={{ uri: item.image }} style={styles.image} />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>


                        <View style={[Layout.justifyContentCenter, Layout.alignItemsCenter]}>
                            {/* <LinearGradient
                            colors={['#F0C654', '#F3D678', '#D6BDA6']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{ flex: 1 }}
                        > */}
                            <TouchableOpacity style={styles.referAndearnButton}>
                                <View style={{ padding: '3%' }}>
                                    <View style={[Layout.row, Layout.justifyContentBetween, { marginRight: '3%' }]}>
                                        <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>Refer & Earn 100 coins</Text>
                                        {/* <Image
                                        style={{ width: 16, height: 10, marginTop: '2%', marginLeft: '5%', }}
                                        source={Images.loginScreenImage.rightArrow}
                                        resizeMode={'contain'}
                                    /> */}
                                        <Rightarrow name="arrow-right" color={'black'} size={18} style={{ marginRight: '2%' }} />
                                    </View>
                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>Invite your friends today!</Text>
                                </View>
                            </TouchableOpacity>
                            {/* </LinearGradient> */}
                        </View>

                        <View style={{ marginTop: '4%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.RECOMMENDED.name}</Text>
                                <TouchableOpacity onPress={toggleScrollDirection}>
                                    <Text style={[Fonts.poppinsMedium, styles.viewAllText,]} >{isHorizontal ? (
                                        <TouchableOpacity onPress={goToAssessmentsScreen}>
                                            <View style={[Layout.row]}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                                <Image
                                                    style={{ width: 7, height: 9, marginTop: '8%', marginLeft: '5%' }}
                                                    source={Images.assessment.seeAllArrow}
                                                    resizeMode={'contain'}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    ) : 'Close'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.RECOMMENDED.card.map((item) => (
                                    <TouchableOpacity key={item.id} onPress={goToProductInfositeBeforeEnrollingscreen}>
                                        <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                            <View style={[Layout.row, Layout.justifyContentBetween, { padding: '6%' }]}>
                                                <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                                <Image source={{ uri: item.image }} style={styles.image} />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={{ marginTop: '5%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                                <TouchableOpacity onPress={toggleScrollDirection}>
                                    <Text style={[Fonts.poppinsMedium, styles.viewAllText,]} >{isHorizontal ? (
                                        <TouchableOpacity>
                                            <View style={[Layout.row]}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                                <Image
                                                    style={{ width: 7, height: 9, marginTop: '8%', marginLeft: '4%' }}
                                                    source={Images.assessment.seeAllArrow}
                                                    resizeMode={'contain'}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    ) : 'Close'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.COMBOS.card.map((item) => (
                                    <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '5%' }]}>
                                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                            <Image source={{ uri: item.image }} style={styles.image} />
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={{ marginTop: '5%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                                <TouchableOpacity onPress={toggleScrollDirection}>
                                    <Text style={[Fonts.poppinsMedium, styles.viewAllText,]} >{isHorizontal ? (
                                        <TouchableOpacity>
                                            <View style={[Layout.row]}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                                <Image
                                                    style={{ width: 7, height: 9, marginTop: '8%', marginLeft: '5%' }}
                                                    source={Images.assessment.seeAllArrow}
                                                    resizeMode={'contain'}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    ) : 'Close'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.COMBOS.card.map((item) => (
                                    <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '5%' }]}>
                                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                            <Image source={{ uri: item.image }} style={styles.image} />
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={{ marginTop: '5%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                                <TouchableOpacity onPress={toggleScrollDirection}>
                                    <Text style={[Fonts.poppinsMedium, styles.viewAllText,]} >{isHorizontal ? (
                                        <TouchableOpacity>
                                            <View style={[Layout.row]}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.seeAllTextColor }]}>SEE ALL</Text>
                                                <Image
                                                    style={{ width: 7, height: 9, marginTop: '8%', marginLeft: '5%' }}
                                                    source={Images.assessment.seeAllArrow}
                                                    resizeMode={'contain'}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    ) : 'Close'}</Text>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.COMBOS.card.map((item) => (
                                    <View style={isHorizontal ? styles.card : styles.verticalwidth} key={item.id}>
                                        <View style={[Layout.row, Layout.justifyContentBetween, { padding: '5%' }]}>
                                            <Text style={[styles.description, Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                            <Image source={{ uri: item.image }} style={styles.image} />
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>

                    </View>
                </ScrollView >
                <Bottomsheet isBottomSheetVisible={isBottomSheetVisible} onDismiss={() => setBottomSheetVisible(false)} />
            </View >
        </Provider>
    )
}

export default LandingAssesment

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.screenBackgroundColor,
    },
    examTypeText: {
        fontSize: 22,
        color: '#31569A',
        fontStyle: 'normal',
        lineHeight: 33,
        fontWeight: 500,
    },
    viewAllText: {
        fontSize: 14,
        color: '#F26D0C',
        fontStyle: 'normal',
        lineHeight: 21,
        fontWeight: 400,
        textDecorationLine: 'underline'
    },
    card: {
        backgroundColor: '#222230',
        borderRadius: 16,
        margin: 12,
        marginLeft: 0,
        marginTop: 0,
        width: 241,
        height: 'auto',
        borderWidth: 1,
        elevation: 2
    },
    image: {
        width: 69,
        height: 62,
        borderRadius: 12
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 18,
        marginBottom: 10,
        fontFamily: 'Poppins-Regular',
        lineHeight: 27,
        color: "#0A1F44"
    },
    subtitle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        color: '#69788C',
        fontStyle: 'normal',
        marginLeft: '2%'
    },
    description: {
        fontFamily: 'Poppins-Regular',
        marginTop: '3%',
        height: '90',
        width: '60%',
        flexWrap: 'wrap'
    },
    verticalwidth: {
        backgroundColor: 'white',
        borderRadius: 5,
        marginTop: '3%',
        width: '100%',
        borderColor: '#E2E2E2',
        borderWidth: 1,
        elevation: 2
    },
    referAndearnButton: {
        width: '95%',
        height: 67,
        borderRadius: 16,
        backgroundColor: '#F0C654',
        marginTop: '2%',
        marginLeft: '1%',
        marginRight: '4%'
    },
    linearGradient: {
        flex: 1,
        paddingLeft: 15,
        paddingRight: 15,
        borderRadius: 5
    },
    buttonText: {
        fontSize: 18,
        fontFamily: 'Gill Sans',
        textAlign: 'center',
        margin: 10,
        color: '#ffffff',
        backgroundColor: 'transparent',
    },
    button: {
        height: 42,
        borderRadius: 12,
        backgroundColor: '#22222F',
        paddingLeft: 20,
        paddingRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 6,
        borderWidth: 1,
        borderColor: '#22222F',
    },
    activeButton: {
        borderColor: '#27D4FA',
    },
    buttonText: {
        color: '#94939B',
    },
    activeButtonText: {
        color: '#27D4FA',
    },
})