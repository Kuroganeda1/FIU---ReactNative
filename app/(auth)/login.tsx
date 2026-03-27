import { COLORS } from "@/constants/theme";
import { styles } from "@/styles/auth.styles";
import { useSSO } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function login() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    console.log("🔄 Starting Google Sign-In...");
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (setActive && createdSessionId) {
        setActive({ session: createdSessionId });
        console.log("🚀 Navigating to (tabs)...");
        router.replace("/(tabs)");
      } else {
        console.log("⚠️ Authentication failed. No session ID returned.");
      }
    } catch (error) {
      console.error("🔴 OAuth error:", JSON.stringify(error, null, 2));
    }
  };

  return (
      <View style={styles.container}>
        {/* Brand Section */}

        <View style={styles.brandSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="school" size={64} color={COLORS.primary}>
              {" "}
            </Ionicons>
          </View>
          <Text style={styles.appName}> FIU</Text>
          <Text style={styles.tagline}> Build money confidence daily.</Text>

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <Image
              source={require("../../assets/images/auth-bg.png")}
              style={styles.illustration}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Login Section */}
        <View style={styles.loginSection}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
            activeOpacity={0.9}
          >
            <View style={styles.googleIconContainer}>
              <Ionicons
                name="logo-google"
                size={20}
                color={COLORS.surface}
              ></Ionicons>
            </View>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            {" "}
            By continuing, you agree to our Terms and Privacy Policy
          </Text>
        </View>
      </View>
  );
  ;
}
