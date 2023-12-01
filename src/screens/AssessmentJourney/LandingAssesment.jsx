// import {
//   StyleSheet,
//   Text,
//   View,
//   StatusBar,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
// } from "react-native";
// import React, { useState, useEffect, useRef } from "react";
// import { Badge, Provider } from "react-native-paper";
// import { Colors, Opacity } from "../../theme/Variables";
// import { useTheme } from "../../hooks";
// import {
//   ChangeYourCategoryBottomSheet,
//   ReferandearnBottomsheet,
//   Header,
// } from "../../components";
// import { assessmentType } from "./AssessmentType";
// import { useNavigation } from "@react-navigation/native";
// import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
// import { useSelector } from "react-redux";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useIsFocused } from "@react-navigation/native";
// import { useDispatch } from "react-redux";
// import { getProductsData } from "../../services/productService";
// import { showProductsData } from "../../store/productData";
// import { getMyPurchasedProducts } from "../../services/studentService";
// import { showPurchasedProduct } from "../../store/purchasedProduct";

// let getProductWithSUbjectId;

// const LandingAssesment = () => {
//   const { Layout, Images, Fonts } = useTheme();
//   const isFocused = useIsFocused();
//   const navigation = useNavigation();
//   const scrollViewRef = useRef(null);
//   const dispatch = useDispatch();
//   const selectedGoals = useSelector(
//     (state) => state.myGoalData.chooseMyGoalDataContainer
//   );

//   const [
//     changeYourCategoryBottomsheetVisible,
//     setchangeYourCategoryBottomsheetVisible,
//   ] = React.useState(false);
//   const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
//     React.useState(false);
//   const [allProduct, setAllProduct] = useState([]);
//   const [allRecommendedProduct, setAllRecommendedProduct] = useState([]);
//   const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);
//   const [selectedSubject, setSelectedSubject] = useState(
//     selectedGoals[0].exams[0].subjects[0]
//   );
//   // console.log('selectedSubject',selectedSubject)
//   const [productNotFoundMessage, setProductNotFoundMessage] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [filterData, setFilterData] = useState([]);

//   useEffect(() => {
//     getAllProduct();
//     getAllPurchseProduct();
//     createFilterList();
//   }, []);

//   useEffect(() => {
//     getAllProduct();
//     getAllPurchseProduct();
//     createFilterList();
//   }, [selectedGoals]);

//   useEffect(() => {}, [filterData]);

//   // useEffect(() => {
//   //   getAllProduct();
//   // }, [allRecommendedProduct]);

//   let params = {
//     active: true,
//     mode: "LMS",
//     catagoryCode: selectedGoals[0].categoryName,
//     examId: selectedGoals[0].exams[0].examId,
//     keyFeature: "ASSESSMENT",
//     state: "PUBLISHED",
//   };

//   //
//   const goToProductPurchasedScreen = () => {
//     navigation.navigate("ProductPurchased");
//   };
//   const goToRecommendedScreen = () => {
//     navigation.navigate("Recommended");
//   };

//   const goToCoinScreen = () => {
//     navigation.navigate("Coins");
//   };

//   const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
//     productId
//   ) => {
//     navigation.navigate("ProductInfositeAfterEnroll", { productId });
//     // navigation.reset({
//     //   index: 0,
//     //   routes: [
//     //     {
//     //       name: "ProductInfositeAfterEnroll",
//     //       params: { productId: productId },
//     //     },
//     //   ],
//     // });
//   };

//   const gotoProductInfositeBeforeEnrollScreen = (productId) => {
//     navigation.navigate("ProductInfositeBeforeEnroll", { productId });
//   };

//   const openCategoryBottomSheet = () => {
//     setchangeYourCategoryBottomsheetVisible(true);
//   };

//   const getAllProduct = async () => {
//     // setIsLoading(true)
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     await getProductsData(accessToken, params)
//       .then((res) => {
//         setAllProduct(res.data.content);
//         getProductWithSUbjectId = res.data.content;
//         console.log("allProduct", res.data.content);
//         let recProduct = allProduct.filter((product) => {
//           let recommendedProduct = studentPurchasedProduct.find(
//             (purchaseProduct) => purchaseProduct.productId != product.id
//           );
//           if (recommendedProduct) {
//             return recommendedProduct;
//           }
//         });
//         dispatch(showProductsData(recProduct));
//         // console.log("allProduct",recProduct)
//         setAllRecommendedProduct(recProduct);
//         setIsLoading(false);
//       })
//       .catch((error) => {
//         setAllProduct([]);
//         if (error.response.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//         }
//       });
//   };

//   const getAllPurchseProduct = async () => {
//     const accessToken = await AsyncStorage.getItem("accessToken");
//     await getMyPurchasedProducts(accessToken)
//       .then((res) => {
//         let purchaseProductAfterFilter = res.data.filter(
//           (ele) => ele.prop.product.keyFeature === "ASSESSMENT"
//         );
//         purchaseProductAfterFilter.length > 0
//           ? setProductNotFoundMessage(false)
//           : setProductNotFoundMessage(true);
//         setStudentPurchasedProduct(purchaseProductAfterFilter);

//         setIsLoading(false);
//         dispatch(showPurchasedProduct(purchaseProductAfterFilter));
//       })
//       .catch((error) => {
//         if (error.response.status === 401) {
//           navigation.reset({
//             index: 0,
//             routes: [{ name: "Login" }],
//           });
//         }
//         console.log("purchasedProduct", error);
//       });
//   };

