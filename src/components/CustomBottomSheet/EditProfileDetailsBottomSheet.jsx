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

    const { setEditProfileDetailsBottomSheet, editProfileDetailsBottomSheet } = props;
    const { Layout, Images, Fonts } = useTheme();

    const handleSlideDown = () => {
        setEditProfileDetailsBottomSheet(false)
    };

    const handleSubmit = (values) => {
        console.log(values);
        // Perform your form submission logic here
    };



    return (
        <View style={styles.container}>
            <Modal
                visible={editProfileDetailsBottomSheet}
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
                            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>Edit personal details</Text>
                        </View>
                        <ScrollView contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false}>
                            <Formik
                                initialValues={{ fullName: '', dateOfBirth: '', email: '', city: '', phoneNumber: '', gurdianPhoneNumber: '' }}
                                onSubmit={handleSubmit}
                                validationSchema={validationSchema}
                            >
                                {({ handleChange, handleSubmit, values, errors }) => (
                                    <View>
                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Full Name</Text>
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
                                                placeholder="Enter your full name"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('fullName')}
                                                value={values.fullName}
                                            />
                                            {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
                                        </View>

                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Date of Birth</Text>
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
                                                placeholder="Enter your date of birth"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('dateOfBirth')}
                                                value={values.dateOfBirth}
                                            />
                                            {errors.dateOfBirth && <Text style={styles.errorText}>{errors.dateOfBirth}</Text>}
                                        </View>
                                        <View style={styles.footerContainer}>
                                            <Text style={styles.label}>Gender</Text>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                <TouchableOpacity
                                                    style={[
                                                        styles.previousAndNextBtn,
                                                        values.gender === 'male' && { borderColor: Colors.buttonBorderColor, borderWidth: 1 },
                                                    ]}
                                                    onPress={() => handleChange('gender')('male')}
                                                >
                                                    <Text
                                                        style={[
                                                            values.gender === 'male' && styles.selectedOptionText,
                                                            { textAlign: 'center', color: values.gender === 'male' ? Colors.buttonTextColor : 'white' },
                                                        ]}
                                                    >
                                                        Male
                                                    </Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    style={[
                                                        styles.previousAndNextBtn,
                                                        values.gender === 'female' && { borderColor: Colors.buttonBorderColor, borderWidth: 1 }, { marginLeft: '3%' }
                                                    ]}
                                                    onPress={() => handleChange('gender')('female')}
                                                >
                                                    <Text
                                                        style={[
                                                            values.gender === 'female' && styles.selectedOptionText,
                                                            { textAlign: 'center', color: values.gender === 'female' ? Colors.buttonTextColor : 'white' },
                                                        ]}
                                                    >
                                                        Female
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>City</Text>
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
                                                placeholder="City"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('city')}
                                                value={values.city}
                                            />
                                            {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
                                        </View>

                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Email</Text>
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
                                                placeholder="Email"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('email')}
                                                value={values.email}
                                            />
                                            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                                        </View>

                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Phone Number</Text>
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
                                                placeholder="Phone Number"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('phoneNumber')}
                                                value={values.phoneNumber}
                                            />
                                            {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}
                                        </View>

                                        <View style={styles.inputContainer}>
                                            <Text style={styles.label}>Parents/Guardian number</Text>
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
                                                placeholder="Parents/Guardian number"
                                                placeholderTextColor="#94939B"
                                                onChangeText={handleChange('gurdianPhoneNumber')}
                                                value={values.gurdianPhoneNumber}
                                            />
                                            {errors.gurdianPhoneNumber && <Text style={styles.errorText}>{errors.gurdianPhoneNumber}</Text>}
                                        </View>
                                        <View>
                                            <TouchableOpacity
                                                style={[
                                                    styles.submitButton,
                                                    Layout.justifyContentCenter,
                                                    { height: 48, borderRadius: 12, marginTop: '6%' },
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