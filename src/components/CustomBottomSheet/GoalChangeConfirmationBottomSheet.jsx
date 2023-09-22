import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";

const GoalChangeConfirmationBottomSheet = (props) => {
  const { Layout, Images, Fonts } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const {
    SetGoalChangeConfirmationBottomSheetVisible,
    GoalChangeConfirmationBottomSheetVisible,
    changeGoalAfterConfirmation,
    setchangeYourCategoryBottomsheetVisible,
  } = props;

  const closeConfirmationBottomSheet = () => {
    SetGoalChangeConfirmationBottomSheetVisible(false)
      // setchangeYourCategoryBottomsheetVisible(true);
  };

  const confirmationClickForGoalChange = async (isChangedGoal) => {
    if (isChangedGoal) {
      try {
        setIsLoading(true);
        await changeGoalAfterConfirmation(isChangedGoal);
        setIsLoading(false);
      } catch (error) {
        console.log("Error from changeGoalAfterConfirmation", error);
        if (error.response && error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
        setIsLoading(false);
      }
    }
    // changeGoalAfterConfirmation(isChangedGoal)
  };

  return (
    <View style={{}}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={GoalChangeConfirmationBottomSheetVisible}
        style={{ zIndex: 5, backgroundColor: "red" }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              Are you sure to change the goal?
            </Text>
            <View style={[Layout.rowHCenter]}>
              <Pressable
                style={[
                  styles.button,
                  styles.buttonClose,
                  { backgroundColor: Colors.CardBackgroundColor },
                ]}
                onPress={closeConfirmationBottomSheet}
              >
                <Text
                  style={[
                    styles.textStyle,
                    { color: Colors.buttonBorderColor },
                  ]}
                >
                  NO
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.button,
                  styles.buttonClose,
                  { backgroundColor: Colors.buttonBorderColor },
                ]}
                onPress={() => confirmationClickForGoalChange(true)}
              >
                {/* {isLoading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : ( */}
                <Text style={[styles.textStyle, { color: "black" }]}>YES</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default GoalChangeConfirmationBottomSheet;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 42,
    // marginBottom:'60%'
  },
  modalView: {
    // margin: 30,
    width: "92%",
    // backgroundColor:Colors.bottomTabBackgroundColor,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: "white",
  },
  button: {
    borderRadius: 10,
    height: 40,
    width: 70,
    justifyContent: "center",
    elevation: 2,
    margin: 6,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },
});