//   const createFilterList = () => {
//     let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
//       let obj = { ...ele, isChecked: false };
//       return obj;
//     });
//     let filterTypeList = [
//       { subject: "ALL", isChecked: true },
//       ...allSubjectList,
//     ];
//     setFilterData(filterTypeList);
//   };

//   const handleButtonPress = (index, element) => {
//     const updatedData = [...filterData];
//     updatedData.forEach((ele) => (ele.isChecked = false));
//     updatedData[index].isChecked = true;
//     setFilterData(updatedData);
//     // let filterDataWithSubject = allProduct.productLineItems[0]
//     for (let i = 0; i < getProductWithSUbjectId.length; i++) {
//       for (
//         let j = 0;
//         j < getProductWithSUbjectId[i].productLineItems.length;
//         j++
//       ) {
//        let id = getProductWithSUbjectId[i].productLineItems[j].subjects.filter((id) =>id.id === element.subjectId);
//         console.log(id);
//       }
//     }
//     // console.log(getProductWithSUbjectId?.productLineItems);
//     // console.log("element", element.subjectId);
//     const buttonWidth = 100;
//     const scrollX = index * buttonWidth;
//     if (scrollViewRef.current) {
//       scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
//     }
//   };

//   return (
//     <Provider>
//       <View style={styles.container}>
//         <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
//         {isLoading ? (
//           <View style={styles.loader}>
//             <ActivityIndicator size="large" color="white" />
//           </View>
//         ) : (
//           <View>
//             <View style={{ backgroundColor: "#0D0D1B", paddingBottom: "1%" }}>
//               <Header
//                 goToCoinScreen={goToCoinScreen}
//                 openCategoryBottomSheet={openCategoryBottomSheet}
//               />
//               <ScrollView
//                 ref={scrollViewRef}
//                 horizontal={true}
//                 showsHorizontalScrollIndicator={false}
//               >
//                 <View
//                   style={[
//                     Layout.row,
//                     {
//                       marginVertical: "2%",
//                     },
//                   ]}
//                 >
//                   {/* {selectedGoals[0].exams[0].subjects.map((ele, i) => (
//                     <TouchableOpacity
//                       key={i}
//                       style={[
//                         styles.button,
//                         {
//                           borderColor: Colors.buttonBorderColor,
//                           borderWidth: ele.isChecked == true ? 1 : 0,
//                         },
//                       ]}
//                       onPress={() => {
//                         handleButtonPress(i);
//                       }}
//                     >
//                       <Text
//                         style={[
//                           ele.isChecked == true
//                             ? styles.activeButton
//                             : styles.buttonText,
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightLarge,
//                         ]}
//                       >
//                         {ele.subject}
//                       </Text>
//                     </TouchableOpacity>
//                   ))} */}
//                   {filterData.map((ele, i) => (
//                     <TouchableOpacity
//                       key={i}
//                       style={[
//                         styles.button,
//                         {
//                           borderColor: Colors.buttonBorderColor,
//                           borderWidth: ele.isChecked == true ? 1 : 0,
//                         },
//                       ]}
//                       onPress={() => {
//                         handleButtonPress(i, ele);
//                       }}
//                     >
//                       <Text
//                         style={[
//                           ele.isChecked == true
//                             ? styles.activeButton
//                             : styles.buttonText,
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightLarge,
//                         ]}
//                       >
//                         {ele.subject}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               </ScrollView>
//             </View>
//             <ScrollView>
//               <View
//                 style={[Layout.paddingForFullScreen, { paddingBottom: "10%" }]}
//               >
//                 {studentPurchasedProduct.length > 0 ? (
//                   <View
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.justifyContentBetween,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontSizeTiny,
//                         Fonts.fontWeightLarge,
//                         Fonts.textUppercase,
//                         { color: Colors.textGray },
//                       ]}
//                     >
//                       PRODUCT PURCHASED
//                     </Text>
//                     <TouchableOpacity onPress={goToProductPurchasedScreen}>
//                       <View
//                         style={[
//                           Layout.display,
//                           Layout.row,
//                           Layout.alignItemsCenter,
//                         ]}
//                       >
//                         <Text
//                           style={[
//                             Fonts.fontWeightTiny,
//                             Fonts.fontWeightLarge,
//                             { color: Colors.buttonTextColor, marginRight: 5 },
//                           ]}
//                         >
//                           SEE ALL
//                         </Text>
//                         <Image
//                           style={{ width: 7, height: 11, top: -1 }}
//                           source={Images.assessment.seeAllArrow}
//                           resizeMode="contain"
//                         />
//                       </View>
//                     </TouchableOpacity>
//                   </View>
//                 ) : null}

