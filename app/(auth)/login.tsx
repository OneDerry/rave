import { COLORS } from "@/constants/theme";
import { useSSO } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Login() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (setActive && createdSessionId) {
        setActive({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (error) {
      console.error("OAuth error:", error);
    }
  };

  return (
    <View className="flex-1 items-center justify-center px-6">
      <View className="items-center mb-8">
        <Ionicons name="leaf" size={70} color={"green"} />
        <Text className="text-green-700 font-semibold text-5xl mt-4 ">
          Rave
        </Text>
        <Text className="mt-2" style={{ color: COLORS.grey }}>
          Don't miss anything
        </Text>
      </View>

      <View className="items-center mb-8">
        <Image
          source={require("../../assets/images/auth.png")}
          resizeMode="contain"
          className="h-80"
        />
      </View>

      <View className="w-full items-center mb-4">
        <TouchableOpacity
          className="border-2 p-4 rounded-xl bg-white w-full max-w-sm"
          onPress={handleGoogleSignIn}
          activeOpacity={0.9}
        >
          <View className="flex-row items-center justify-center gap-2">
            <Ionicons name="logo-google" size={20} color={COLORS.surface} />
            <Text
              className="text-xl font-semibold"
              style={{ color: COLORS.surface }}
            >
              Continue with Google
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* <View className="mt-4 w-full items-center mb-4">
        <Text className="text-xl font-semibold text-white">Or</Text>
      </View> */}

      {/* <View className="mt-4 w-full items-center mb-4">
        <Text className="text-xl font-semibold text-white mb-4">Sign in</Text>
        <TextInput
          autoCapitalize="none"
          value={emailAddress}
          placeholder="Enter email"
          onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
          className="border-2 border-white p-2 bg-[beige] w-60 rounded-xl"
        />
        <TextInput
          value={password}
          placeholder="Enter password"
          secureTextEntry={true}
          onChangeText={(password) => setPassword(password)}
          className="border-2 border-white p-2 bg-[beige] w-60 rounded-xl mt-3"
        />
        <TouchableOpacity
          onPress={onSignInPress}
          className="border-2 p-2 rounded-xl bg-white mt-4 max-w-sm"
        >
          <Text>Continue</Text>
        </TouchableOpacity>

        <View className="mt-4 w-full items-center mb-4">
          <Text className="text-xl font-semibold text-white">Or</Text>
        </View>

        <View style={{ display: "flex", flexDirection: "row", gap: 3 }}>
          <Link href="/signup">
            <Text className="text-white ">Sign up</Text>
          </Link>
        </View>
      </View> */}

      <Text className="text-white mt-2 text-center text-sm px-4">
        By continuing, you agree to our Terms and Privacy Policy
      </Text>
    </View>
  );
}
