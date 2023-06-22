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
        backgroundColor: '#474752',
        borderRadius: 5,
        marginTop: 20, // Add margin-top value as per your requirement
        position: 'relative',
    },
    progressText: {
        position: 'absolute',
        top: -30,
        marginLeft: '72%',
        marginBottom: 10,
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

// import { StyleSheet, Text, View } from 'react-native';
// import React from 'react';

// const ProgressBar = ({ percentage, newData }) => {
//     const progressWidth = `${percentage}%`;
//     return (
//         <View style={styles.progressBarContainer}>
//             <View style={styles.rowContainer}>
//                 <Text style={styles.progressText}>{`${percentage}% Complete`}</Text>
//                 <Text style={styles.newDataText}>{newData}</Text>
//             </View>
//             <View style={styles.progressBarBackground}>
//                 <View style={[styles.progressBar, { width: progressWidth }]} />
//             </View>
//         </View>
//     );
// };

// export default ProgressBar;

// const styles = StyleSheet.create({
//     progressBarContainer: {
//         width: '90%',
//         height: 3,
//         backgroundColor: '#474752',
//         borderRadius: 5,
//         marginTop: 20,
//         position: 'relative',
//     },
//     rowContainer: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 10,
//     },
//     progressText: {
//         color: '#FFFFFF',
//         fontSize: 14,
//         fontWeight: '400',
//     },
//     newDataText: {
//         color: '#FFFFFF',
//         fontSize: 14,
//         fontWeight: '400',
//     },
//     progressBarBackground: {
//         flex: 1,
//         borderRadius: 5,
//         overflow: 'hidden',
//     },
//     progressBar: {
//         height: '100%',
//         backgroundColor: '#FF575F',
//     },
// });