//                 {productNotFoundMessage ? (
//                   <View>
//                     <Text
//                       style={[
//                         Fonts.fontWeightTiny,
//                         Fonts.fontWeightLarge,
//                         {
//                           color: Colors.white,
//                           textAlign: "center",
//                           marginTop: "50%",
//                         },
//                       ]}
//                     >
//                      PURCHASED PRODUCT NOT FOUND
//                     </Text>
//                   </View>
//                 ) : (
//                   <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                     {studentPurchasedProduct?.map((item, i) => (
//                       <TouchableOpacity
//                         key={i}
//                         onPress={() =>
//                           gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
//                             item.productId
//                           )
//                         }
//                         style={[
//                           Layout.fullHeight,
//                           {
//                             backgroundColor: Colors.CardBackgroundColor,
//                             height: 100,
//                             borderRadius: 14,
//                             width: 241,
//                             margin: 12,
//                             marginTop: 6,
//                             paddingBottom: "4%",
//                             marginBottom: 5,
//                             marginLeft: 0,
//                           },
//                         ]}
//                       >
//                         <View style={[Layout.row]}>
//                           <View style={[{ width: "60%" }]}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 {
//                                   color: Colors.white,
//                                   marginLeft: "8%",
//                                   marginTop: "8%",
//                                 },
//                               ]}
//                             >
//                               {item.prop.product.productName}
//                             </Text>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightSmall,
//                                 {
//                                   color: Colors.streakTextColor,
//                                   top: 5,
//                                   marginLeft: "8%",
//                                 },
//                               ]}
//                             >
//                               {item.prop.product.studentTenure} months
//                             </Text>
//                           </View>
//                           <View
//                             style={[
//                               Layout.alignItemsEnd,
//                               { width: "36%", marginTop: "5%" },
//                             ]}
//                           >
//                             <Image
//                               source={{ uri: item.prop.product.imageUrl }}
//                               style={styles.image}
//                             />
//                           </View>
//                         </View>
//                       </TouchableOpacity>
//                     ))}
//                   </ScrollView>
//                 )}

//                 <View style={{ marginTop: "6%" }}>
//                   {allRecommendedProduct.length > 0 && (
//                     <View
//                       style={[
//                         Layout.display,
//                         Layout.row,
//                         Layout.justifyContentBetween,
//                       ]}
//                     >
//                       <Text
//                         style={[
//                           Fonts.fontSizeTiny,
//                           Fonts.fontWeightLarge,
//                           Fonts.textUppercase,
//                           { color: Colors.textGray },
//                         ]}
//                       >
//                         RECOMMENDED
//                       </Text>

//                       <TouchableOpacity onPress={goToRecommendedScreen}>
//                         <View
//                           style={[
//                             Layout.display,
//                             Layout.row,
//                             Layout.alignItemsCenter,
//                           ]}
//                         >
//                           <Text
//                             style={[
//                               Fonts.fontWeightTiny,
//                               Fonts.fontWeightLarge,
//                               { color: Colors.buttonTextColor, marginRight: 5 },
//                             ]}
//                           >
//                             SEE ALL
//                           </Text>
//                           <Image
//                             style={{ width: 7, height: 11 }}
//                             source={Images.assessment.seeAllArrow}
//                             resizeMode="contain"
//                           />
//                         </View>
//                       </TouchableOpacity>
//                     </View>
//                   )}
//                 </View>

//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                   {allRecommendedProduct.map((item, index) => (
//                     <TouchableOpacity
//                       style={{ top: 5 }}
//                       key={index}
//                       onPress={() =>
//                         gotoProductInfositeBeforeEnrollScreen(item.id)
//                       }
//                     >
//                       <View
//                         style={[
//                           styles.card,
//                           Layout.paddingForCard,
//                           { paddingBottom: "10%" },
//                         ]}
//                       >
//                         {/* {index === 0 ? (
//                           <View style={styles.getRewardView}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightLarge,
//                                 Layout.textAlignCenter,
//                                 { color: Colors.white },
//                               ]}
//                             >
//                               MOST POPULAR
//                             </Text>
//                           </View>
//                         ) : null} */}

//                         <View style={[Layout.row]}>
//                           <View style={[{ width: "60%" }]}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 { color: Colors.white, marginTop: "6%" },
//                               ]}
//                             >
//                               {item.productName}
//                             </Text>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightSmall,
//                                 {
//                                   color: Colors.streakTextColor,
//                                   top: 5,
//                                 },
//                               ]}
//                             >
//                               {item.studentTenure} months
//                             </Text>
//                           </View>
//                           <View
//                             style={[
//                               Layout.alignItemsEnd,
//                               { width: "40%", marginTop: "3%" },
//                             ]}
//                           >
//                             <Image
//                               source={{ uri: item.imageUrl }}
//                               style={styles.image}
//                             />
//                           </View>
//                         </View>

//                         <View style={[Layout.rowHCenter, { marginTop: "4%" }]}>
//                           <View style={[Layout.rowHCenter]}>
//                             <Image
//                               style={{
//                                 width: 11,
//                                 height: 11,
//                                 marginRight: "0%",
//                                 marginLeft: "4%",
//                               }}
//                               source={Images.header.coin}
//                               resizeMode="contain"
//                             />
//                             <View style={styles.overlay} />
//                             <Text
//                               style={[
//                                 styles.text,
//                                 { left: 3, color: "#FEE98D" },
//                               ]}
//                             >
//                               120
//                             </Text>
//                           </View>

//                           <View style={[Layout.rowHCenter]}>
//                             <Image
//                               style={{
//                                 width: 15,
//                                 height: 15,
//                                 left: 10,
//                               }}
//                               source={Images.header.coin}
//                               resizeMode="contain"
//                             />
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 { left: 15, color: Colors.white },
//                               ]}
//                             >
//                               {Math.floor(item.totalPrice)}
//                             </Text>
//                           </View>

