import { StyleSheet, Text, View, Dimensions } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import BottomTabNavigator from "./TabNavigator/BottomTabNavigator";
import {
  AppGuideScreen,
  AssessmentInsights,
  BlogsScreen,
  BookmarkedQuestions,
  ChapterWiseJourneyInstructions,
  ChapterWisePreparation,
  ChapterwiseReport,
  Coins,
  CountdownScreen,
  CouponsDetails,
  CurrentChapters,
  DiagnosticAssessment,
  FinishNEOTestSuccess,
  FinishTestSuccess,
  Home,
  Instructions,
  LandingAssessment,
  LandingPractice,
  LeaderboardScreen,
  NEOInsights,
  NEOJourney,
  NEOJourneyInstructions,
  PayNowScreen,
  PaynowAfterEnroll,
  ProductInfositeAfterEnroll,
  ProductInfositeBeforeEnroll,
  ProductPurchased,
  ProfileDetails,
  Recommended,
  ReportScreen,
  SideBarAuthedScreen,
  SolutionScreen,
  SubjectInsights,
  SuppportScreen,
} from "../screens";
import { Assessment, NewStory } from "../components";

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const AuthorizecStack = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerPosition: "right",
        drawerStyle: {
          // width: Dimensions.get('window').width * 0.9,
          width: Dimensions.get("window").width,
        },
      }}
      drawerContent={(props) => <SideBarAuthedScreen {...props} />}
    >
    {/* <Stack.Navigator  screenOptions={{ headerShown: false }}> */}
      <Stack.Screen
        name="BottomTabNavigator"
        component={BottomTabNavigator}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
       <Stack.Screen
        name="Home"
        component={Home}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
       <Stack.Screen
        name="LandingAssessment"
        component={LandingAssessment}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="LandingPractice"
        component={LandingPractice}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      {/* <Stack.Screen
        name="Coins"
        component={Coins}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="NewStory"
        component={NewStory}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="CouponsDetails"
        component={CouponsDetails}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="SubjectInsights"
        component={SubjectInsights}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="BookmarkedQuestions"
        component={BookmarkedQuestions}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="BlogsScreen"
        component={BlogsScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="NEOInsights"
        component={NEOInsights}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="AssessmentInsights"
        component={AssessmentInsights}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ProductPurchased"
        component={ProductPurchased}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="Recommended"
        component={Recommended}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ProductInfositeBeforeEnroll"
        component={ProductInfositeBeforeEnroll}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ProductInfositeAfterEnroll"
        component={ProductInfositeAfterEnroll}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="PaynowAfterEnroll"
        component={PaynowAfterEnroll}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="CountdownScreen"
        component={CountdownScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="Instructions"
        component={Instructions}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="Assessment"
        component={Assessment}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="FinishTestSuccess"
        component={FinishTestSuccess}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="SolutionScreen"
        component={SolutionScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="NEOJourney"
        component={NEOJourney}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="NEOJourneyInstructions"
        component={NEOJourneyInstructions}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="DiagnosticAssessment"
        component={DiagnosticAssessment}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="FinishNEOTestSuccess"
        component={FinishNEOTestSuccess}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ChapterWisePreparation"
        component={ChapterWisePreparation}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="CurrentChapters"
        component={CurrentChapters}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ChapterWiseJourneyInstructions"
        component={ChapterWiseJourneyInstructions}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="PayNowScreen"
        component={PayNowScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ReportScreen"
        component={ReportScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ChapterwiseReport"
        component={ChapterwiseReport}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="LeaderboardScreen"
        component={LeaderboardScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="ProfileDetails"
        component={ProfileDetails}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      />
      <Stack.Screen
        name="AppGuideScreen"
        component={AppGuideScreen}
        options={{
          drawerLabelStyle: { fontWeight: "bold", fontSize: 16 },
          drawerContentContainerStyle: { paddingVertical: 20 },
        }}
      /> */}
    </Drawer.Navigator>
  );
};

export default AuthorizecStack;

const styles = StyleSheet.create({});
