import React, { useEffect } from 'react';
import {
  Category, LandingAssessment, ProductInfositeBeforeEnroll,
  ProductInfositeAfterEnroll, Instructions, CountdownScreen,
  Story, Coins, Home,
  CouponsDetails, SubjectInsights, NEOInsights, AssessmentInsights, Login, LogoScreen, SplashScreen, ProductPurchased, Recommended, FinishTestSuccess, ProfileDetails, ReportScreen, LeaderboardScreen, ChapterwisePreparationScreen, SolutionScreen, SuppportScreen, AppGuideScreen, ApiScreen, BookmarkedQuestions, NEOJourneyInstructions, NEOJourney, LandingPractice, Forgot, DiagnosticAssessment, FinishNEOTestSuccess, BlogsScreen, ChapterwisePreparation, CurrentChapters, ChapterWiseJourneyInstructions, PayNowScreen,
} from '../screens';
import { createStackNavigator } from '@react-navigation/stack';
// import UnauthorizedStack from './UnauthorizedStack';
import { Assessment, NewStory, } from '../components';
import BottomTabNavigator from './TabNavigator/BottomTabNavigator';
import AuthorizecStack from './AuthorizecStack';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAssessmentsData } from '../services/assessmentService';
import { showAssessmentsData } from '../store/assessmentData';
import { getProductsData } from '../services/productService';
import { showProductsData } from '../store/productData';

const Stack = createStackNavigator();

const MainNavigator = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    getAssessmentsDataByToken()
    getProductsDataByToken()
  }, [])

  let obj = {
    active: true,
    state: "PUBLISHED"
  }

  const getAssessmentsDataByToken = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      let assessmentData = await getAssessmentsData(accessToken);
      let storeAssessmentsDataInRedux = assessmentData.data.content
      //  console.log('assessmentSections', storeAssessmentsDataInRedux)
      dispatch(showAssessmentsData(storeAssessmentsDataInRedux))
    } catch (error) {
      console.log('consolefrommain', error)
    }
  }

  const getProductsDataByToken = async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      let productData = await getProductsData(accessToken, obj)
      let storeProductsDataInRedux = productData.data.content
      dispatch(showProductsData(storeProductsDataInRedux))
      // console.log('productsData', storeProductsDataInRedux)
    } catch (error) {
      console.log('consolefrommain', error)
    }
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} /> */}
      <Stack.Screen name="LogoScreen" component={LogoScreen} />
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Forgot" component={Forgot} />
      <Stack.Screen name="AuthorizecStack" component={AuthorizecStack} />
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
      <Stack.Screen name="Category" component={Category} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="LandingAssessment" component={LandingAssessment} />
      <Stack.Screen name="LandingPractice" component={LandingPractice} />
      <Stack.Screen name="Story" component={Story} />
      <Stack.Screen name="Coins" component={Coins} />
      <Stack.Screen name="CouponsDetails" component={CouponsDetails} />
      <Stack.Screen name="SubjectInsights" component={SubjectInsights} />
      <Stack.Screen name="BookmarkedQuestions" component={BookmarkedQuestions} />
      <Stack.Screen name="BlogsScreen" component={BlogsScreen} />
      <Stack.Screen name="NEOInsights" component={NEOInsights} />
      <Stack.Screen name="AssessmentInsights" component={AssessmentInsights} />
      <Stack.Screen name="NewStory" component={NewStory} />
      <Stack.Screen name="ProductPurchased" component={ProductPurchased} />
      <Stack.Screen name="Recommended" component={Recommended} />
      <Stack.Screen name="ProductInfositeBeforeEnroll" component={ProductInfositeBeforeEnroll} />
      <Stack.Screen name="ProductInfositeAfterEnroll" component={ProductInfositeAfterEnroll} />
      <Stack.Screen name="CountdownScreen" component={CountdownScreen} />
      <Stack.Screen name="Instructions" component={Instructions} />
      <Stack.Screen name="Assessment" component={Assessment} />
      <Stack.Screen name="FinishTestSuccess" component={FinishTestSuccess} />
      <Stack.Screen name="SolutionScreen" component={SolutionScreen} />
      <Stack.Screen name="NEOJourney" component={NEOJourney} />
      <Stack.Screen name="NEOJourneyInstructions" component={NEOJourneyInstructions} />
      <Stack.Screen name="DiagnosticAssessment" component={DiagnosticAssessment} />
      <Stack.Screen name="FinishNEOTestSuccess" component={FinishNEOTestSuccess} />
      <Stack.Screen name="ChapterwisePreparation" component={ChapterwisePreparation} />
      <Stack.Screen name="ChapterWiseJourneyInstructions" component={ChapterWiseJourneyInstructions} />
      <Stack.Screen name="ChapterwisePreparationScreen" component={ChapterwisePreparationScreen} />
      <Stack.Screen name="CurrentChapters" component={CurrentChapters} />
      <Stack.Screen name="PayNowScreen" component={PayNowScreen} />
      <Stack.Screen name="ReportScreen" component={ReportScreen} />
      <Stack.Screen name="LeaderboardScreen" component={LeaderboardScreen} />
      <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
      <Stack.Screen name="AppGuideScreen" component={AppGuideScreen} />
      <Stack.Screen name="SuppportScreen" component={SuppportScreen} />
      <Stack.Screen name="ApiScreen" component={ApiScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
