import React, { useState, useEffect } from "react";
import {
  View,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { CommonButton } from "../../theme";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getChooseYourGoalDataByToken } from "../../services/chooseYourGoalService";
import {
  getStudentSelectedGoalByToken,
  saveGoalsByStudent,
} from "../../services/studentSelectedGoalService";
import { showStudentSelectedGoalData } from "../../store/studentSelectedGoalData";
import GoalChangeConfirmationBottomSheet from "./GoalChangeConfirmationBottomSheet";
import { notifyMessage } from "../../utils/error-toast-API";

const ReferandearnBottomsheet = (props) => {
  const {
    setchangeYourCategoryBottomsheetVisible,
    changeYourCategoryBottomsheetVisible,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [category, setCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // const [getIndex, setGetIndex] = useState();
  const [selectedGoalAfterConfirmation, setSelectedGoalAfterConfirmation] =
    useState();
  // const [
  //   GoalChangeConfirmationBottomSheetVisible,
  //   SetGoalChangeConfirmationBottomSheetVisible,
  // ] = useState(false);

  useEffect(() => {
    getChooseYourGoal();
    return(()=>{
      setSelectedGoalAfterConfirmation(null)
    })
  }, []);

useEffect(()=>{
if(selectedGoalAfterConfirmation){
  Alert.alert("Are you sure to change the goal?", "", [
    {
      text: "No",
    },
    { text: "Yes", onPress: () => changeGoalAfterConfirmation(true) },
  ]);

}
},[selectedGoalAfterConfirmation])


  const handleSlideDown = () => {
    setchangeYourCategoryBottomsheetVisible(false);
  };

  const getChooseYourGoal = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getChooseYourGoalDataByToken(accessToken)
      .then((res) => {
        setCategory(res.data);
      })
      .catch((error) => {
        console.log("consolefromCategoryforallgoal", error);
        Alert.alert("Network Error", error.message);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
          notifyMessage("Token Expired");
        } else {
          notifyMessage("Something went wrong while fetching goals");
        }
      });
  };

  const createPayloadForSetGoal = (setGoal) => {
    let selectedGoal = setGoal.exams[0].subjects.map((sub) => {
      let obj = {
        subjectId: sub.subjectId,
        subject: sub.displayValue,
      };
      return obj;
    });
    setGoal.exams[0].subjects = selectedGoal;
    return setGoal;
  };

  const setChangesGoal = async (chooseGoal, i) => {
    // try {
    //   setIsLoading(true);
    //   setGetIndex(i);
    //   const accessToken = await AsyncStorage.getItem("accessToken");
    //   await saveGoalsByStudent(
    //     accessToken,
    //     createPayloadForSetGoal(chooseGoal)
    //   );
    //   await getStudentSelectedGoal();
    //   setIsLoading(false);
    //   setchangeYourCategoryBottomsheetVisible(false);
    // } catch (error) {
    //   console.log("consolefromChangeYourGoalBottomSheetForGoalPost", error);
    //   if (error.response.status === 401) {
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: "Login" }],
    //     });
    //     AsyncStorage.removeItem("accessToken");
    //   }
    // }
    setSelectedGoalAfterConfirmation(createPayloadForSetGoal(chooseGoal));

    // setchangeYourCategoryBottomsheetVisible(false)
    // try {
    //   setIsLoading(true);
    //   setGetIndex(i);
    //   const accessToken = await AsyncStorage.getItem("accessToken");
    //   await saveGoalsByStudent(
    //     accessToken,
    //     createPayloadForSetGoal(chooseGoal)
    //   );
    //   await getStudentSelectedGoal();
    //   setIsLoading(false);
    //   setchangeYourCategoryBottomsheetVisible(false);
    // } catch (error) {
    //   console.log("consolefromChangeYourGoalBottomSheetForGoalPost", error);
    //   if (error.response.status === 401) {
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: "Login" }],
    //     });
    //     AsyncStorage.removeItem("accessToken");
    //     notifyMessage("Token Expired");
    //   } else {
    //     notifyMessage("Something went wrong while fetching goals");
    //   }
    // }
  };

  const getStudentSelectedGoal = async () => {
    const accessToken = await AsyncStorage.getItem("accessToken");
    await getStudentSelectedGoalByToken(accessToken)
      .then((response) => {
        const subjects = response.data.selectedGoals[0].exams[0].subjects;
        subjects.sort((a, b) => a.displaySequence - b.displaySequence);
        dispatch(showStudentSelectedGoalData(response.data.selectedGoals));
        AsyncStorage.setItem(
          "selectedGoals",
          JSON.stringify(response.data.selectedGoals)
        );
      })
      .catch((error) => {
        console.log("finalselectedgoalbystudent", error);
      });
  };

  const changeGoalAfterConfirmation = async (isChangedGoal) => {
    if (isChangedGoal) {
      try {
        setIsLoading(true);
        // setGetIndex(i);
        const accessToken = await AsyncStorage.getItem("accessToken");
        await saveGoalsByStudent(accessToken, selectedGoalAfterConfirmation);
        await getStudentSelectedGoal();
        setIsLoading(false);
        setchangeYourCategoryBottomsheetVisible(false);
        // SetGoalChangeConfirmationBottomSheetVisible(false);
      } catch (error) {
        console.log("consolefromChangeYourGoalBottomSheetForGoalPost", error);
        if (error.response.status === 401) {
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
          AsyncStorage.removeItem("accessToken");
        }
      }
    }
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={changeYourCategoryBottomsheetVisible}
        animationType="slide"
        transparent={true}
        // onRequestClose={closeBottomSheet}
      >
        <View style={styles.modalContainer}>
          {/* {isLoading ? (
            <View style={styles.loader}>
              <ActivityIndicator size="large" color="white" />
            </View>
          ) : ( */}
          <View
            style={[
              styles.bottomSheetContent,
              Layout.paddingForCard,
              { backgroundColor: Colors.bottomTabBackgroundColor },
            ]}
          >
            <TouchableOpacity
              onPress={handleSlideDown}
              style={{ position: "absolute", top: -35, left: "98%" }}
            >
              <AntDesign name="close" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Change your Goal
              </Text>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: "10%" }}>
              {category.map((ele, i) => (
                <View
                  key={i}
                  style={{
                    paddingRight: "4%",
                    paddingLeft: "4%",
                    marginTop: "3%",
                  }}
                >
                  <Text
                    style={[
                      Fonts.fontSizeRegular,
                      Fonts.fontWeightTiny,
                      { color: Colors.textGray },
                    ]}
                  >
                    {ele.displayValue}
                  </Text>
                  {ele.exams.map((item, i) => (
                    <View key={i}>
                      <CommonButton
                        title={item.displayValue}
                        onPress={() =>
                          setChangesGoal(
                            {
                              categoryId: ele.categoryId,
                              categoryName: ele.displayValue,
                              exams: [
                                {
                                  examId: item.examId,
                                  exam: item.displayValue,
                                  subjects: [...item.subjects],
                                },
                              ],
                            },
                            i
                          )
                        }
                        icon={
                          <AntDesign
                            name="arrowright"
                            color={"#27D4FA"}
                            size={20}
                          />
                        }
                        // icon={
                        //   isLoading && i == getIndex ? (
                        //     <ActivityIndicator
                        //       size="small"
                        //       color={Colors.white}
                        //     />
                        //   ) : (
                        //     <AntDesign
                        //       name="arrowright"
                        //       color={"#27D4FA"}
                        //       size={20}
                        //     />
                        //   )
                        // }
                        titleColor={Colors.white}
                      />
                    </View>
                  ))}
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
      {/* <GoalChangeConfirmationBottomSheet
        SetGoalChangeConfirmationBottomSheetVisible={
          SetGoalChangeConfirmationBottomSheetVisible
        }
        GoalChangeConfirmationBottomSheetVisible={
          GoalChangeConfirmationBottomSheetVisible
        }
        changeGoalAfterConfirmation={changeGoalAfterConfirmation}
        setchangeYourCategoryBottomsheetVisible={
          setchangeYourCategoryBottomsheetVisible
        }
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomSheetContent: {
    maxHeight: 500,
    height: "auto",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  slideIndicator: {
    width: 88,
    height: 8,
    backgroundColor: "#2F2B3A",
    borderRadius: 20,
    alignSelf: "center",
  },
  line: {
    position: "absolute",
    top: "70%",
    left: 18,
    right: 18,
    borderBottomWidth: 1,
    borderBottomColor: "white",
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 9,
    alignItems: "center",
  },
});

export default ReferandearnBottomsheet;
