import React from 'react';
import { Example, Login, Category,LandingAssessment} from '../screens';
import { createStackNavigator } from '@react-navigation/stack';
import UnauthorizedStack from './UnauthorizedStack';
import AuthorizedStack from './AuthorizecStack';
const Stack = createStackNavigator();

// @refresh reset
const MainNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UnauthorizedStack" component={UnauthorizedStack} />
       <Stack.Screen name="Category" component={Category} />
       {/* <Stack.Screen name="LandingAssessment" component={LandingAssessment} /> */}
      {/* <Stack.Screen name="AuthorizedStack" component={AuthorizedStack} /> */}
    </Stack.Navigator>
  );
};

export default MainNavigator;
