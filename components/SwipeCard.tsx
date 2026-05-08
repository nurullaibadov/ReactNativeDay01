import React from 'react';
import { StyleSheet, View, Text, Dimensions, Image, TouchableOpacity } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolation,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

interface Profile {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
  rizz: string;
  huzzScore: number;
  instagram: string;
}

interface SwipeCardProps {
  profile: Profile;
  onSwipeLeft: (id: string) => void;
  onSwipeRight: (id: string) => void;
  isFirst: boolean;
}

export default function SwipeCard({ profile, onSwipeLeft, onSwipeRight, isFirst }: SwipeCardProps) {
  const { colors } = useTheme();
  const [currentImgIndex, setCurrentImgIndex] = React.useState(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Mock multiple images for the demo
  const images = [
    profile.image,
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop'
  ];

  const nextImage = () => {
    if (currentImgIndex < images.length - 1) {
      setCurrentImgIndex(currentImgIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImgIndex > 0) {
      setCurrentImgIndex(currentImgIndex - 1);
    }
  };

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        if (event.translationX > 0) {
          translateX.value = withSpring(SCREEN_WIDTH * 1.5);
          runOnJS(onSwipeRight)(profile.id);
        } else {
          translateX.value = withSpring(-SCREEN_WIDTH * 1.5);
          runOnJS(onSwipeLeft)(profile.id);
        }
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-8, 0, 8],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      Math.abs(translateX.value),
      [0, SCREEN_WIDTH],
      [1, 0.95],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
        { scale: scale },
      ],
    };
  });

  const likeOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0.5, 1.2], Extrapolation.CLAMP) }],
  }));

  const nopeOpacity = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD, 0], [1, 0], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(translateX.value, [-SWIPE_THRESHOLD, 0], [1.2, 0.5], Extrapolation.CLAMP) }],
  }));

  if (!isFirst) {
    return (
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, transform: [{ scale: 0.9 }] }]}>
        <Image source={{ uri: profile.image }} style={styles.image} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={styles.gradient}>
          <View style={styles.info}>
            <Text style={styles.name}>{profile.name}, {profile.age}</Text>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, cardStyle, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Image source={{ uri: images[currentImgIndex] }} style={styles.image} />
        
        <View style={styles.imageControls}>
          <TouchableOpacity style={styles.imageControlArea} onPress={prevImage} />
          <TouchableOpacity style={styles.imageControlArea} onPress={nextImage} />
        </View>

        <View style={styles.pagination}>
          {images.map((_, i) => (
            <View 
              key={i} 
              style={[
                styles.paginationDot, 
                { backgroundColor: i === currentImgIndex ? colors.primary : 'rgba(255,255,255,0.4)' }
              ]} 
            />
          ))}
        </View>
        
        <View style={styles.topOverlay}>
          <View style={[styles.huzzBadge, { backgroundColor: colors.secondary }]}>
            <Ionicons name="flash" size={14} color="#fff" />
            <Text style={styles.huzzText}>{profile.huzzScore}% RIZZ</Text>
          </View>
          <View style={[styles.vibeBadge, { backgroundColor: colors.accent }]}>
            <Text style={styles.vibeText}>98% VIBE</Text>
          </View>
        </View>

        <Animated.View style={[styles.likeBadge, likeOpacity]}>
          <Ionicons name="heart" size={80} color={colors.accent} />
        </Animated.View>

        <Animated.View style={[styles.nopeBadge, nopeOpacity]}>
          <Ionicons name="close-circle" size={80} color="#F44336" />
        </Animated.View>

        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.9)']} style={styles.gradient}>
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{profile.name}, {profile.age}</Text>
              <TouchableOpacity style={[styles.directMessage, { backgroundColor: colors.primary }]}>
                <Ionicons name="paper-plane" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.rizzBanner}>
              <Text style={styles.rizzTitle}>SECRET RIZZ</Text>
              <Text style={styles.rizzText}>"{profile.rizz}"</Text>
            </View>
            
            <View style={styles.socialRow}>
              <Ionicons name="logo-instagram" size={16} color={colors.accent} />
              <Text style={styles.socialText}>{profile.instagram}</Text>
            </View>

            <Text style={styles.bio}>{profile.bio}</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: SCREEN_WIDTH - 30,
    height: SCREEN_HEIGHT - 240,
    borderRadius: 30,
    position: 'absolute',
    borderWidth: 2,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#222',
  },
  topOverlay: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  imageControls: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  imageControlArea: {
    flex: 1,
  },
  pagination: {
    position: 'absolute',
    top: 10,
    left: 20,
    right: 20,
    flexDirection: 'row',
    gap: 5,
    zIndex: 11,
  },
  paginationDot: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  vibeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  vibeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: '900',
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  directMessage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
    padding: 25,
  },
  info: {
    marginBottom: 10,
  },
  name: {
    fontSize: 34,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -1,
    marginBottom: 10,
  },
  huzzBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  huzzText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 5,
    letterSpacing: 1,
  },
  rizzBanner: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: 12,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  rizzTitle: {
    color: '#34E89E',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 4,
  },
  rizzText: {
    color: '#fff',
    fontSize: 15,
    fontStyle: 'italic',
    fontWeight: '600',
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  socialText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 6,
    fontWeight: 'bold',
    opacity: 0.8,
  },
  bio: {
    fontSize: 15,
    color: '#fff',
    lineHeight: 22,
    opacity: 0.9,
    fontWeight: '400',
  },
  likeBadge: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    zIndex: 100,
  },
  nopeBadge: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    zIndex: 100,
  },
  badgeText: {
    display: 'none', // Using icons instead for a cleaner look
  },
});
