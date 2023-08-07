// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Login, SidebarUnAuthed, LogoScreen, LoginScreen } from '../screens'
// import { Dimensions } from 'react-native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { createDrawerNavigator } from '@react-navigation/drawer';

// const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

// const UnauthorizedStack = () => {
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
//             drawerContent={(props) => <SidebarUnAuthed {...props} />}>
//             <Stack.Screen name="LoginScreen"
//                 component={LoginScreen}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} />
//             {/* <Stack.Screen name="LogoScreen"
//                 component={LogoScreen}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} /> */}
//             {/* <Stack.Screen name="Login"
//                 component={Login}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} /> */}
//             {/* <Stack.Screen name="BottomTabNavigator"
//                 component={BottomTabNavigator}
//                 options={{
//                     drawerLabelStyle: { fontWeight: 'bold', fontSize: 16 },
//                     drawerContentContainerStyle: { paddingVertical: 20 },
//                 }} /> */}
//         </Drawer.Navigator>
//     )
// }

// export default UnauthorizedStack

// const styles = StyleSheet.create({})




// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import Loginscreen from '../screens/LoginFlow/Login';
// const Drawer = createDrawerNavigator();
// const UnauthorizedStack = () => {
//     return (
//         <Drawer.Navigator>
//             <Drawer.Screen name="Loginscreen" component={Loginscreen} />
//         </Drawer.Navigator>
//     )
// }

// export default UnauthorizedStack


// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { Colors } from '../../theme/Variables';
// import { useTheme } from '../hooks';
// import { useNavigation } from '@react-navigation/native';
// import { Login } from '../screens';
// const UnauthorizedStack = () => {
//     const { Layout, Images, Fonts } = useTheme();
//     const navigation = useNavigation();
//     return (
//         <View >
//             <Login />
//         </View>
//     )
// }

// export default UnauthorizedStack

// const styles = StyleSheet.create({})