import React, { useState, useEffect } from "react";
import {
  Category,
  LandingAssessment,
  ProductInfositeBeforeEnroll,
  ProductInfositeAfterEnroll,
  Instructions,
  CountdownScreen,
  Story,
  Coins,
  Home,
  CouponsDetails,
  SubjectInsights,
  NEOInsights,
  AssessmentInsights,
  Login,
  ProductPurchased,
  Recommended,
  FinishTestSuccess,
  ProfileDetails,
  ReportScreen,
  LeaderboardScreen,
  SolutionScreen,
  SuppportScreen,
  AppGuideScreen,
  ApiScreen,
  BookmarkedQuestions,
  NEOJourneyInstructions,
  NEOJourney,
  LandingPractice,
  Forgot,
  DiagnosticAssessment,
  FinishNEOTestSuccess,
  BlogsScreen,
  CurrentChapters,
  ChapterWiseJourneyInstructions,
  PayNowScreen,
  ChapterWisePreparation,
  ChapterwiseReport,
  PaynowAfterEnroll,
  LogoScreen,
  SplashScreen,
} from "../screens";
import { createStackNavigator } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Assessment, NewStory } from "../components";
import BottomTabNavigator from "./TabNavigator/BottomTabNavigator";
import UnauthorizedStack from "./UnauthorizedStack";
import AuthorizecStack from "./AuthorizecStack";
import { useSelector, useDispatch } from "react-redux";
import { getStudentSelectedGoalByToken } from "../services/studentSelectedGoalService";
import { showStudentSelectedGoalData } from "../store/studentSelectedGoalData";

const Stack = createStackNavigator();

