import { StyleSheet, Text, View, Image } from "react-native";
import React, { useEffect } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Logoscreen = ({ navigation }) => {
  const { Layout, Images, Fonts } = useTheme();

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigation.navigate("SplashScreen");
  //   }, 3000);
  //   return () => clearTimeout(timer);
  // }, [navigation]);

  useEffect(() => {
    const checkFirstLogin = async () => {
      try {
        const firstLogin = await AsyncStorage.getItem('firstLogin');
        if (firstLogin === null || firstLogin === false) {
          const timer = setTimeout(() => {
            navigation.navigate('SplashScreen');
          }, 3000);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            navigation.navigate('Login');
            // navigation.navigate('SplashScreen');
          },);
          return () => clearTimeout(timer);
        }
      } catch (error) {
        console.error('Error reading firstLogin from AsyncStorage:', error);
      }
    };
    checkFirstLogin();
  }, [navigation]);

 

  return (
    <View style={[Layout.container]}>
      <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
        <Image
          style={{ width: 110, height: 110 }}
          source={Images.logo}
          resizeMode={"contain"}
        />
        <Text
          style={[
            Fonts.fontSizeExtraLarge,
            Fonts.fontWeightLarge,
            Layout.textAlignCenter,
            { color: Colors.white, marginTop: "5%" },
          ]}
        >
          ExamFactor
        </Text>
      </View>
    </View>
  );
};

export default Logoscreen;

const styles = StyleSheet.create({});
