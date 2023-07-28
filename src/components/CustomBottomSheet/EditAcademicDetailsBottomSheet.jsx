import React, { useState } from 'react';
import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image, ScrollView, TextInput, Picker } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Formik } from 'formik';


const EditProfileDetailsBottomSheet = (props) => {
    const { setEditAcademicDetailsBottomSheet, editAcademicDetailsBottomSheet } = props;
    const { Layout, Images, Fonts } = useTheme();
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedTargetYear, setSelectedTargetYear] = useState('');
    const targetYearOptions = ['2023', '2024', '2025', '2026'];

    console.log('selectedTargetYear', selectedTargetYear)


    const handleSlideDown = () => {
        setEditAcademicDetailsBottomSheet(false)
    };

    const handleSubmit = (values) => {
        console.log(values,);
    };

    return (
        <View style={styles.container}>
            <Modal
                visible={editAcademicDetailsBottomSheet}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.modalContainer}>
                    <View style={[styles.bottomSheetContent, Layout.paddingForCard, { backgroundColor: Colors.bottomTabBackgroundColor }]}>
                        <TouchableOpacity onPress={handleSlideDown} style={{ position: 'absolute', top: '-35', left: "98%" }}>
                            <AntDesign name="close" size={24} color="white" />
                        </TouchableOpacity>
                        <View style={styles.center}>
                            <TouchableOpacity style={styles.slideIndicator} onPress={handleSlideDown}>
                                <AntDesign name="minus" size={24} color="#2F2B3A" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ marginTop: '5%', paddingBottom: '4%' }}>
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Edit academic details</Text>
                        </View>
                        <ScrollView contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false} >
                            <Formik
                                initialValues={{ fullName: '', coachingClass: '', selectedTargetYear: '', currentGrade: '' }}
                                onSubmit={handleSubmit}
                            >
                                {({ handleChange, handleSubmit, values, }) => (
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
                                                        textAlign: 'left',
                                                        paddingLeft: '3%',
                                                    },
                                                ]}
                                                placeholder="Enter your School Name"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('fullName')}
                                                value={values.fullName}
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
                                                        textAlign: 'left',
                                                        paddingLeft: '3%',
                                                    },
                                                ]}
                                                placeholder="Coaching class"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('coachingClass')}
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
                                                        textAlign: 'left',
                                                        paddingLeft: '3%',
                                                    },
                                                ]}
                                                keyboardType="phone-pad"
                                                placeholder="Target year"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('targetYear')}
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
                                                        <Text style={styles.dropdownOptionText}>{option}</Text>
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
                                                        textAlign: 'left',
                                                        paddingLeft: '3%',
                                                    },
                                                ]}
                                                placeholder="Current grade"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('currentGrade')}
                                                value={values.currentGrade}
                                            />
                                        </View>
                                        <View>
                                            <TouchableOpacity
                                                style={[
                                                    styles.submitButton,
                                                    Layout.justifyContentCenter,
                                                    { height: 48, borderRadius: 12, marginTop: '20%' },
                                                ]}
                                                onPress={handleSubmit}
                                            >
                                                <View style={[Layout.display, Layout.row, Layout.alignItemsCenter]}>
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
                                                        style={{ marginLeft: '2%' }}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                )}
                            </Formik>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    bottomSheetContent: {
        height: '600',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    scrollContentContainer: {
        flexGrow: 2,
        paddingBottom: '5%',
    },
    center: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    slideIndicator: {
        width: 88,
        height: 8,
        backgroundColor: '#2F2B3A',
        borderRadius: 20,
        alignSelf: 'center',
    },

    inputContainer: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 8,
        fontWeight: 'bold',
        color: Colors.white
    },
    input: {
        borderWidth: 1,
        borderColor: '#fff',
        borderRadius: 4,
        color: Colors.white,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderRadius: 16
    },
    inputField: {
        height: 48,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 12,
    },
    errorText: {
        color: 'red',
    },
    genderContainer: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    genderOption: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    selectedGenderOption: {
        backgroundColor: 'blue',
    },
    selectedGenderText: {
        color: 'white',
    },
    submitButton: {
        backgroundColor: Colors.buttonBackgroundColor,
        borderRadius: 4,
        paddingVertical: 12,
        alignItems: 'center',
    },
    submitButtonText: {
        color: Colors.black,
        fontWeight: 'bold',
    },
    footerContainer: {
        justifyContent: 'flex-end',
    },
    previousAndNextBtn: {
        flex: 1,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 12,
        paddingVertical: 12,
        marginBottom: '4%',
        backgroundColor: Colors.coinScreenCardColor
    },
    selectedOptionText: {
        color: 'blue',
    },


    dropdownContainer: {
        position: 'absolute',
        top: 80, // Adjust this value to position the dropdown properly
        left: 0,
        right: 0,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E5E5E5',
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