//                           <View style={[Layout.rowHCenter]}>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeSmall,
//                                 Fonts.fontWeightSmall,
//                                 {
//                                   color: Colors.white,
//                                   opacity: Opacity.opacity,
//                                   top: 2,
//                                   left: 20,
//                                 },
//                               ]}
//                             >
//                               or
//                             </Text>
//                             <Text
//                               style={[
//                                 Fonts.fontSizeTiny,
//                                 Fonts.fontWeightLarge,
//                                 { left: 25, color: Colors.white },
//                               ]}
//                             >
//                               ₹{Math.floor(item.totalPrice)}
//                             </Text>
//                           </View>
//                         </View>
//                       </View>
//                     </TouchableOpacity>
//                   ))}
//                 </ScrollView>

//                 {/* <View style={{ marginTop: "3%" }}>
//               <View
//                 style={[
//                   Layout.display,
//                   Layout.row,
//                   Layout.justifyContentBetween,
//                 ]}
//               >
//                 <Text
//                   style={[
//                     Fonts.fontSizeTiny,
//                     Fonts.fontWeightLarge,
//                     Fonts.textUppercase,
//                     { color: Colors.textGray },
//                   ]}
//                 >
//                   COMBOS
//                 </Text>
//                 <TouchableOpacity onPress={goToReportScreen}>
//                   <View
//                     style={[
//                       Layout.display,
//                       Layout.row,
//                       Layout.alignItemsCenter,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         Fonts.fontWeightTiny,
//                         Fonts.fontWeightLarge,
//                         { color: Colors.buttonTextColor, marginRight: 5 },
//                       ]}
//                     >
//                       SEE ALL
//                     </Text>
//                     <Image
//                       style={{ width: 7, height: 11 }}
//                       source={Images.assessment.seeAllArrow}
//                       resizeMode="contain"
//                     />
//                   </View>
//                 </TouchableOpacity>
//               </View>
//               <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                 {assessmentType.COMBOS.card.map((item) => (
//                   <TouchableOpacity key={item.id}>
//                     <View style={[styles.card, Layout.paddingForCard, {}]}>
//                       <View
//                         style={[
//                           Layout.display,
//                           Layout.row,
//                           Layout.justifyContentBetween,
//                         ]}
//                       >
//                         <View style={{ width: "60%" }}>
//                           <Text
//                             style={[
//                               Fonts.fontSizeTiny,
//                               Fonts.fontWeightLarge,
//                               { color: Colors.white },
//                             ]}
//                           >
//                             {item.content}
//                           </Text>
//                           <Text
//                             style={[
//                               Fonts.fontSizeSmall,
//                               Fonts.fontWeightSmall,
//                               {
//                                 color: Colors.streakTextColor,
//                                 marginTop: "2%",
//                               },
//                             ]}
//                           >
//                             {item.duration}
//                           </Text>
//                         </View>
//                         <Image
//                           source={{ uri: item.image }}
//                           style={styles.image}
//                         />
//                       </View>
//                     </View>
//                   </TouchableOpacity>
//                 ))}
//               </ScrollView>
//             </View> */}
//               </View>
//             </ScrollView>
//           </View>
//         )}
//         <ChangeYourCategoryBottomSheet
//           setchangeYourCategoryBottomsheetVisible={
//             setchangeYourCategoryBottomsheetVisible
//           }
//           changeYourCategoryBottomsheetVisible={
//             changeYourCategoryBottomsheetVisible
//           }
//         />
//         <ReferandearnBottomsheet
//           setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
//           referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
//         />
//       </View>
//     </Provider>
//   );
// };
// export default LandingAssesment;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.screenBackgroundColor,
//   },
//   loader: {
//     minHeight: "100%",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   indicatorText: {
//     fontSize: 18,
//     marginTop: 12,
//     color: "white",
//   },
//   examTypeText: {
//     fontSize: 22,
//     color: "#31569A",
//     fontStyle: "normal",
//     lineHeight: 33,
//     fontWeight: 500,
//   },
//   viewAllText: {
//     fontSize: 14,
//     color: "#F26D0C",
//     fontStyle: "normal",
//     lineHeight: 21,
//     fontWeight: 400,
//     textDecorationLine: "underline",
//   },
//   card: {
//     backgroundColor: Colors.CardBackgroundColor,
//     width: 241,
//     borderRadius: 16,
//     height: 124,
//     margin: 12,
//     marginLeft: 0,
//     // padding: "6%",
//   },
//   getRewardView: {
//     width: "auto",
//     height: 20,
//     borderRadius: 3,
//     justifyContent: "center",
//     padding: "1%",
//     paddingLeft: "1%",
//     backgroundColor: Colors.getRewardCardBackgroundColor,
//     position: "absolute",
//     top: -10,
//     left: 12,
//   },
//   image: {
//     width: 60,
//     height: 60,
//     borderRadius: 12,
//   },
//   content: {
//     padding: 20,
//   },
//   title: {
//     fontSize: 18,
//     marginBottom: 10,
//     fontFamily: "Poppins-Regular",
//     lineHeight: 27,
//     color: "#0A1F44",
//   },
//   subtitle: {
//     fontFamily: "Poppins-Regular",
//     fontSize: 12,
//     fontWeight: "400",
//     lineHeight: 18,
//     color: "#69788C",
//     fontStyle: "normal",
//     marginLeft: "2%",
//   },
//   description: {
//     fontFamily: "Poppins-Regular",
//     marginTop: "0%",
//     height: 90,
//     width: "60%",
//     flexWrap: "wrap",
//   },
//   verticalwidth: {
//     backgroundColor: "white",
//     borderRadius: 5,
//     marginTop: "3%",
//     width: "100%",
//     borderColor: "#E2E2E2",
//     borderWidth: 1,
//     elevation: 2,
//   },
//   button: {
//     height: 42,
//     borderRadius: 12,
//     backgroundColor: Colors.CardBackgroundColor,
//     paddingLeft: 22,
//     paddingRight: 22,
//     alignItems: "center",
//     justifyContent: "center",
//     margin: 6,
//     // marginLeft: 0,
//     marginRight: 1,
//     marginTop: 0,
//     borderWidth: 1,
//     borderColor: Colors.CardBackgroundColor,
//   },
//   activeButton: {
//     color: Colors.buttonBorderColor,
//   },
//   buttonText: {
//     color: Colors.streakTextColor,
//     opacity: Opacity.opacity,
//   },
//   overlay: {
//     position: "absolute",
//     backgroundColor: "white",
//     height: 1,
//     width: "85%",
//   },
//   text: {
//     fontSize: 11,
//     fontWeight: "400",
//   },
// });
// const getAllProduct = async () => {
//   const accessToken = await AsyncStorage.getItem("accessToken");
//   await getProductsData(accessToken, params)
//     .then((res) => {
//       setAllProduct(res.data.content);
//       console.log("allProduct", res.data.content);
//       setIsLoading(false);
//     })
//     .catch((error) => {
//       setAllProduct([]);
//       if (error.response.status === 401) {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//       }
//     });
// };
// const getAllProduct = async () => {
//   // setIsLoading(true)
//   const accessToken = await AsyncStorage.getItem("accessToken");
//   await getProductsData(accessToken, params)
//     .then((res) => {
//       setAllProduct(res.data.content);
//       getProductWithSUbjectId = res.data.content;
//       // console.log("allProduct", res.data.content);
//       let recProduct = allProduct.filter((product) => {
//         let recommendedProduct = studentPurchasedProduct.find(
//           (purchaseProduct) => purchaseProduct.productId != product.id
//         );
//         if (recommendedProduct) {
//           return recommendedProduct;
//         }
//       });
//       dispatch(showProductsData(recProduct));
//       // console.log("allProduct",recProduct)
//       setAllRecommendedProduct(recProduct);
//       setIsLoading(false);
//     })
//     .catch((error) => {
//       setAllProduct([]);
//       if (error.response.status === 401) {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//         AsyncStorage.removeItem("accessToken");
//         notifyMessage("Login required");
//       } else {
//         notifyMessage("Something went wrong while fetching products");
//       }
//     });
// };

