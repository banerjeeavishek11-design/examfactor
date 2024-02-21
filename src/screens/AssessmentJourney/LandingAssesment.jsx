import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Opacity } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import {
  ChangeYourCategoryBottomSheet,
  ReferandearnBottomsheet,
  Header,
} from '../../components';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { getProductsData } from '../../services/productService';
import { showProductsData } from '../../store/productData';
import { getMyPurchasedProducts } from '../../services/studentService';
import { showPurchasedProduct } from '../../store/purchasedProduct';
import { notifyMessage } from '../../utils/error-toast-API';
import { userActivity } from '../../utils/userActivity';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';

const LandingAssesment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const dispatch = useDispatch();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [allProduct, setAllProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterData, setFilterData] = useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [showProductInCategorized, setShowProductInCategorized] = useState([]);
  const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);
  const [allPurchaseProduct, setAllPurchaseProduct] = useState([]);
  const [allCategorizedProduct, setAllCategorizedProduct] = useState([]);


  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const goToProductPurchasedScreen = () => {
    navigation.navigate('ProductPurchased');
  };
  const goToRecommendedScreen = (item) => {
    navigation.navigate('Recommended', { item, tagName: '' });
  };

  const goToCoinScreen = () => {
    navigation.navigate('Coins');
  };

  const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
    productId
  ) => {
    navigation.navigate('ProductInfositeAfterEnroll', { productId });
  };

  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate('ProductInfositeBeforeEnroll', { productId });
  };

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  useFocusEffect(
    React.useCallback(() => {
      const tabPath = '/post-login/AssessmentTab';
      userActivity(tabPath);
      getData();
      createFilterList();
    }, [selectedGoals])
  );

  useEffect(() => {
    getData();
    createFilterList();
    const tabPath = '/post-login/AssessmentTab';
    userActivity(tabPath);
  }, [selectedGoals]);

  useEffect(() => {
    dispatch(showPurchasedProduct(studentPurchasedProduct));
  }, [studentPurchasedProduct]);

  const getData = async () => {
    try {
      setIsLoading(true);
      const accessToken = await AsyncStorage.getItem('accessToken');
      const params = {
        active: true,
        catagoryCode: selectedGoals[0].categoryName,
        examId: selectedGoals[0].exams[0].examId,
        keyFeature: 'ASSESSMENT',
        state: 'PUBLISHED',
        size: 30,
      };
      const [purchasedProductsResponse, allProductsResponse] =
        await Promise.all([
          getMyPurchasedProducts(accessToken),
          getProductsData(accessToken, params),
        ]);
      const purchasedProductsBeforeFilter = purchasedProductsResponse.data;
      const allProductsBeforeFilter = allProductsResponse.data?.content;
      const purchasedProductAfterFilter = purchasedProductsBeforeFilter.filter(
        (purchasedProduct) =>
          purchasedProduct?.prop?.product?.keyFeature === 'ASSESSMENT'
      );
      const allProductsAfterFilter = allProductsBeforeFilter.filter(
        (product) =>
          (product?.productType === 'BASE' ||
            product?.productType === 'HYBRID') &&
          product?.keyFeature === 'ASSESSMENT'
      );

      allProductsAfterFilter.sort(
        (a, b) => a.productTagDisplaySequence - b.productTagDisplaySequence
      );

      setStudentPurchasedProduct(purchasedProductAfterFilter);
      setAllPurchaseProduct(purchasedProductAfterFilter);
      const notPurchasedProducts = allProductsAfterFilter.filter((product) => {
        return !purchasedProductAfterFilter.some(
          (purchasedProduct) => purchasedProduct.prop.product?.id === product.id
        );
      });

      const categorizedProducts = notPurchasedProducts.reduce(
        (acc, product) => {
          const tag = product.productTag;
          const existingEntry = acc.find((entry) => entry.tag === tag);
          if (existingEntry) {
            existingEntry.products.push(product);
          } else {
            acc.push({
              tag: tag,
              products: [product],
            });
          }
          return acc;
        },
        []
      );
      setShowProductInCategorized(categorizedProducts);
      setAllCategorizedProduct(categorizedProducts);
      dispatch(showProductsData(categorizedProducts));
      setIsLoading(false);
    } catch (error) {
      if (error?.response?.status === 401 || error?.code === 'invalid_grant') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
        AsyncStorage.removeItem('accessToken');
        notifyMessage('Login required');
      } else {
        notifyMessage('Something went wrong while showing product');
      }
      console.error('Error fetching while purchased product:', error);
    }
  };

  const transFormProductTagName = (originalTagName) => {
    let customName = '';
    if (originalTagName == 'AITS') {
      customName = 'ALL INDIA TEST SERIES';
    } else if (originalTagName == 'MAHAPACK') {
      customName = 'MAHAPACK';
    } else if (originalTagName == 'STEP_BY_STEP_TEST') {
      customName = 'STEP BY STEP TEST';
    }
    return customName;
  };

  const createFilterList = () => {
    let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
      let obj = { ...ele, isChecked: false };
      return obj;
    });
    let filterTypeList = [
      { subject: 'ALL', isChecked: true, subjectId: 'ALL' },
      ...allSubjectList,
    ];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((ele) => (ele.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    if (element.subjectId === 'ALL') {
      setStudentPurchasedProduct(allPurchaseProduct);
      setShowProductInCategorized(allCategorizedProduct);
    } else {
      const filteredPurchasedProducts = allPurchaseProduct.filter((product) => {
        return product?.prop?.product?.productLineItems[0].subjects.some(
          (subject) => subject.id === element.subjectId
        );
      });
      setStudentPurchasedProduct(filteredPurchasedProducts);
      const filteredCategorizedProduct = allCategorizedProduct.map((ele) => {
        let matchProductBySubject = ele?.products?.filter((product) => {
          if (
            product?.productLineItems[0]?.subjects?.findIndex(
              (subject) => subject.id === element.subjectId
            ) != -1
          ) {
            return product;
          }
        });
        let obj = { tag: ele.tag, products: matchProductBySubject };
        return obj;
      });
      setShowProductInCategorized(filteredCategorizedProduct);
    }
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor='#0D0D1B' barStyle='light-content' />
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator
            size='large'
            color={Colors.buttonBackgroundColor}
          />
        </View>
      ) : (
        <View>
          <View style={{ backgroundColor: '#0D0D1B', paddingBottom: '1%' }}>
            <Header
              goToCoinScreen={goToCoinScreen}
              openCategoryBottomSheet={openCategoryBottomSheet}
            />
            <ScrollView
              ref={scrollViewRef}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <View
                style={[
                  Layout.row,
                  {
                    marginVertical: '0%',
                  },
                ]}
              >
                {filterData.map((ele, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.button,
                      {
                        borderColor: Colors.buttonBorderColor,
                        borderWidth: ele.isChecked == true ? 2 : 0,
                      },
                    ]}
                    onPress={() => {
                      handleButtonPress(i, ele);
                    }}
                  >
                    <Text
                      style={[
                        ele.isChecked == true
                          ? styles.activeButton
                          : styles.buttonText,
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                      ]}
                    >
                      {ele.subject}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            contentContainerStyle={{ paddingBottom: '50%' }}
          >
            <ScrollView>
              <View
                style={[Layout.paddingForFullScreen, { paddingBottom: '10%' }]}
              >
                {studentPurchasedProduct?.length > 0 ? (
                  <View
                    style={[
                      Layout.display,
                      Layout.row,
                      Layout.justifyContentBetween,
                    ]}
                  >
                    <Text
                      style={[
                        Fonts.fontSizeTiny,
                        Fonts.fontWeightLarge,
                        Fonts.textUppercase,
                        { color: Colors.textGray },
                      ]}
                    >
                      PRODUCT PURCHASED
                    </Text>
                    <TouchableOpacity onPress={goToProductPurchasedScreen}>
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.alignItemsCenter,
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontWeightTiny,
                            Fonts.fontWeightLarge,
                            {
                              color: Colors.buttonTextColor,
                              marginRight: 5,
                            },
                          ]}
                        >
                          SEE ALL
                        </Text>
                        <Image
                          style={{ width: 7, height: 11, top: -1 }}
                          source={Images.assessment.seeAllArrow}
                          resizeMode='contain'
                        />
                      </View>
                    </TouchableOpacity>
                  </View>
                ) : null}

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {studentPurchasedProduct?.map((item, i) => {
                    const studentTenure = item.prop.product?.studentTenure;
                    const tenureInDays = studentTenure
                      ? studentTenure * 30
                      : null;
                    const endDate = item?.endDate;
                    const remainingDays = moment(endDate).diff(
                      moment(),
                      'days'
                    );
                    return (
                      <TouchableOpacity
                        key={i}
                        onPress={() =>
                          gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
                            item.productId
                          )
                        }
                        style={[
                          Layout.fullHeight,
                          {
                            backgroundColor: Colors.CardBackgroundColor,
                            height: 100,
                            borderRadius: 14,
                            width: 241,
                            margin: 12,
                            marginTop: 6,
                            paddingBottom: '4%',
                            marginBottom: 5,
                            marginLeft: 0,
                          },
                        ]}
                      >
                        <View style={[Layout.row]}>
                          <View style={[{ width: '60%' }]}>
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                {
                                  color: Colors.white,
                                  marginLeft: '8%',
                                  marginTop: '5%',
                                },
                              ]}
                              numberOfLines={2}
                              ellipsizeMode='tail'
                            >
                              {item?.prop?.product?.productName}
                            </Text>
                            <Text
                              style={[
                                Fonts.fontSizeSmall,
                                Fonts.fontWeightSmall,
                                {
                                  color: Colors.streakTextColor,
                                  top: 5,
                                  marginLeft: '8%',
                                },
                              ]}
                            >
                              Expiring in {remainingDays + 1} days
                            </Text>
                          </View>
                          <View
                            style={[
                              Layout.alignItemsEnd,
                              { width: '36%', marginTop: '5%' },
                            ]}
                          >
                            <Image
                              source={{ uri: item?.prop?.product?.imageUrl }}
                              style={styles.image}
                            />
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <View style={[{ marginTop: "3%" }]}>
                <TouchableOpacity
                  onPress={() => setreferAndEarnBottomsheetVisible(true)}
                >
                  <LinearGradient
                    start={{ x: 0.0, y: 0.0 }}
                    end={{ x: 1.0, y: 0.0 }}
                    colors={["#F0C654", "#F3D678", "#D6BDA6"]}
                    style={[
                      Layout.fullWidth,
                      Layout.paddingForCard,
                      {
                        borderRadius: 16,
                        height: 67,
                        paddingTop: "2%",
                      },
                    ]}
                  >
                    <View
                      style={[
                        Layout.row,
                        Layout.alignItemsCenter,
                        Layout.justifyContentBetween,
                      ]}
                    >
                      <Text
                        style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge]}
                      >
                        Refer & Earn 100 coins
                      </Text>
                      <Image
                        style={{ width: 23, height: 12 }}
                        source={Images.homeScreen.referRightArrow}
                        resizeMode={"contain"}
                      />
                    </View>
                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall]}>
                      Invite your friends today!
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>


                {showProductInCategorized?.length === 0 ? (
                  <Text
                    style={{
                      textAlign: 'center',
                      marginTop: '50%',
                      fontSize: 18,
                      fontWeight: '700',
                      color: 'white',
                    }}
                  >
                    Product not found
                  </Text>
                ) : (
                  <>
                    {showProductInCategorized.map((item, i) => (
                      <View style={{}} key={i}>
                        {item?.products?.length > 0 ? (
                          <View
                            style={[
                              Layout.display,
                              Layout.rowHCenter,
                              Layout.justifyContentBetween,
                              { top: '3%' },
                            ]}
                          >
                            <Text
                              style={[
                                Fonts.fontSizeTiny,
                                Fonts.fontWeightLarge,
                                Fonts.textUppercase,
                                { color: Colors.textGray },
                              ]}
                            >
                              {transFormProductTagName(item.tag)}
                            </Text>

                            <TouchableOpacity
                              onPress={() => goToRecommendedScreen(item)}
                            >
                              <View
                                style={[
                                  Layout.display,
                                  Layout.row,
                                  Layout.alignItemsCenter,
                                ]}
                              >
                                <Text
                                  style={[
                                    Fonts.fontWeightTiny,
                                    Fonts.fontWeightLarge,
                                    {
                                      color: Colors.buttonTextColor,
                                      marginRight: 5,
                                    },
                                  ]}
                                >
                                  SEE ALL
                                </Text>
                                <Image
                                  style={{ width: 7, height: 11 }}
                                  source={Images.assessment.seeAllArrow}
                                  resizeMode='contain'
                                />
                              </View>
                            </TouchableOpacity>
                          </View>
                        ) : null}

                        <ScrollView
                          style={[Layout.display, Layout.row]}
                          horizontal
                          showsHorizontalScrollIndicator={false}
                        >
                          {item?.products?.map((ele, index) => (
                            <TouchableOpacity
                              style={{ top: 5 }}
                              key={index}
                              onPress={() =>
                                gotoProductInfositeBeforeEnrollScreen(ele.id)
                              }
                            >
                              <View
                                style={[
                                  styles.card,
                                  Layout.paddingForCard,
                                  { paddingBottom: '10%' },
                                ]}
                              >
                                <View style={[Layout.row]}>
                                  <View style={[{ width: '60%' }]}>
                                    <Text
                                      style={[
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge,
                                        {
                                          color: Colors.white,
                                          marginTop: '6%',
                                        },
                                      ]}
                                      numberOfLines={2}
                                      ellipsizeMode='tail'
                                    >
                                      {ele.productName}
                                    </Text>
                                    <Text
                                      style={[
                                        Fonts.fontSizeSmall,
                                        Fonts.fontWeightSmall,
                                        {
                                          color: Colors.streakTextColor,
                                          top: 5,
                                        },
                                      ]}
                                    >
                                      {ele.studentTenure} months
                                    </Text>
                                  </View>
                                  <View
                                    style={[
                                      Layout.alignItemsEnd,
                                      { width: '40%', marginTop: '3%' },
                                    ]}
                                  >
                                    <Image
                                      source={{ uri: ele.imageUrl }}
                                      style={styles.image}
                                    />
                                  </View>
                                </View>
                                <View
                                  style={[
                                    Layout.rowHCenter,
                                    { marginTop: '4%' },
                                  ]}
                                >
                                  {ele?.totalPriceAfterDiscount !=
                                  ele?.totalPrice ? (
                                    <View style={[Layout.rowHCenter]}>
                                      <Image
                                        style={{
                                          width: 18,
                                          height: 18,
                                          marginRight: '0%',
                                          marginLeft: '4%',
                                        }}
                                        source={Images.header.coin}
                                        resizeMode='contain'
                                      />
                                      <View style={styles.overlay} />
                                      <Text
                                        style={[
                                          styles.text,
                                          { left: 3, color: '#FEE98D' },
                                        ]}
                                      >
                                        {Math.floor(ele?.totalPrice)}
                                      </Text>
                                    </View>
                                  ) : null}

                                  <View style={[Layout.rowHCenter]}>
                                    <Image
                                      style={{
                                        width: 20,
                                        height: 20,
                                        // left: 10,
                                      }}
                                      source={Images.header.coin}
                                      resizeMode='contain'
                                    />
                                    <Text
                                      style={[
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge,
                                        { left: 5, color: Colors.white },
                                      ]}
                                    >
                                      {Math.floor(ele?.totalPriceAfterDiscount)}
                                    </Text>
                                  </View>

                                  <View style={[Layout.rowHCenter]}>
                                    <Text
                                      style={[
                                        Fonts.fontSizeSmall,
                                        Fonts.fontWeightSmall,
                                        {
                                          color: Colors.white,
                                          opacity: Opacity.opacity,
                                          top: 2,
                                          left: 10,
                                        },
                                      ]}
                                    >
                                      or
                                    </Text>
                                    <Text
                                      style={[
                                        Fonts.fontSizeTiny,
                                        Fonts.fontWeightLarge,
                                        { left: 15, color: Colors.white },
                                      ]}
                                    >
                                      ₹
                                      {Math.floor(ele?.totalPriceAfterDiscount)}
                                    </Text>
                                  </View>
                                </View>
                              </View>
                            </TouchableOpacity>
                          ))}
                        </ScrollView>
                      </View>
                    ))}
                  </>
                )}
              </View>
            </ScrollView>
          </ScrollView>
        </View>
      )}

      <ChangeYourCategoryBottomSheet
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
        changeYourCategoryBottomsheetVisible={
          changeYourCategoryBottomsheetVisible
        }
      />
      <ReferandearnBottomsheet
        setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
        referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
      />
    </View>
  );
};
export default LandingAssesment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorText: {
    fontSize: 18,
    marginTop: 12,
    color: 'white',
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
    textDecorationLine: 'underline',
  },
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    width: 241,
    borderRadius: 16,
    height: 124,
    margin: 12,
    marginLeft: 0,
    // padding: "6%",
  },
  getRewardView: {
    width: 'auto',
    height: 20,
    borderRadius: 3,
    justifyContent: 'center',
    padding: '1%',
    paddingLeft: '1%',
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: 'absolute',
    top: -10,
    left: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontFamily: 'Poppins-Regular',
    lineHeight: 27,
    color: '#0A1F44',
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
    color: '#69788C',
    fontStyle: 'normal',
    marginLeft: '2%',
  },
  description: {
    fontFamily: 'Poppins-Regular',
    marginTop: '0%',
    height: 90,
    width: '60%',
    flexWrap: 'wrap',
  },
  verticalwidth: {
    backgroundColor: 'white',
    borderRadius: 5,
    marginTop: '3%',
    width: '100%',
    borderColor: '#E2E2E2',
    borderWidth: 1,
    elevation: 2,
  },
  button: {
    height: 45,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
    marginRight: 1,
    marginTop: 0,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
    opacity: Opacity.opacity,
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'white',
    height: 1,
    width: '85%',
  },
  text: {
    fontSize: 11,
    fontWeight: '400',
  },
});
