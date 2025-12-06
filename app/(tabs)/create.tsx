import { styles } from "@/constants/create.styles";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import * as FileSystem from "expo-file-system/legacy";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Create() {
  const router = useRouter();
  const user = useUser();
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const generateUpload = useMutation(api.posts.generateUploadUrl);
  const createPost = useMutation(api.posts.createPost);

  const handleShare = async () => {
    if (!selectedImage) return;
    try {
      setIsSharing(true);
      const uploadUrl = await generateUpload();

      const uploadResult = await FileSystem.uploadAsync(
        uploadUrl,
        selectedImage,
        {
          httpMethod: "POST",
          uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
          mimeType: "image/jpeg",
        }
      );

      if (uploadResult.status !== 200) {
        throw new Error("Upload Failed");
      }
      const { storageId } = JSON.parse(uploadResult.body);

      await createPost({ storageId, caption });

      router.push("/(tabs)");
    } catch (error) {
      console.log(error);
    } finally {
      setIsSharing(false);
      setSelectedImage("");
      setCaption("");
    }
  };

  if (!selectedImage) {
    return (
      <View className="bg-black h-screen">
        {/* header */}
        <View className="flex flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => {
              router.back();
            }}
          >
            <Ionicons
              name="arrow-back"
              size={28}
              className="text-green-500"
              color={COLORS.primary}
            />
          </TouchableOpacity>
          <Text className="text-white text-2xl">New Post</Text>
          <View className="w-8" />
        </View>

        {/* image */}
        <View className="flex-1 items-center justify-center">
          <TouchableOpacity className="flex items-center" onPress={pickImage}>
            <Ionicons name="image-outline" size={88} color={COLORS.grey} />
            <Text className="text-white">Tap to select an image</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 70 : 0}
      className="bg-black h-screen"
    >
      {/* Header */}
      <View className="flex-row items-center justify-between p-1 mb-5">
        <TouchableOpacity
          onPress={() => {
            setSelectedImage(null);
            setCaption("");
          }}
        >
          <Ionicons name="close-outline" size={28} color={COLORS.grey} />
        </TouchableOpacity>
        <Text className="text-white text-xl">New Post</Text>

        <TouchableOpacity
          onPress={handleShare}
          className={`${isSharing ? COLORS.grey : COLORS.primary}`}
          disabled={isSharing || !selectedImage}
        >
          {isSharing ? (
            <ActivityIndicator color={COLORS.primary} size="small" />
          ) : (
            <Text className="text-green-500 text-xl">Share</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* ScrollView */}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        bounces={false}
        style={styles.scrollContent}
        contentContainerStyle={styles.scrollContentContainer}
        contentOffset={{ x: 0, y: 100 }}
      >
        <View style={[styles.content, isSharing && styles.contentDisabled]}>
          {/* Image Section */}
          <View style={styles.imageSection}>
            <Image
              source={selectedImage}
              contentFit="cover"
              transition={200}
              style={styles.previewImage}
            />
            <TouchableOpacity
              onPress={pickImage}
              disabled={isSharing}
              style={styles.changeImageButton}
            >
              <Ionicons name="image-outline" color={COLORS.white} size={20} />
              <Text className="text-white">Change</Text>
            </TouchableOpacity>
          </View>
          {/* Input section */}
          <View style={styles.inputSection}>
            <View style={styles.captionContainer}>
              <Image
                source={user?.user?.imageUrl}
                style={styles.userAvatar}
                contentFit="cover"
                transition={200}
              />
              <TextInput
                style={styles.captionInput}
                value={caption}
                multiline
                placeholder="Write a caption"
                placeholderTextColor={COLORS.white}
                editable={!isSharing}
                onChangeText={setCaption}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
