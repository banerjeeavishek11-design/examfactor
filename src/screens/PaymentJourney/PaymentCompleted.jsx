import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { Divider } from "react-native-paper";
import { TouchableOpacity } from "react-native-gesture-handler";
import { PrimaryGradient } from "../../components";

export default function PaymentCompleted() {
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View style={[Layout.container]}>
      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="white" />
        </View>
      ) : (
        <View style={[Layout.paddingForFullScreen, { flex: 1 }]}>
          <View style={[Layout.alignItemsCenter]}>
            <Image
              style={[{ width: 80, height: 80, marginTop: "20%" }]}
              source={Images.assessment.finishTestTick}
              resizeMode={"contain"}
            />
          </View>
          <View style={[Layout.alignItemsCenter]}>
            <View
              style={[
                Layout.alignItemsCenter,
                { width: "60%", marginTop: "5%" },
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeExtraSmall,
                  Fonts.fontWeightLarge,
                  Layout.textAlignCenter,
                  { color: Colors.white },
                ]}
              >
                Payment successful!
              </Text>
            </View>
            <View style={[Layout.alignItemsCenter]}>
              <View
                style={[
                  Layout.alignItemsCenter,
                  { width: "70%", marginTop: 10 },
                ]}
              >
                <Text
                  style={[
                    Fonts.fontSizeTiny,
                    Fonts.fontWeightSmall,
                    Layout.textAlignCenter,
                    { color: Colors.white, opacity: Opacity.opacity },
                  ]}
                >
                  Enjoy unlimited access to NEO and Chapter-wise journey
                </Text>
              </View>
            </View>
          </View>
          <View
            style={[
              Layout.fullWidth,
              Layout.paddingForCard,
              Layout.autoHeight,
              {
                backgroundColor: Colors.CardBackgroundColor,
                borderRadius: 14,
                marginTop: "5%",
              },
            ]}
          >
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Amount paid
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                ₹5500
              </Text>
            </View>
            <Divider style={{ marginVertical: 15 }} />
            <View
              style={[
                Layout.display,
                Layout.row,
                Layout.justifyContentBetween,
                Layout.alignItemsCenter,
              ]}
            >
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Valid till
              </Text>
              <Text
                style={[
                  Fonts.fontSizeTiny,
                  Fonts.fontWeightSmall,
                  { color: Colors.white },
                ]}
              >
                Aug 20, 2023
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, justifyContent: "flex-end" }}>
            <View style={[Layout.fullWidth]}>
              <TouchableOpacity onPress={() => navigation.navigate("HomeTab")}>
                <PrimaryGradient styleProp={[styles.previousAndNextBtn]}>
                  <Text
                    style={[
                      Fonts.fontSizeExtraSmall,
                      Fonts.fontWeightRegular,
                      { color: Colors.homeScreenSmallBtnText },
                    ]}
                  >
                    Go to home
                  </Text>
                </PrimaryGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  previousAndNextBtn: {
    height: 50,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
