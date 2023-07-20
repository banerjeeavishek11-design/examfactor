// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const ApiScreen = () => {
//   return (
//     <View>
//       <Text>ApiScreen</Text>
//     </View>
//   )
// }

// export default ApiScreen

// const styles = StyleSheet.create({})


// import { Text, View, TextInput, Button, Alert } from "react-native";
// import { useForm, Controller } from "react-hook-form";

// export default function App() {
//     const { control, handleSubmit, formState: { errors } } = useForm({
//         defaultValues: {
//             firstName: '',
//             lastName: ''
//         }
//     });

//     const onSubmit = data => console.log(data);

//     return (
//         <View>
//             <Controller
//                 control={control}
//                 rules={{
//                     required: true,
//                 }}
//                 render={({ field: { onChange, onBlur, value } }) => (
//                     <TextInput
//                         placeholder="First name"
//                         onBlur={onBlur}
//                         onChangeText={onChange}
//                         value={value}
//                     />
//                 )}
//                 name="firstName"
//             />
//             {errors.firstName && <Text style={{ color: 'red', fontSize: 15 }}>This is required.</Text>}

//             <Controller
//                 control={control}
//                 rules={{
//                     maxLength: 100,
//                     required: true,
//                 }}
//                 render={({ field: { onChange, onBlur, value } }) => (
//                     <TextInput
//                         placeholder="Last name"
//                         onBlur={onBlur}
//                         onChangeText={onChange}
//                         value={value}
//                     />
//                 )}
//                 name="lastName"
//             />
//             {errors.lastName && <Text>This is required.</Text>}
//             <Button title="Submit" onPress={handleSubmit(onSubmit)} />
//         </View>
//     );
// }


import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { useNavigation, DrawerActions } from '@react-navigation/native';
import MathJax from 'react-native-mathjax'
import { WebView } from 'react-native-webview';
import HTMLView from 'react-native-htmlview';

const htmlContent = `
<html>
    <body>
      <h6>Hello, this is HTML content!</h6>
      <p>You can display any HTML content here.</p>
    </body>
  </html>
<ul>
  <li>Complete CUET Syllabus will be covered</li>
  <li>We will cover Physics</li>
  <li>Scheduled tests will be held.</li>
  <li>The complete course will be accessible to all the students until the CUET 2024 exams.</li>
</ul>
`;
const ApiScreen = () => {
    const navigation = useNavigation();
    return (
        <View>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: '5%', marginLeft: '5%' }}>
                <Text>back</Text>
            </TouchableOpacity>
            <MathJax
                html={'Solve the equation $\\frac{x-2}{x+3}=\\frac{x-3}{2}$'}
            />
            <MathJax
                html={'A. $x=1\\pm\\sqrt{6}$'}
            />
            <MathJax
                html={'B. $x=1\\pm2\\sqrt{3}$'}
            />
            {/* <MathJax
          html={'C. $x=1\\pm2i$'}
        /> */}
            {/* <MathJax
          html={'D. $x=-1\\pm\\sqrt{6}$'}
        /> */}
            <MathJax
                html={'Solution<br><br>$\\frac{x-2}{x+3}=\\frac{x-3}{2}$<br>$2(x-2)=(x-3)(x+3)$<br>$2x-4=x^2-9$<br>$x^2-2x-5=0$<br><br>$x=\\frac{-(-2)\\pm\\sqrt{(-2)^2-4(1)(-5)}}{2(1)}$<br>$x=\\frac{2\\pm\\sqrt{24}}{2}$<br>$x=1\\pm\\sqrt{6}$'}
            />
            <MathJax
                html={'<br><p>This is an equation</p>'}
            />
             <HTMLView value={htmlContent}  />
        </View>
    )
}

export default ApiScreen

const styles = StyleSheet.create({})