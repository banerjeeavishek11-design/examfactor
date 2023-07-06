import React from 'react';
import {
  Category, LandingAssessment, ProductInfositeBeforeEnroll,
  ProductInfositeAfterEnroll, Instructions, CountdownScreen,
  PracticeStartDiagnosticNudge, Story, Coins, Home,
  CouponsDetails, SubjectInsights, NEOInsights, AssessmentInsights, Login, LogoScreen, SplashScreen, ProductPurchased, Recommended, FinishTestSuccess, ProfileDetails, ReportScreen, LeaderboardScreen, ChapterwisePreparationScreen, SolutionScreen, SuppportScreen, AppGuideScreen, ApiScreen,
} from '../screens';
import { createStackNavigator } from '@react-navigation/stack';
// import UnauthorizedStack from './UnauthorizedStack';
import { Assessment, NewStory, ReferandearnBottomsheet } from '../components';
import LandingPractice from '../screens/PracticeJourney/LandingPractice';
import BottomTabNavigator from './TabNavigator/BottomTabNavigator';
import AuthorizecStack from './AuthorizecStack';
const Stack = createStackNavigator();

// @refresh reset
const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} /> */}
      <Stack.Screen name="LogoScreen" component={LogoScreen} />
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="AuthorizecStack" component={AuthorizecStack} />
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
      <Stack.Screen name="Category" component={Category} />
      <Stack.Screen name="ProductPurchased" component={ProductPurchased} />
      <Stack.Screen name="ProductInfositeBeforeEnroll" component={ProductInfositeBeforeEnroll} />
      <Stack.Screen name="ProductInfositeAfterEnroll" component={ProductInfositeAfterEnroll} />
      <Stack.Screen name="CountdownScreen" component={CountdownScreen} />
      <Stack.Screen name="LandingAssessment" component={LandingAssessment} />
      <Stack.Screen name="FinishTestSuccess" component={FinishTestSuccess} />
      <Stack.Screen name="LandingPractice" component={LandingPractice} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Assessment" component={Assessment} />
      <Stack.Screen name="Instructions" component={Instructions} />
      <Stack.Screen name="Recommended" component={Recommended} />
      <Stack.Screen name="PracticeStartDiagnosticNudge" component={PracticeStartDiagnosticNudge} />
      <Stack.Screen name="Story" component={Story} />
      <Stack.Screen name="Coins" component={Coins} />
      <Stack.Screen name="CouponsDetails" component={CouponsDetails} />
      <Stack.Screen name="SubjectInsights" component={SubjectInsights} />
      <Stack.Screen name="NEOInsights" component={NEOInsights} />
      <Stack.Screen name="AssessmentInsights" component={AssessmentInsights} />
      <Stack.Screen name="NewStory" component={NewStory} />
      <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
      <Stack.Screen name="ReportScreen" component={ReportScreen} />
      <Stack.Screen name="LeaderboardScreen" component={LeaderboardScreen} />
      <Stack.Screen name="ChapterwisePreparationScreen" component={ChapterwisePreparationScreen} />
      <Stack.Screen name="SolutionScreen" component={SolutionScreen} />
      <Stack.Screen name="SuppportScreen" component={SuppportScreen} />
      <Stack.Screen name="AppGuideScreen" component={AppGuideScreen} />
      <Stack.Screen name="ApiScreen" component={ApiScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
