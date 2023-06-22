import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/Variables';
import { useTheme } from '../../hooks';

const ProgressBar = ({ percentage }) => {
    const { Layout, Images, Fonts } = useTheme();
    const progressWidth = `${percentage}%`;
    return (
        <View style={styles.progressBarContainer}>
            <View style={[Layout.display, Layout.row]}>
                <Text style={styles.progressText1}>NEO Journey</Text>
                <Text style={styles.progressText}>{`${percentage}% Complete`}</Text>
            </View>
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
        top: -15,
        backgroundColor: '#474752',
        borderRadius: 5,
        position: 'relative',
    },
    progressText: {
        position: 'absolute',
        top: -30,
        marginLeft: '72%',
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
    progressText1: {
        position: 'absolute',
        top: -30,
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 400
    }
});
