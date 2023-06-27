// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { SidebarAuthed, Category, Dropdown, Demo } from '../screens'
// import { Dimensions } from 'react-native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';


// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// const AuthorizedStack = () => {
//     return (
//         <Drawer.Navigator
//             screenOptions={{
//                 headerShown: false,
//                 drawerPosition: 'right',
//                 drawerStyle: {
//                     width: Dimensions.get('window').width * 0.8,
//                     // width: Dimensions.get('window').width
//                 }
//             }}
//             drawerContent={(props) => <SidebarAuthed {...props} />}>
//             <Stack.Screen name="Category"
//                 component={Category}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} />
//             <Stack.Screen name="Dropdown"
//                 component={Dropdown}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} />
//             <Stack.Screen name="Demo"
//                 component={Demo}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} />
//         </Drawer.Navigator>
//     )
// }

// export default AuthorizedStack

// const styles = StyleSheet.create({})



import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabNavigator from './TabNavigator/BottomTabNavigator';
import { AssessmentInsights, Coins, CountdownScreen, CouponsDetails, Home, Instructions, LandingAssessment, NEOInsights, ProductInfosite, ProductInfositeAfterEnroll, ProductInfositeBeforeEnroll, ProductPurchased, Recommended, SideBarAuthedScreen, SubjectInsights } from '../screens';
import { NewStory } from '../components';
import ProductInfositeBeforeEnrolling from '../screens/AssessmentJourney/ProductInfositeBeforeEnrolling';
import LandingPractice from '../screens/PracticeJourney/LandingPractice';


const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const UnauthorizedStack = () => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerPosition: 'right',
                drawerStyle: {
                    // width: Dimensions.get('window').width * 0.9,
                    width: Dimensions.get('window').width
                }
            }}
            drawerContent={(props) => <SideBarAuthedScreen {...props} />}>
            <Stack.Screen name="BottomTabNavigator"
                component={BottomTabNavigator}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Home"
                component={Home}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="SubjectInsights"
                component={SubjectInsights}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="NEOInsights"
                component={NEOInsights}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="AssessmentInsights"
                component={AssessmentInsights}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="NewStory"
                component={NewStory}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Coins"
                component={Coins}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="CouponsDetails"
                component={CouponsDetails}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="LandingAssessment"
                component={LandingAssessment}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="ProductPurchased"
                component={ProductPurchased}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Recommended"
                component={Recommended}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="ProductInfositeBeforeEnroll"
                component={ProductInfositeBeforeEnroll}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="ProductInfositeAfterEnroll"
                component={ProductInfositeAfterEnroll}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="Instructions"
                component={Instructions}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            <Stack.Screen name="CountdownScreen"
                component={CountdownScreen}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} />
            {/* <Stack.Screen name="LandingPractice"
                component={LandingPractice}
                options={{
                    drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
                    drawerContentContainerStyle: { paddingVertical: 20 },
                }} /> */}
        </Drawer.Navigator >
    )
}

export default UnauthorizedStack

const styles = StyleSheet.create({})