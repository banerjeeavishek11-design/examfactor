// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const EditAcademicDetailsBottomSheet = () => {
//   return (
//     <View>
//       <Text>EditAcademicDetailsBottomSheet</Text>
//     </View>
//   )
// }

// export default EditAcademicDetailsBottomSheet

// const styles = StyleSheet.create({})


import React, { useState } from 'react';
import { View, Button, Modal, StyleSheet, TouchableOpacity, Text, Image, ScrollView, TextInput } from 'react-native';
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { colors } from 'react-native-elements';

const validationSchema = Yup.object().shape({
    fullName: Yup.string().required('Full Name is required'),
    // dateOfBirth: Yup.date().required('Date of Birth is required'),
    // gender: Yup.string().required('Gender is required'),
});



const EditProfileDetailsBottomSheet = (props) => {


    const { setEditAcademicDetailsBottomSheet, editAcademicDetailsBottomSheet } = props;
    const { Layout, Images, Fonts } = useTheme();

    const handleSlideDown = () => {
        setEditAcademicDetailsBottomSheet(false)
    };

    const handleSubmit = (values) => {
        console.log(values);
        // Perform your form submission logic here
    };



    return (
        <View style={styles.container}>
            <Modal
                visible={editAcademicDetailsBottomSheet}
                animationType="slide"
                transparent={true}
            // onRequestClose={closeBottomSheet}
            >
                <View style={styles.modalContainer}>
                    {/* Content of the bottom sheet */}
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
                        <ScrollView contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false}>
                            <Formik
                                initialValues={{ fullName: '', coachingClass: '', targetYear: '', currentGrade: '' }}
                                onSubmit={handleSubmit}
                                validationSchema={validationSchema}
                            >
                                {({ handleChange, handleSubmit, values, errors }) => (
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
                                            {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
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
                                            {errors.coachingClass && <Text style={styles.errorText}>{errors.coachingClass}</Text>}
                                        </View>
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
                                                value={values.targetYear}
                                            />
                                            {errors.targetYear && <Text style={styles.errorText}>{errors.targetYear}</Text>}
                                        </View>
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
                                            {errors.currentGrade && <Text style={styles.errorText}>{errors.currentGrade}</Text>}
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
        flexGrow: 1,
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
});

export default EditProfileDetailsBottomSheet;