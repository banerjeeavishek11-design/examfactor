import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

let getApiData = []
const ApiScreen = () => {

    useEffect(() => {
        // getData()
        // addProduct()
        updateData()
    }, [])

    // const getData = async () => {
    //     try {
    //         const data = await axios.get('https://fakestoreapi.com/products/categories')
    //         getApiData = data.data
    //         console.log(data)
    //     } catch (error) {
    //         console.log(error.status)
    //     }
    // }

    // const getData = async () => {
    //     await axios.get('https://fakestoreapi.com/products/categories')
    //         .then((res) => {
    //             getApiData = res.data
    //             console.log(getApiData)
    //         }).catch((error) => {
    //             console.log(error)
    //         })
    // }

    // let data = {
    //     title: 'test product',
    //     price: 13.5,
    //     description: 'lorem ipsum set',
    //     image: 'https://i.pravatar.cc',
    //     category: 'electronic',
    // }

    // const addProduct = async () => {
    //     const res = await axios.post('https://fakestoreapi.com/products', data)
    //     console.log(res.data)
    // }

    const data = {
        title: 'test product 7',
        price: 13.5,
        description: 'lorem ipsum set',
        image: 'https://i.pravatar.cc',
        category: 'electronic'
    }

    const updateData = async () => {
        const res = await axios.delete(`https://fakestoreapi.com/products/6`);
        console.log(res.data)
    }

    return (
        <View>
            <Text>Apidata</Text>
        </View>
    )
}

export default ApiScreen

const styles = StyleSheet.create({})