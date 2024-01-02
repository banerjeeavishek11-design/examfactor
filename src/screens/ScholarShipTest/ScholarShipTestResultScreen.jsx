import { StyleSheet, Text, View,TouchableOpacity,Image } from "react-native";
import React, { useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../../hooks";
import { Colors, Opacity } from "../../theme/Variables";

const ScholarShipTestResultScreen = () => {
  const { Images, Fonts, Layout } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation();
  return (
    <View style={[Layout.container, { flex: 1 }]}>
      <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
          ]}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={[Layout.row, Layout.alignItemsCenter, { display: "flex" }]}
            >
              <Image
                style={{
                  width: 7,
                  height: 11,
                  top: -1,
                  tintColor: Colors.streakTextColor,
                }}
                source={Images.header.backArrow}
                resizeMode={"contain"}
              />
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  { color: Colors.streakTextColor, marginLeft: "7%" },
                ]}
              >
               Scholarship Result
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <Text>ScholarShipTestResultScreen</Text>
    </View>
  );
};

export default ScholarShipTestResultScreen;

const styles = StyleSheet.create({});
