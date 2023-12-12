/**
 * This file contains all application's style relative to fonts
 */
import { StyleSheet } from 'react-native';
import { ThemeVariables } from '../../@types/theme';

export default function ({ FontSize, Colors, FontWeight }: ThemeVariables) {
  return StyleSheet.create({
    fontSizeTooSmall: {
      fontSize: FontSize.tooSmall,
      fontFamily: 'Poppins-Regular',
    },
    fontSizeSmall: {
      fontSize: FontSize.small,
      fontFamily: 'Poppins-Regular',
    },
    fontSizeTiny: {
      fontSize: FontSize.tiny,
      fontFamily: 'Poppins-Medium',
    },
    fontSizeExtraSmall: {
      fontSize: FontSize.extraSmall,
      fontFamily: 'Poppins-Medium',
    },
    fontSizeRegular: {
      fontSize: FontSize.regular,
      // fontFamily: "Poppins-Medium"
    },
    fontSizeExtraRegular: {
      fontSize: FontSize.extraRegular,
      fontFamily: 'Poppins-Italic',
    },
    fontSizeLarge: {
      fontSize: FontSize.large,
      fontFamily: 'Poppins-Bold',
    },
    fontSizeExtraLarge: {
      fontSize: FontSize.extraLarge,
      fontFamily: 'Poppins-Medium',
    },
    fontWeightSmall: {
      fontWeight: FontWeight.small,
    },
    fontWeightTiny: {
      fontWeight: FontWeight.tiny,
    },
    fontWeightRegular: {
      fontWeight: FontWeight.regular,
      fontFamily: 'Poppins-SemiBold',
    },
    fontWeightLarge: {
      // fontWeight: FontWeight.large,
      fontFamily: 'Poppins-SemiBold',
    },
    textUppercase: {
      textTransform: 'uppercase',
    },
    titleSmall: {
      fontSize: FontSize.small * 1.5,
      fontWeight: FontWeight.large,
      color: Colors.textGray800,
    },
    titleRegular: {
      fontSize: FontSize.regular * 2,
      fontWeight: FontWeight.large,
      color: Colors.textGray800,
    },
    titleLarge: {
      fontSize: FontSize.large * 2,
      fontWeight: FontWeight.large,
      color: Colors.textGray800,
    },
    textCenter: {
      textAlign: 'center',
    },
    textJustify: {
      textAlign: 'justify',
    },
    textLeft: {
      textAlign: 'left',
    },
    textRight: {
      textAlign: 'right',
    },
    textError: {
      color: Colors.error,
    },
    textSuccess: {
      color: Colors.success,
    },
    textPrimary: {
      color: Colors.primary,
    },
    textLight: {
      color: Colors.textGray200,
    },
    textLobster: {
      fontFamily: 'lobster',
      fontWeight: FontWeight.large,
    },
    poppinsRegular: {
      fontFamily: 'Poppins-Regular',
    },
    poppinsMedium: {
      fontFamily: 'Poppins-Medium',
    },
    poppinsBlack: {
      fontFamily: 'Poppins-Black',
    },
    poppinsItalic: {
      fontFamily: 'Poppins-Italic',
    },
  });
}
