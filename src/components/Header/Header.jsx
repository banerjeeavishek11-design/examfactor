import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCoin } from "../../services/coinService";
import { storeAllCoin } from "../../store/coinStore";
import { useDispatch } from "react-redux";
import { notifyMessage } from "../../utils/error-toast-API";

const Header = ({ goToCoinScreen, openCategoryBottomSheet }) => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [coinCount, setCoinCount] = useState(null);
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  useEffect(() => {
    getAllCoin();
  }, []);

  const examName = selectedGoals[0].exams[0].exam;
  const capitalizedExamName =
    examName?.charAt(0).toUpperCase() + examName?.slice(1).toLowerCase();

  const getAllCoin = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getCoin(accessToken)
      .then((res) => {
        const currentBalance = res.data.currentBalance;
        setCoinCount(currentBalance);
        dispatch(storeAllCoin(currentBalance));
      })
      .catch(async (error) => {
        console.log("errorfromCoin", error);
        if (error.response.status === 401 || error.code === "invalid_grant") {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          await AsyncStorage.removeItem("accessToken");
          notifyMessage("Token Expired");
        } else {
          notifyMessage("Something went wrong while fetching prices");
        }
      });
  };

  const handleOpenDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={[Layout.paddingForFullScreen]}>
      <View
        style={[
          Layout.rowHCenter,
          Layout.justifyContentBetween,
          Layout.display,
          { borderWidth: 1, borderColor: "transparent" },
        ]}
      >
        <View>
          <TouchableOpacity onPress={openCategoryBottomSheet}>
            <View style={[Layout.rowHCenter]}>
              {selectedGoals.length ? (
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightRegular,
                    {
                      color: Colors.white,
                      maxWidth: 200,
                      minWidth: 130,
                    },
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {selectedGoals[0].categoryName} {examName}
                </Text>
              ) : null}
              <Image
                style={{
                  width: 12,
                  height: 8,
                  top: -3,
                  marginLeft: 5,
                }}
                source={Images.loginScreenImage.dropdown}
                resizeMode={"contain"}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={[
            Layout.rowHCenter,
            Layout.justifyContentBetween,
            Layout.display,
          ]}
        >
          {/* <TouchableOpacity onPress={goToCoinScreen}>
            <View>
              <Image
                style={{
                  width: 28,
                  height: 28,
                  marginRight: "5%",
                  marginTop: "32%",
                }}
                source={Images.header.coin}
                resizeMode={"contain"}
              />
              <Badge
                style={{
                  position: "absolute",
                  top: -1,
                  height: 17,
                  width: 27,
                  right: 3,
                  backgroundColor: "#E53777",
                  fontSize: 12,
                  fontWeight: "600",
                }}
                visible={coinCount > 0}
                size={17}
              >
                {coinCount}
              </Badge>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{coinCount}</Text>
              </View>
            </View>
          </TouchableOpacity> */}
          <TouchableOpacity onPress={goToCoinScreen}>
            <View style={[styles.container]}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{coinCount}</Text>
              </View>
              <Image
                style={styles.icon}
                source={Images.header.coin}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleOpenDrawer}
            style={{ marginTop: "12%" }}
          >
            <Image
              style={{ width: 23, height: 22 }}
              source={Images.header.user}
              resizeMode={"contain"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: "#22222F",
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    borderWidth: 1,
    borderColor: "#22222F",
  },
  activeButton: {
    borderColor: "#27D4FA",
  },
  buttonText: {
    color: "#94939B",
  },
  activeButtonText: {
    color: "#27D4FA",
  },
  container: {
    flexDirection: "column",
    alignItems: "center",
  },
  icon: {
    width: 28,
    height: 28,
    marginTop: "-10%",
    marginRight: "5%",
  },
  badge: {
    backgroundColor: "#E53777",
    borderRadius: 12,
    minWidth: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    top: "-1%",
    zIndex: 5,
    position: "relative",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
});
