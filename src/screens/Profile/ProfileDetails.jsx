import { StyleSheet, Text, View, Image,} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState } from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { Divider } from 'react-native-paper';
import { EditProfileDetailsBottomSheet, EditAcademicDetailsBottomSheet } from '../../components'

const ProfileDetails = () => {
    const { Layout, Images, Fonts } = useTheme();
    const navigation = useNavigation();
    const [editProfileDetailsBottomSheet, setEditProfileDetailsBottomSheet] = useState(false)
    const [editAcademicDetailsBottomSheet, setEditAcademicDetailsBottomSheet] = useState(false)
    
    const goToProfileScreen = () => {
        navigation.goBack()
    }

    return (
        <View style={[Layout.container]}>
            <ScrollView>
                <View style={[Layout.paddingForFullScreen,]}>
                    <View style={[Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { display: 'flex' }]}>
                        <TouchableOpacity onPress={goToProfileScreen}>
                            <View style={[Layout.row, Layout.alignItemsCenter, { display: 'flex' }]}>
                                <Image
                                    style={{ width: 7, height: 11,top:'-1'}}
                                    source={Images.header.backArrow}
                                    resizeMode={'contain'}
                                />
                                <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, { color: Colors.streakTextColor, marginLeft: '6%' }]}>Profile Details</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={[Layout.alignItemsCenter]}>
                        <View style={[{ width: 80, height: 80, backgroundColor: Colors.CardBackgroundColor, borderRadius: 100, alignItems: 'center' }]}>
                            <Image
                                style={[{ width: 80, height: 80, }]}
                                source={Images.profile.adduserImage}
                                // source={{ uri: 'https://cdn3.iconfinder.com/data/icons/3d-printing-icon-set/512/User.png' }}
                                resizeMode={'contain'}
                            />
                        </View>

                    </View>
                    <View style={[Layout.alignItemsCenter]}>
                        <TouchableOpacity style={[Layout.alignItemsCenter, { width: '60%', marginTop: '2%' }]}>
                            <Text style={[Fonts.fontSizeExtraSmall, Fonts.fontWeightLarge, Layout.textAlignCenter, { color: Colors.buttonTextColor }]}>Add Image</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white, marginTop: '5%' }]}>REGISTERED PHONE NUMBER</Text>
                    <View style={[Layout.fullWidth, Layout.autoHeight, Layout.paddingForCard, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%' }]}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Phone number</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>9876543210</Text>
                        </View>
                    </View>
                    <Text style={[Fonts.fontSizeSmall, Fonts.fontWeightSmall, { color: Colors.white, marginTop: '3%' }]}>Please contact our customer support to change your registered mobile number</Text>

                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '8%' }]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>PERSONAL </Text>
                        <TouchableOpacity onPress={() => setEditProfileDetailsBottomSheet(true)}>
                            <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>EDIT</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%', }]}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Full Name</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Viney Dua</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>DOB</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>11.12.1996</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Gender</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Male</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>City</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>New Delhi</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <View style={{ width: '57%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Email address</Text>
                            </View>
                            <View style={{ width: '43%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>vin****a@gmail.com</Text>
                            </View>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Parents/Guardian number</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>9*****3210</Text>
                        </View>
                    </View>

                    <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '8%' }]}>
                        <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.white }]}>ACADEMIC</Text>
                        <TouchableOpacity onPress={() => setEditAcademicDetailsBottomSheet(true)}>
                            <Text style={[Fonts.fontWeightTiny, Fonts.fontWeightLarge, { color: Colors.buttonTextColor, }]}>EDIT</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={[Layout.fullWidth, Layout.paddingForCard, Layout.autoHeight, { backgroundColor: Colors.CardBackgroundColor, borderRadius: 14, marginTop: '5%', }]}>
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween,]}>
                            <View style={{ width: '55%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>School</Text>
                            </View>
                            <View style={{ width: '45%' }}>
                                <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white, textAlign: 'right' }]}>DAV Centenary Public School, Rohtak</Text>
                            </View>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Coaching Class </Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Aakash Institute</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Target Year</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>2023</Text>
                        </View>
                        <Divider style={{ marginTop: '4%' }} />
                        <View style={[Layout.display, Layout.row, Layout.justifyContentBetween, Layout.alignItemsCenter, { marginTop: '4%' }]}>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>Current grade</Text>
                            <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightSmall, { color: Colors.white }]}>12th</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <EditProfileDetailsBottomSheet setEditProfileDetailsBottomSheet={setEditProfileDetailsBottomSheet} editProfileDetailsBottomSheet={editProfileDetailsBottomSheet} />
            <EditAcademicDetailsBottomSheet setEditAcademicDetailsBottomSheet={setEditAcademicDetailsBottomSheet} editAcademicDetailsBottomSheet={editAcademicDetailsBottomSheet} />
        </View >
    )
}

export default ProfileDetails

const styles = StyleSheet.create({})