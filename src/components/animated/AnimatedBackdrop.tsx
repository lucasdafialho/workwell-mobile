import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { palette } from '../../styles/theme';

const { width, height } = Dimensions.get('window');

export const AnimatedBackdrop = () => {
  const translateY1 = useRef(new Animated.Value(-50)).current;
  const opacity1 = useRef(new Animated.Value(0.6)).current;
  const translateY2 = useRef(new Animated.Value(50)).current;
  const opacity2 = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY1, {
        toValue: 0,
        duration: 2000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(opacity1, {
        toValue: 0.95,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(translateY2, {
        toValue: 0,
        duration: 2500,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(opacity2, {
        toValue: 0.9,
        duration: 2500,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity1, opacity2, translateY1, translateY2]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[
          styles.blob,
          { top: -height * 0.15, left: -width * 0.2, transform: [{ translateY: translateY1 }], opacity: opacity1 },
        ]}
      >
        <LinearGradient colors={palette.gradientPrimary} style={styles.blobGradient} />
      </Animated.View>

      <Animated.View
        style={[
          styles.blobSmall,
          { bottom: -height * 0.1, right: -width * 0.25, transform: [{ translateY: translateY2 }], opacity: opacity2 },
        ]}
      >
        <LinearGradient colors={palette.gradientSecondary} style={styles.blobGradient} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: width,
    transform: [{ rotate: '15deg' }],
    opacity: 0.2,
  },
  blobSmall: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width,
    transform: [{ rotate: '-8deg' }],
    opacity: 0.18,
  },
  blobGradient: {
    flex: 1,
    borderRadius: width,
  },
});