const MainNavigator = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    // getStudentSelectedGoal();
    // checkTokenValidity();
  }, []);

  // const getStudentSelectedGoal = async () => {
  //   try {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     let selectedGoalsByStudent = await getStudentSelectedGoalByToken( accessToken );
  //     console.log("selectedGoalsByStudentddsd",selectedGoalsByStudent.data)
  //     if (selectedGoalsByStudent.data.selectedGoals.length > 0) {
  //       await AsyncStorage.setItem("selectedGoals", JSON.stringify(selectedGoalsByStudent.data.selectedGoals));
  //       navigation.navigate("AuthorizecStack");
  //     } else {
  //       navigation.navigate("Category");
  //     }
  //   } catch (error) {
  //     console.log("consolefromCategoryforselectedgoal", error);
  //   }
  // };

  // const checkTokenValidity = async () => {
  //   try {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     const selectedGoalsData = await AsyncStorage.getItem("selectedGoals");
  //     // let parsedSelectedGoals = [];
  //     if (selectedGoalsData !== null) {
  //       parsedSelectedGoals = JSON.parse(selectedGoalsData);
  //       dispatch(showStudentSelectedGoalData(parsedSelectedGoals));
  //     }
  //     if (accessToken) {
  //       if (parsedSelectedGoals.length && parsedSelectedGoals[0].categoryId) {
  //         navigation.navigate("AuthorizecStack");
  //       } else {
  //         navigation.navigate("Category");
  //       }
  //     } else {
  //       navigation.navigate("UnauthorizedStack");
  //     }
  //   } catch (error) {
  //     console.log("Error checking token validity:", error);
  //   }
  // };

  // const checkTokenValidity = async () => {
  //   try {
  //     const accessToken = await AsyncStorage.getItem("accessToken");
  //     const selectedGoalsData = await AsyncStorage.getItem("selectedGoals");
  //     let parsedSelectedGoals = [];
  //     if (selectedGoalsData !== null) {
  //       parsedSelectedGoals = JSON.parse(selectedGoalsData);
  //       dispatch(showStudentSelectedGoalData(parsedSelectedGoals));
  //     }
  //     if (accessToken && parsedSelectedGoals.length && parsedSelectedGoals[0].categoryId) {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'AuthorizecStack' }],
  //       });
  //     } else if (accessToken) {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'Category' }],
  //       });
  //     } else {
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'UnauthorizedStack' }],
  //       });
  //     }
  //   } catch (error) {
  //     console.log("Error checking token validity:", error);
  //   }
  // };
  
  return (
    <Stack.Navigator  screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} /> */}
      {/* <Stack.Screen name="LogoScreen" component={LogoScreen} /> */}
      {/* <Stack.Screen name="SplashScreen" component={SplashScreen} /> */}
      {/* <Stack.Screen name="Login" component={Login} /> */}
      {/* <Stack.Screen name="Forgot" component={Forgot} /> */}
      {/* <Stack.Screen name="Category" component={Category} /> */}
      {/* <Stack.Screen name="AuthorizecStack" component={AuthorizecStack} /> */}
      {/* <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} /> */}

      {/* <Stack.Screen name="Home" component={Home} /> */}
      {/* <Stack.Screen name="LandingAssessment" component={LandingAssessment} /> */}
      {/* <Stack.Screen name="LandingPractice" component={LandingPractice} /> */}
      {/* <Stack.Screen name="Story" component={Story} /> */}
      {/* <Stack.Screen name="Coins" component={Coins} /> */}
        
      {/* <Stack.Screen name="CouponsDetails" component={CouponsDetails} /> */}
      {/* <Stack.Screen name="SubjectInsights" component={SubjectInsights} /> */}
      {/* <Stack.Screen
        name="BookmarkedQuestions"
        component={BookmarkedQuestions}
      /> */}
      {/* <Stack.Screen name="BlogsScreen" component={BlogsScreen} /> */}
      {/* <Stack.Screen name="NEOInsights" component={NEOInsights} /> */}
      {/* <Stack.Screen name="AssessmentInsights" component={AssessmentInsights} /> */}
      {/* <Stack.Screen name="NewStory" component={NewStory} /> */}
      {/* <Stack.Screen name="ProductPurchased" component={ProductPurchased} /> */}
      {/* <Stack.Screen name="Recommended" component={Recommended} /> */}
      {/* <Stack.Screen
        name="ProductInfositeBeforeEnroll"
        component={ProductInfositeBeforeEnroll}
      /> */}
      {/* <Stack.Screen
        name="ProductInfositeAfterEnroll"
        component={ProductInfositeAfterEnroll}
      /> */}
      {/* <Stack.Screen name="PaynowAfterEnroll" component={PaynowAfterEnroll} /> */}
      {/* <Stack.Screen name="CountdownScreen" component={CountdownScreen} /> */}
      {/* <Stack.Screen name="Instructions" component={Instructions} /> */}
      {/* <Stack.Screen name="Assessment" component={Assessment} /> */}
      {/* <Stack.Screen name="FinishTestSuccess" component={FinishTestSuccess} /> */}
      {/* <Stack.Screen name="SolutionScreen" component={SolutionScreen} /> */}
      {/* <Stack.Screen name="NEOJourney" component={NEOJourney} /> */}
      {/* <Stack.Screen
        name="NEOJourneyInstructions"
        component={NEOJourneyInstructions}
      /> */}
      {/* <Stack.Screen
        name="DiagnosticAssessment"
        component={DiagnosticAssessment}
      /> */}
      {/* <Stack.Screen
        name="FinishNEOTestSuccess"
        component={FinishNEOTestSuccess}
      /> */}
      {/* <Stack.Screen
        name="ChapterWisePreparation"
        component={ChapterWisePreparation}
      /> */}
      {/* <Stack.Screen name="CurrentChapters" component={CurrentChapters} /> */}
      {/* <Stack.Screen
        name="ChapterWiseJourneyInstructions"
        component={ChapterWiseJourneyInstructions}
      /> */}
      {/* <Stack.Screen name="PayNowScreen" component={PayNowScreen} /> */}
      {/* <Stack.Screen name="ReportScreen" component={ReportScreen} /> */}
      {/* <Stack.Screen name="ChapterwiseReport" component={ChapterwiseReport} /> */}
      {/* <Stack.Screen name="LeaderboardScreen" component={LeaderboardScreen} /> */}
      {/* <Stack.Screen name="ProfileDetails" component={ProfileDetails} /> */}
      {/* <Stack.Screen name="AppGuideScreen" component={AppGuideScreen} /> */}
      {/* <Stack.Screen name="SuppportScreen" component={SuppportScreen} /> */}
      {/* <Stack.Screen name="ApiScreen" component={ApiScreen} /> */}
    </Stack.Navigator>
  );
};

export default MainNavigator;