// const getAllPurchseProduct = async () => {
//   const accessToken = await AsyncStorage.getItem("accessToken");
//   await getMyPurchasedProducts(accessToken)
//     .then((res) => {
//       console.log('purchaseproduct',res.data)
//       let purchaseProductAfterFilter = res.data.filter(
//         (ele) => ele.prop.product.keyFeature === "ASSESSMENT"
//       );
//       setStudentPurchasedProduct(purchaseProductAfterFilter);
//       setIsLoading(false);
//       dispatch(showPurchasedProduct(purchaseProductAfterFilter));
//     })
//     .catch((error) => {
//       if (error.response.status === 401) {
//         navigation.reset({
//           index: 0,
//           routes: [{ name: "Login" }],
//         });
//       }
//       console.log("purchasedProduct", error);
//     });
// };
// useEffect(() => {
//   // getAllProduct();
//   // getAllPurchseProduct();
// }, []);

// useEffect(() => {
//   // getAllProduct();
//   // getAllPurchseProduct();
//   createFilterList();
// }, [selectedGoals]);

// let filterDataWithSubject = allProduct.productLineItems[0]
// for (let i = 0; i < getProductWithSUbjectId.length; i++) {
//   for (
//     let j = 0;
//     j < getProductWithSUbjectId[i].productLineItems.length;
//     j++
//   ) {
//     let id = getProductWithSUbjectId[i].productLineItems[j].subjects.filter(
//       (id) => id.id === element.subjectId
//     );
//     console.log(id);
//   }
// }
// console.log(getProductWithSUbjectId?.productLineItems);
// console.log("element", element.subjectId);

import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { Badge, Provider } from "react-native-paper";
import { Colors, Opacity } from "../../theme/Variables";
import { useTheme } from "../../hooks";
import {
  ChangeYourCategoryBottomSheet,
  ReferandearnBottomsheet,
  Header,
} from "../../components";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { getProductsData } from "../../services/productService";
import { showProductsData } from "../../store/productData";
import { getMyPurchasedProducts } from "../../services/studentService";
import { showPurchasedProduct } from "../../store/purchasedProduct";
import { notifyMessage } from "../../utils/error-toast-API";
import { userActivity } from "../../utils/userActivity";

let recommendedProducts;

