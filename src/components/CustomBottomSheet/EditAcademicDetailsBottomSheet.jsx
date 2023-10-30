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
  TextInput,
  Picker,
  KeyboardAvoidingView,
} from "react-native";
import { Colors } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import AntDesign from "react-native-vector-icons/AntDesign";
import { Formik } from "formik";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { editMyProfile } from "../../services/myProfileService";

const EditProfileDetailsBottomSheet = (props) => {
  const {
    setEditAcademicDetailsBottomSheet,
    editAcademicDetailsBottomSheet,
    profile,
    getMyProfileDetails,
  } = props;
  const { Layout, Images, Fonts } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedTargetYear, setSelectedTargetYear] = useState("");
  const targetYearOptions = ["2024", "2025", "2026"];

  // console.log('selectedTargetYear',selectedTargetYear)

  const handleSlideDown = () => {
    setEditAcademicDetailsBottomSheet(false);
  };

  const [formValues, setFormValues] = useState({
    school: "",
    coachingClass: "",
    targetYear: "",
    currentGrade: "",
  });
  // const handleSubmit = async (values) => {
  //   let obj = { ...profile, academic: values };
  //   const accessToken = await AsyncStorage.getItem("accessToken");
  //   await editMyProfile(accessToken, obj)
  //     .then((res) => {
  //       console.log(res.data);  
  //       getMyProfileDetails();
  //     })
  //     .catch((error) => {
  //       console.log("errorFromEditProfile", error);
  //     });
  //   console.log("Selected Year:", selectedTargetYear);
  //   setEditAcademicDetailsBottomSheet(false);
  // };

  const handleSubmit = async (values) => {
    // Create a new academic object with all updated values from the form
    const updatedAcademic = {
      school: values.school,
      coachingClass: values.coachingClass,
      targetYear: selectedTargetYear, // Use the selected target year
      currentGrade: values.currentGrade,
    };
  
    // Create a new profile object with the updated academic data
    const updatedProfile = { ...profile, academic: updatedAcademic };
  
    const accessToken = await AsyncStorage.getItem("accessToken");
    await editMyProfile(accessToken, updatedProfile)
      .then((res) => {
        console.log(res.data);
        getMyProfileDetails();
      })
      .catch((error) => {
        console.log("errorFromEditProfile", error);
      });
  
    setEditAcademicDetailsBottomSheet(false);
  };
  
  



  useEffect(() => {
    if (profile) {
      setFormValues({
        school: profile.academic?.school || "",
        coachingClass: profile.academic?.coachingClass || "",
        targetYear: selectedTargetYear || "",
        currentGrade: profile.academic?.currentGrade || "",
      });
    }
  }, [profile]);

  return (
    <View style={styles.container}>
      <Modal
        visible={editAcademicDetailsBottomSheet}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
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
              <AntDesign name="close" size={24} color="gray" />
            </TouchableOpacity>
            <View style={styles.center}>
              <TouchableOpacity
                style={styles.slideIndicator}
                onPress={handleSlideDown}
              >
                <AntDesign name="minus" size={24} color="#2F2B3A" />
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: "5%", paddingBottom: "4%" }}>
              <Text
                style={[
                  Fonts.fontSizeRegular,
                  Fonts.fontWeightLarge,
                  { color: Colors.white },
                ]}
              >
                Edit academic details
              </Text>
            </View>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              enabled={true}
            >
              <ScrollView
                contentContainerStyle={styles.scrollContentContainer}
                showsVerticalScrollIndicator={false}
              >
                <Formik initialValues={formValues} onSubmit={handleSubmit}>
                  {({ handleChange, handleSubmit, values }) => (
                    <View>
                      <View style={styles.inputContainer}>
                        <Text style={styles.label}>School Name</Text>
                        <TextInput
                          style={[
                            styles.inputField,
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.textGray,
                              textAlign: "left",
                              paddingLeft: "3%",
                            },
                          ]}
                          placeholder="Enter your School Name"
                          placeholderTextColor="#94939B"
                          onChangeText={handleChange("school")}
                          value={values.school}
                        />
                      </View>
                      <View style={styles.inputContainer}>
                        <Text style={styles.label}>Coaching class</Text>
                        <TextInput
                          style={[
                            styles.inputField,
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.textGray,
                              textAlign: "left",
                              paddingLeft: "3%",
                            },
                          ]}
                          placeholder="Coaching class"
                          placeholderTextColor="#94939B"
                          onChangeText={handleChange("coachingClass")}
                          value={values.coachingClass}
                        />
                      </View>
                      {/* <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Target year</Text>
                                            <TextInput
                                                style={[
                                                    styles.inputField,
                                                    Layout.fullWidth,
                                                    Layout.justifyContentCenter,
                                                    Fonts.textCenter,
                                                    Fonts.fontSizeExtraSmall,
                                                    {
                                                        color: Colors.textGray,
                                                        textAlign: 'left',
                                                        paddingLeft: '3%',
                                                    },
                                                ]}
                                                keyboardType="phone-pad"
                                                placeholder="Target year"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('targetYear')}
                                                value={values.targetYear}
                                            />
                                        </View> */}

                      <View style={styles.inputContainer}>
                        <Text style={styles.label}>Target year</Text>
                        <TextInput
                          style={[
                            styles.inputField,
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.textGray,
                              textAlign: "left",
                              paddingLeft: "3%",
                            },
                          ]}
                          keyboardType="phone-pad"
                          placeholder="Target year"
                          placeholderTextColor="#94939B"
                          onChangeText={handleChange("targetYear")}
                          value={selectedTargetYear}
                          onFocus={() => setShowDropdown(true)}
                        />
                      </View>
                      {showDropdown && (
                        <View style={styles.dropdownContainer}>
                          {targetYearOptions.map((option) => (
                            <TouchableOpacity
                              key={option}
                              style={styles.dropdownOption}
                              onPress={() => {
                                setSelectedTargetYear(option);
                                setShowDropdown(false);
                              }}
                            >
                              <Text style={styles.dropdownOptionText}>
                                {option}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      <View style={styles.inputContainer}>
                        <Text style={styles.label}>Current grade</Text>
                        <TextInput
                          style={[
                            styles.inputField,
                            Layout.fullWidth,
                            Layout.justifyContentCenter,
                            Fonts.textCenter,
                            Fonts.fontSizeExtraSmall,
                            {
                              color: Colors.textGray,
                              textAlign: "left",
                              paddingLeft: "3%",
                            },
                          ]}
                          placeholder="Current grade"
                          placeholderTextColor="#94939B"
                          onChangeText={handleChange("currentGrade")}
                          value={values.currentGrade}
                        />
                      </View>

                      <View
                        style={{ flex: 1, justifyContent: "flex-end", top: 5 }}
                      >
                        <TouchableOpacity
                          style={[
                            styles.submitButton,
                            // Layout.justifyContentCenter,
                            { height: 48, borderRadius: 12 },
                          ]}
                          onPress={handleSubmit}
                        >
                          <View
                            style={[
                              Layout.display,
                              Layout.row,
                              Layout.alignItemsCenter,
                            ]}
                          >
                            <Text
                              style={[
                                Layout.textAlignCenter,
                                Fonts.fontSizeExtraSmall,
                                Fonts.fontWeightLarge,
                                { color: Colors.homeScreenSmallBtnText },
                              ]}
                            >
                              SAVE
                            </Text>
                            <AntDesign
                              name="arrowright"
                              size={20}
                              style={{ marginLeft: "2%" }}
                            />
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </Formik>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        </View>
      </Modal>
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
  bottomSheetContent: {
    height: "auto",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderTopWidth: 2,
    borderColor: Colors.textGray,
  },
  scrollContentContainer: {
    flexGrow: 2,
    paddingBottom: "5%",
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

  inputContainer: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontWeight: "bold",
    color: Colors.white,
  },
  input: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 4,
    color: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
  },
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 12,
  },
  errorText: {
    color: "red",
  },
  genderContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  genderOption: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectedGenderOption: {
    backgroundColor: "blue",
  },
  selectedGenderText: {
    color: "white",
  },
  submitButton: {
    backgroundColor: Colors.buttonBackgroundColor,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: "center",
  },
  submitButtonText: {
    color: Colors.black,
    fontWeight: "bold",
  },
  footerContainer: {
    justifyContent: "flex-end",
  },
  previousAndNextBtn: {
    flex: 1,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: "4%",
    backgroundColor: Colors.coinScreenCardColor,
  },
  selectedOptionText: {
    color: "blue",
  },

  dropdownContainer: {
    position: "absolute",
    top: 80, // Adjust this value to position the dropdown properly
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 4,
    elevation: 2,
    zIndex: 1,
  },
  dropdownOption: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownOptionText: {
    fontSize: 16,
    color: Colors.textGray,
  },
});

export default EditProfileDetailsBottomSheet;
