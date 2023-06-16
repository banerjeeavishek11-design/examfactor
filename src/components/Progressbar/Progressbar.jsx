import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ProgressBar = ({ percentage }) => {
    const progressWidth = `${percentage}%`;
    return (
        <View style={styles.progressBarContainer}>
            <Text style={styles.progressText}>{`${percentage}% Complete`}</Text>
            <View style={styles.progressBarBackground}>
                <View style={[styles.progressBar, { width: progressWidth, }]} />
            </View>
        </View>
    );
};


export default ProgressBar;

const styles = StyleSheet.create({
    progressBarContainer: {
        width: '90%',
        height: 3,
        backgroundColor: '#474752',
        borderRadius: 5,
        marginTop: 20, // Add margin-top value as per your requirement
        position: 'relative',
    },
    progressText: {
        position: 'absolute',
        top: -30,
        marginBottom: 10, // Add margin-bottom value as per your requirement
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 400
    },
    progressBarBackground: {
        flex: 1,
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#FF575F'
    },
});