const LandingAssesment = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const scrollViewRef = useRef(null);
  const dispatch = useDispatch();
  const selectedGoals = useSelector(
    (state) => state.myGoalData.chooseMyGoalDataContainer
  );

  const [
    changeYourCategoryBottomsheetVisible,
    setchangeYourCategoryBottomsheetVisible,
  ] = React.useState(false);
  const [referAndEarnBottomsheetVisible, setreferAndEarnBottomsheetVisible] =
    React.useState(false);
  const [allProduct, setAllProduct] = useState([]);
  const [studentPurchasedProduct, setStudentPurchasedProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterData, setFilterData] = useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [filteredRecommendedProducts, setFilteredRecommendedProducts] =
    useState([]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  let params = {
    active: true,
    // mode: "LMS",
    catagoryCode: selectedGoals[0].categoryName,
    examId: selectedGoals[0].exams[0].examId,
    keyFeature: "ASSESSMENT",
    state: "PUBLISHED",
  };

  const goToProductPurchasedScreen = () => {
    navigation.navigate("ProductPurchased");
  };
  const goToRecommendedScreen = () => {
    navigation.navigate("Recommended");
  };

  const goToCoinScreen = () => {
    navigation.navigate("Coins");
  };

  const gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct = (
    productId
  ) => {
    navigation.navigate("ProductInfositeAfterEnroll", { productId });
  };

  const gotoProductInfositeBeforeEnrollScreen = (productId) => {
    navigation.navigate("ProductInfositeBeforeEnroll", { productId });
  };

  const openCategoryBottomSheet = () => {
    setchangeYourCategoryBottomsheetVisible(true);
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchAllProducts();
      createFilterList();
    }, [])
  );

  useEffect(() => {
    fetchAllProducts();
    createFilterList();
    const tabPath = "/post-login/AssessmentTab";
    userActivity(tabPath);
  }, [selectedGoals]);

  const fetchAllProducts = async () => {
    setIsLoading(true);
    try {
      const accessToken = await AsyncStorage.getItem("accessToken");
      const recommendedProductsResponse = await getProductsData(
        accessToken,
        params
      );
      recommendedProducts = recommendedProductsResponse.data.content;
      const purchasedProductsResponse = await getMyPurchasedProducts(
        accessToken
      );
      const purchasedProducts = purchasedProductsResponse.data;
      console.log("purchasedProducts", purchasedProducts);
      let purchasedProductsAfterFilter = purchasedProducts.filter(
        (ele) => ele?.prop?.product?.keyFeature === "ASSESSMENT"
      );
      const recommendedProductsNotPurchased = recommendedProducts.filter(
        (recommendedProduct) => {
          return !purchasedProductsAfterFilter.some(
            (purchasedProduct) =>
              purchasedProduct.prop.product?.keyFeature === "ASSESSMENT" &&
              purchasedProduct.prop.product?.id === recommendedProduct.id
          );
        }
      );
      setAllProduct(recommendedProductsNotPurchased);
      setFilteredRecommendedProducts(recommendedProductsNotPurchased);
      dispatch(showProductsData(recommendedProductsNotPurchased));
      setStudentPurchasedProduct(purchasedProductsAfterFilter);
      setIsLoading(false);
      dispatch(showPurchasedProduct(purchasedProductsAfterFilter));
    } catch (error) {
      setIsLoading(false);
      setAllProduct([]);
      if (
        (error.response && error.response.status === 401) ||
        error.code === "invalid_grant"
      ) {
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
        AsyncStorage.removeItem("accessToken");
        notifyMessage("Login required");
      } else {
        notifyMessage("Something went wrong while fetching purchased product");
      }
      console.log("Error:", error);
    }
  };

  const createFilterList = () => {
    let allSubjectList = selectedGoals[0].exams[0].subjects.map((ele) => {
      let obj = { ...ele, isChecked: false };
      return obj;
    });
    let filterTypeList = [
      { subject: "ALL", isChecked: true, subjectId: "ALL" },
      ...allSubjectList,
    ];
    setFilterData(filterTypeList);
  };

  const handleButtonPress = (index, element) => {
    const updatedData = [...filterData];
    updatedData.forEach((ele) => (ele.isChecked = false));
    updatedData[index].isChecked = true;
    setFilterData(updatedData);
    if (element.subjectId === "ALL") {
      setFilteredRecommendedProducts(allProduct);
    } else {
      const filteredProducts = allProduct.filter((product) => {
        return product?.productLineItems[0].subjects.some(
          (subject) => subject.id === element.subjectId
        );
      });
      setFilteredRecommendedProducts(filteredProducts);
    }
    const buttonWidth = 100;
    const scrollX = index * buttonWidth;
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: scrollX, y: 0, animated: true });
    }
  };

  return (
    <Provider>
      <View style={styles.container}>
        <StatusBar backgroundColor="#0D0D1B" barStyle="light-content" />
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color={Colors.buttonBackgroundColor}
            />
          </View>
        ) : (
          <View>
            <View style={{ backgroundColor: "#0D0D1B", paddingBottom: "1%" }}>
              <Header
                goToCoinScreen={goToCoinScreen}
                openCategoryBottomSheet={openCategoryBottomSheet}
              />
              <ScrollView
                ref={scrollViewRef}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
              >
                <View
                  style={[
                    Layout.row,
                    {
                      marginVertical: "2%",
                    },
                  ]}
                >
                  {filterData.map((ele, i) => (
                    <TouchableOpacity
                      key={i}
                      style={[
                        styles.button,
                        {
                          borderColor: Colors.buttonBorderColor,
                          borderWidth: ele.isChecked == true ? 1 : 0,
                        },
                      ]}
                      onPress={() => {
                        handleButtonPress(i, ele);
                      }}
                    >
                      <Text
                        style={[
                          ele.isChecked == true
                            ? styles.activeButton
                            : styles.buttonText,
                          Fonts.fontSizeTiny,
                          Fonts.fontWeightLarge,
                        ]}
                      >
                        {ele.subject}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
            <ScrollView
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            >
              {studentPurchasedProduct.length === 0 &&
              allProduct.length === 0 ? (
                <Text
                  style={{
                    textAlign: "center",
                    marginTop: "50%",
                    fontSize: 18,
                    fontWeight: "700",
                    color: "white",
                  }}
                >
                  Product not found
                </Text>
              ) : (
                <ScrollView>
                  <View
                    style={[
                      Layout.paddingForFullScreen,
                      { paddingBottom: "10%" },
                    ]}
                  >
                    {studentPurchasedProduct.length > 0 ? (
                      <View
                        style={[
                          Layout.display,
                          Layout.row,
                          Layout.justifyContentBetween,
                        ]}
                      >
                        <Text
                          style={[
                            Fonts.fontSizeTiny,
                            Fonts.fontWeightLarge,
                            Fonts.textUppercase,
                            { color: Colors.textGray },
                          ]}
                        >
                          PRODUCT PURCHASED
                        </Text>
                        <TouchableOpacity onPress={goToProductPurchasedScreen}>
                          <View
                            style={[
                              Layout.display,
                              Layout.row,
                              Layout.alignItemsCenter,
                            ]}
                          >
                            <Text
                              style={[
                                Fonts.fontWeightTiny,
                                Fonts.fontWeightLarge,
                                {
                                  color: Colors.buttonTextColor,
                                  marginRight: 5,
                                },
                              ]}
                            >
                              SEE ALL
                            </Text>
                            <Image
                              style={{ width: 7, height: 11, top: -1 }}
                              source={Images.assessment.seeAllArrow}
                              resizeMode="contain"
                            />
                          </View>
                        </TouchableOpacity>
                      </View>
                    ) : null}

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {studentPurchasedProduct?.map((item, i) => {
                        const studentTenure = item.prop.product?.studentTenure;
                        const tenureInDays = studentTenure
                          ? studentTenure * 30
                          : null;
                        const expiryMessage = tenureInDays
                          ? `Expiring in ${tenureInDays} days`
                          : "Calculating...";
                        console.log("tenureInDays", tenureInDays);
                        return (
                          <TouchableOpacity
                            key={i}
                            onPress={() =>
                              gotoProductInfositeAfterEnrollScreenAfterPurchaseProduct(
                                item.productId
                              )
                            }
                            style={[
                              Layout.fullHeight,
                              {
                                backgroundColor: Colors.CardBackgroundColor,
                                height: 100,
                                borderRadius: 14,
                                width: 241,
                                margin: 12,
                                marginTop: 6,
                                paddingBottom: "4%",
                                marginBottom: 5,
                                marginLeft: 0,
                              },
                            ]}
                          >
                            <View style={[Layout.row]}>
                              <View style={[{ width: "60%" }]}>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    {
                                      color: Colors.white,
                                      marginLeft: "8%",
                                      marginTop: "8%",
                                    },
                                  ]}
                                  numberOfLines={2}
                                  ellipsizeMode="tail"
                                >
                                  {item.prop.product?.productName}
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.streakTextColor,
                                      top: 5,
                                      marginLeft: "8%",
                                    },
                                  ]}
                                >
                                  {expiryMessage}
                                </Text>
                              </View>
                              <View
                                style={[
                                  Layout.alignItemsEnd,
                                  { width: "36%", marginTop: "5%" },
                                ]}
                              >
                                <Image
                                  source={{ uri: item.prop.product?.imageUrl }}
                                  style={styles.image}
                                />
                              </View>
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>

                    <View style={{ marginTop: "6%" }}>
                      {filteredRecommendedProducts?.length > 0 && (
                        <View
                          style={[
                            Layout.display,
                            Layout.row,
                            Layout.justifyContentBetween,
                          ]}
                        >
                          <Text
                            style={[
                              Fonts.fontSizeTiny,
                              Fonts.fontWeightLarge,
                              Fonts.textUppercase,
                              { color: Colors.textGray },
                            ]}
                          >
                            RECOMMENDED
                          </Text>

                          <TouchableOpacity onPress={goToRecommendedScreen}>
                            <View
                              style={[
                                Layout.display,
                                Layout.row,
                                Layout.alignItemsCenter,
                              ]}
                            >
                              <Text
                                style={[
                                  Fonts.fontWeightTiny,
                                  Fonts.fontWeightLarge,
                                  {
                                    color: Colors.buttonTextColor,
                                    marginRight: 5,
                                  },
                                ]}
                              >
                                SEE ALL
                              </Text>
                              <Image
                                style={{ width: 7, height: 11 }}
                                source={Images.assessment.seeAllArrow}
                                resizeMode="contain"
                              />
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {filteredRecommendedProducts?.map((item, index) => (
                        <TouchableOpacity
                          style={{ top: 5 }}
                          key={index}
                          onPress={() =>
                            gotoProductInfositeBeforeEnrollScreen(item.id)
                          }
                        >
                          <View
                            style={[
                              styles.card,
                              Layout.paddingForCard,
                              { paddingBottom: "10%" },
                            ]}
                          >
                            <View style={[Layout.row]}>
                              <View style={[{ width: "60%" }]}>
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { color: Colors.white, marginTop: "6%" },
                                  ]}
                                  numberOfLines={2}
                                  ellipsizeMode="tail"
                                >
                                  {item.productName}
                                </Text>
                                <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.streakTextColor,
                                      top: 5,
                                    },
                                  ]}
                                >
                                  {item.studentTenure} months
                                </Text>
                              </View>
                              <View
                                style={[
                                  Layout.alignItemsEnd,
                                  { width: "40%", marginTop: "3%" },
                                ]}
                              >
                                <Image
                                  source={{ uri: item.imageUrl }}
                                  style={styles.image}
                                />
                              </View>
                            </View>

                            <View
                              style={[Layout.rowHCenter, { marginTop: "4%" }]}
                            >
                              {/* <View style={[Layout.rowHCenter]}>
                              <Image
                                style={{
                                  width: 11,
                                  height: 11,
                                  marginRight: "0%",
                                  marginLeft: "4%",
                                }}
                                source={Images.header.coin}
                                resizeMode="contain"
                              />
                              <View style={styles.overlay} />
                              <Text
                                style={[
                                  styles.text,
                                  { left: 3, color: "#FEE98D" },
                                ]}
                              >
                                120
                              </Text>
                            </View> */}

                              {/* <View style={[Layout.rowHCenter]}>
                                <Image
                                  style={{
                                    width: 15,
                                    height: 15,
                                    // left: 10,
                                  }}
                                  source={Images.header.coin}
                                  resizeMode="contain"
                                />
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { left: 5, color: Colors.white },
                                  ]}
                                >
                                  {Math.floor(item.totalPrice)}
                                </Text>
                              </View> */}

                              <View style={[Layout.rowHCenter]}>
                                {/* <Text
                                  style={[
                                    Fonts.fontSizeSmall,
                                    Fonts.fontWeightSmall,
                                    {
                                      color: Colors.white,
                                      opacity: Opacity.opacity,
                                      top: 2,
                                      left: 10,
                                    },
                                  ]}
                                >
                                  or
                                </Text> */}
                                <Text
                                  style={[
                                    Fonts.fontSizeTiny,
                                    Fonts.fontWeightLarge,
                                    { left: 0, color: Colors.white },
                                  ]}
                                >
                                  ₹ {Math.floor(item.totalPrice)}
                                </Text>
                              </View>
                            </View>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </ScrollView>
              )}
            </ScrollView>
          </View>
        )}

        <ChangeYourCategoryBottomSheet
          setchangeYourCategoryBottomsheetVisible={
            setchangeYourCategoryBottomsheetVisible
          }
          changeYourCategoryBottomsheetVisible={
            changeYourCategoryBottomsheetVisible
          }
        />
        <ReferandearnBottomsheet
          setreferAndEarnBottomsheetVisible={setreferAndEarnBottomsheetVisible}
          referAndEarnBottomsheetVisible={referAndEarnBottomsheetVisible}
        />
      </View>
    </Provider>
  );
};
export default LandingAssesment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  loader: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  indicatorText: {
    fontSize: 18,
    marginTop: 12,
    color: "white",
  },
  examTypeText: {
    fontSize: 22,
    color: "#31569A",
    fontStyle: "normal",
    lineHeight: 33,
    fontWeight: 500,
  },
  viewAllText: {
    fontSize: 14,
    color: "#F26D0C",
    fontStyle: "normal",
    lineHeight: 21,
    fontWeight: 400,
    textDecorationLine: "underline",
  },
  card: {
    backgroundColor: Colors.CardBackgroundColor,
    width: 241,
    borderRadius: 16,
    height: 124,
    margin: 12,
    marginLeft: 0,
    // padding: "6%",
  },
  getRewardView: {
    width: "auto",
    height: 20,
    borderRadius: 3,
    justifyContent: "center",
    padding: "1%",
    paddingLeft: "1%",
    backgroundColor: Colors.getRewardCardBackgroundColor,
    position: "absolute",
    top: -10,
    left: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode:"contain"
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontFamily: "Poppins-Regular",
    lineHeight: 27,
    color: "#0A1F44",
  },
  subtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 18,
    color: "#69788C",
    fontStyle: "normal",
    marginLeft: "2%",
  },
  description: {
    fontFamily: "Poppins-Regular",
    marginTop: "0%",
    height: 90,
    width: "60%",
    flexWrap: "wrap",
  },
  verticalwidth: {
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: "3%",
    width: "100%",
    borderColor: "#E2E2E2",
    borderWidth: 1,
    elevation: 2,
  },
  button: {
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.CardBackgroundColor,
    paddingLeft: 22,
    paddingRight: 22,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    marginRight: 1,
    marginTop: 0,
    borderWidth: 1,
    borderColor: Colors.CardBackgroundColor,
  },
  activeButton: {
    color: Colors.buttonBorderColor,
  },
  buttonText: {
    color: Colors.streakTextColor,
    opacity: Opacity.opacity,
  },
  overlay: {
    position: "absolute",
    backgroundColor: "white",
    height: 1,
    width: "85%",
  },
  text: {
    fontSize: 11,
    fontWeight: "400",
  },
});
