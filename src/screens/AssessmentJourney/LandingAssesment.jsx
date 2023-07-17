import { StyleSheet, Text, View, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Badge, Provider } from 'react-native-paper';
import { Colors } from '../../theme/Variables'
import { useTheme } from '../../hooks';
import { ChangeYourCategoryBottomSheet, ReferandearnBottomsheet } from '../../components'
import { assessmentType } from './AssessmentType';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useSelector } from 'react-redux';
import moment from 'moment';

const LandingAssesment = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    // const getAssessmentDataFromReduxForAssessment = useSelector((state) => state.assessmentData.assessmentsDataContainer)
    const getProductDataFromReduxForProduct = useSelector((state) => state.productData.productsDataContainer)
    const [isHorizontal, setIsHorizontal] = useState(true);
    const [isHorizontalProduct, setIsHorizontalProduct] = useState(true);
    const [changeYourCategoryBottomsheetVisible, setchangeYourCategoryBottomsheetVisible] = React.useState(false);
    const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] = React.useState(false);
    const [coinCount, setCoinCount] = useState(200);
    const [assesmentsData, setAssessmentsData] = useState([])


    // const productsData = getProductDataFromReduxForProduct.map((ele) => ele.prodctRating)
    // console.log('rating', productsData)
    // const queryString = productsData.join(',');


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
        navigation.dispatch(DrawerActions.openDrawer());
    };

    const toggleScrollDirection = () => {
        setIsHorizontal(!isHorizontal);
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
    // const goToProductInfositeBeforeEnrollingscreen = () => {
    //     navigation.navigate('ProductInfositeBeforeEnroll');
    // }

    const goToProductPurchasedScreen = () => {
        navigation.navigate('ProductPurchased')
    }
    const goToRecommendedScreen = () => {
        navigation.navigate('Recommended')
    }

    const goToCoinScreen = () => {
        navigation.navigate('Coins');
    };
    const handleButtonClick = (image, title, rating, launchDate) => {
        navigation.navigate('ProductInfositeBeforeEnroll', { image, title, rating, launchDate });
    };
    const goToReportScreen = () => {
        navigation.navigate('ReportScreen')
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
                                <TouchableOpacity onPress={() => setchangeYourCategoryBottomsheetVisible(true)}>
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
                                    <TouchableOpacity onPress={goToCoinScreen}>
                                        <View>
                                            <Image
                                                style={{ width: 28, height: 28, marginRight: '5%', marginTop: '20%' }}
                                                source={Images.header.coin}
                                                resizeMode={'contain'}
                                            />
                                            <Badge
                                                style={{ position: 'absolute', top: -10, height: '20', width: 'auto', right: 3, backgroundColor: '#E53777', fontSize: 12, fontWeight: '600', }}
                                                visible={coinCount > 0}
                                                size={18}
                                            >
                                                {coinCount}
                                            </Badge>
                                        </View>
                                    </TouchableOpacity>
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
                    <View style={[Layout.paddingForFullScreen, { paddingBottom: '30%' }]}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.PRODUCT_PURCHASED.name}</Text>
                            <TouchableOpacity onPress={goToProductPurchasedScreen}>
                                <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                    <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, marginRight: 5 }]}>SEE ALL</Text>
                                    <Image
                                        style={{ width: 7, height: 11, top: '-1' }}
                                        source={Images.assessment.seeAllArrow}
                                        resizeMode="contain"
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                        <ScrollView horizontal={isHorizontalProduct} showsHorizontalScrollIndicator={false}>
                            {assessmentType.PRODUCT_PURCHASED.card.map((item, id) => (
                                <TouchableOpacity key={item.id}>
                                    <View style={[styles.card]}>
                                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                            <View style={{ width: '60%' }}>
                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '2%' }]}>{item.duration}</Text>
                                            </View>
                                            <Image source={{ uri: item.image }} style={styles.image} />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <View style={[Layout.justifyContentCenter, Layout.alignItemsCenter, { marginTop: '3%' }]}>
                            <TouchableOpacity style={[styles.referAndearnButton, Layout.fullWidth, Layout.paddingForCard, { height: 75, backgroundColor: Colors.referAndEarnButton, borderRadius: 16, }]} onPress={() => setreferAndEarnBottomsheetVisible(true)}>
                                <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                                    <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}>Refer & Earn 100 coins</Text>
                                    <FontAwesome5 name="arrow-right" color={'black'} size={20} />
                                </View>
                                <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>Invite your friends today!</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginTop: '6%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.RECOMMENDED.name}</Text>
                                <TouchableOpacity onPress={goToRecommendedScreen}>
                                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                        <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, marginRight: 5 }]}>SEE ALL</Text>
                                        <Image
                                            style={{ width: 7, height: 11, top: '-1' }}
                                            source={Images.assessment.seeAllArrow}
                                            resizeMode="contain"
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>

                            <View style={{ flexDirection: 'row', marginHorizontal: 0 }}>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {getProductDataFromReduxForProduct.map((item, index) => {
                                        const launchDate = moment(item.launchDate).format('LL');
                                        const startDate = moment(item.startDate);
                                        const endDate = moment(item.endDate);
                                        const durationInMonths = endDate.diff(startDate, 'months');
                                        const durationInDays = endDate.diff(startDate, 'days') % 30;
                                        let durationText = '';
                                        if (durationInMonths > 0) {
                                            durationText += `${durationInMonths} month${durationInMonths > 1 ? 's' : ''}`;
                                        }
                                        if (durationInDays > 0) {
                                            durationText += `${durationText.length > 0 ? ' ' : ''}${durationInDays} day${durationInDays > 1 ? 's' : ''}`;
                                        }
                                        return (
                                            <TouchableOpacity key={index} onPress={() => handleButtonClick(item.imageUrl, item.productName, item.prodctRating, launchDate)}>
                                                <View style={[styles.card, { marginRight: 10 }]}>
                                                    {item.id === "1124940175080177664" ? (
                                                        <View style={styles.getRewardView}>
                                                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.white }]}>MOST POPULAR</Text>
                                                        </View>
                                                    ) : null}
                                                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                                        <View style={{ width: '60%' }}>
                                                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.productName}</Text>
                                                            <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '5%' }]}>{durationText}</Text>
                                                            {/* <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '5%' }]}>{durationInMonths} months {durationInDays} days</Text> */}
                                                            <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, { marginTop: '5%' }]}>
                                                                <View style={[Layout.row, Layout.alignItemsCenter]}>
                                                                    <Image
                                                                        style={{ width: 14, height: 14, marginRight: '6%', marginLeft: '4%' }}
                                                                        source={Images.header.coin}
                                                                        resizeMode="contain"
                                                                    />
                                                                    <View style={styles.overlay} />
                                                                    <Text style={[styles.text, styles.lineThrough]}>120</Text>
                                                                </View>
                                                                <Image
                                                                    style={{ width: 14, height: 14, marginRight: '6%', marginLeft: '4%' }}
                                                                    source={Images.header.coin}
                                                                    resizeMode={'contain'}
                                                                />
                                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.coinTextColor, marginRight: '4%', marginLeft: '-2%' }]}>90</Text>
                                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginRight: '4%' }]}>or</Text>
                                                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginRight: '4%', marginLeft: '' }]}>₹90</Text>
                                                            </View>
                                                        </View>
                                                        <Image source={{ uri: item.imageUrl }} style={styles.image} />
                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                        )
                                    })}
                                </ScrollView>
                            </View>

                        </View>
                        <View style={{ marginTop: '3%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                                <TouchableOpacity onPress={goToReportScreen}>
                                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                        <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, marginRight: 5 }]}>SEE ALL</Text>
                                        <Image
                                            style={{ width: 7, height: 11, top: '-1' }}
                                            source={Images.assessment.seeAllArrow}
                                            resizeMode="contain"
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.COMBOS.card.map((item) => (
                                    <TouchableOpacity key={item.id}>
                                        <View style={[styles.card]}>
                                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                                <View style={{ width: '60%' }}>
                                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '2%' }]}>{item.duration}</Text>
                                                </View>
                                                <Image source={{ uri: item.image }} style={styles.image} />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={{ marginTop: '3%' }}>
                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween]}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, Fonts.textUppercase, { color: Colors.textGray }]}>{assessmentType.COMBOS.name}</Text>
                                <TouchableOpacity >
                                    <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
                                        <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, marginRight: 5 }]}>SEE ALL</Text>
                                        <Image
                                            style={{ width: 7, height: 11, top: '-1' }}
                                            source={Images.assessment.seeAllArrow}
                                            resizeMode="contain"
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {assessmentType.COMBOS.card.map((item) => (
                                    <TouchableOpacity key={item.id}>
                                        <View style={[styles.card]}>
                                            <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                                                <View style={{ width: '60%' }}>
                                                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>{item.content}</Text>
                                                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.streakTextColor, marginTop: '2%' }]}>{item.duration}</Text>
                                                </View>
                                                <Image source={{ uri: item.image }} style={styles.image} />
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </ScrollView >
                <ChangeYourCategoryBottomSheet setchangeYourCategoryBottomsheetVisible={setchangeYourCategoryBottomsheetVisible} changeYourCategoryBottomsheetVisible={changeYourCategoryBottomsheetVisible} />
                <ReferandearnBottomsheet setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible} referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible} />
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
        backgroundColor: Colors.CardBackgroundColor,
        width: '271',
        borderRadius: 16,
        height: '124',
        margin: 12,
        marginLeft: 0,
        padding: '6%'
    },
    getRewardView: {
        width: 'auto',
        height: '20',
        borderRadius: 3,
        justifyContent: 'center',
        padding: '1%',
        paddingLeft: '1%',
        backgroundColor: Colors.getRewardCardBackgroundColor,
        position: 'absolute',
        top: -10,
        left: 12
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
        marginTop: '0%',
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
    // referAndearnButton: {
    //     width: '95%',
    //     height: 67,
    //     borderRadius: 16,
    //     backgroundColor: '#F0C654',
    //     marginTop: '2%',
    //     marginLeft: '1%',
    //     marginRight: '4%'
    // },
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
    overlay: {
        position: 'absolute',
        backgroundColor: 'white',
        height: 1,
        width: '85%',
    },
    text: {
        fontSize: 14,
        color: 'white',
        marginLeft: '-2%',
        fontWeight: '700'
    },
    lineThrough: {
        // textDecorationLine: 'line-through',
    },
})