import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useTheme } from "../../hooks";
import { Brand } from "../../components";
import { setDefaultTheme } from "../../store/theme";
import { ApplicationScreenProps } from "../../../@types/navigation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector, useDispatch } from "react-redux";
import { showStudentSelectedGoalData } from "../../store/studentSelectedGoalData";

const Startup = ({ navigation }) => {
  const { Layout, Gutters } = useTheme();
  const dispatch = useDispatch();

  const init = async () => {
    await new Promise((resolve) =>
      setTimeout(() => {
        resolve(true);
      }, 2000)
    );
    setDefaultTheme({ theme: "default", darkMode: null });
    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: "UnauthorizedStack" }],
    // });
  };

  const checkTokenValidity = async () => {
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const selectedGoalsData = await AsyncStorage.getItem("selectedGoals");
      let parsedSelectedGoals = [];
      if (selectedGoalsData !== null) {
        parsedSelectedGoals = JSON.parse(selectedGoalsData);
        dispatch(showStudentSelectedGoalData(parsedSelectedGoals));
      }
      if (
        accessToken &&
        parsedSelectedGoals.length &&
        parsedSelectedGoals[0].categoryId
      ) {
        navigation.reset({
          index: 0,
          routes: [{ name: "AuthorizecStack" }],
        });
      } else if (accessToken) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Category" }],
        });
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: "UnauthorizedStack" }],
        });
      }
    } catch (error) {
      console.log("Error checking token validity:", error);
    }
  };

  useEffect(() => {
    init();
    checkTokenValidity();
  }, []);

  return (
    <View style={[Layout.fill, Layout.colCenter]}>
      <Brand />
      <ActivityIndicator size={"large"} style={[Gutters.largeVMargin]} />
    </View>
  );
};

export default Startup;
