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


import { Text, View, TextInput, Button, Alert } from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function App() {
    const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            firstName: '',
            lastName: ''
        }
    });

    const onSubmit = data => console.log(data);

    return (
        <View>
            <Controller
                control={control}
                rules={{
                    required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="First name"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
                name="firstName"
            />
            {errors.firstName && <Text style={{ color: 'red', fontSize: 15 }}>This is required.</Text>}

            <Controller
                control={control}
                rules={{
                    maxLength: 100,
                    required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="Last name"
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
                name="lastName"
            />
            {errors.lastName && <Text>This is required.</Text>}
            <Button title="Submit" onPress={handleSubmit(onSubmit)} />
        </View>
    );
}
