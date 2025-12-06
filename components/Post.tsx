import { styles } from "@/constants/create.styles";
import { COLORS } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type Post = {
  _id: string;
  author: {
    username: string;
    image: string;
  };
  avatar: string;
  hasStory: boolean;
};

export default function Post({ post }: { post: Post }) {
  return (
    <View className="mt-5">
      <View>
        <Link href="/(tabs)/notifications">
          <TouchableOpacity>
            <Image
              source={post.author.image}
              style={styles.userAvatar}
              contentFit="cover"
              transition={200}
              cachePolicy="memory-disk"
            />
          </TouchableOpacity>
        </Link>
        <Text className="text-white">{post.author.username}</Text>

        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="trash-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
