// import { authStyles } from "@/styles/auth.styles";
import Post from "@/components/Post";
import Story from "@/components/Story";
import { styles } from "@/constants/create.styles";
import { STORIES } from "@/constants/mock_data";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { signOut } = useAuth();
  const posts = useQuery(api.posts.getPosts);
  return (
    <View className="h-screen bg-black">
      {/* header */}
      <View className="flex flex-row items-center justify-between">
        <Text className={`text-4xl text-green-500 font-serif`}>Rave</Text>
        <TouchableOpacity onPress={() => signOut()}>
          <Ionicons
            name="log-out-outline"
            size={28}
            className="text-green-500"
            color={COLORS.grey}
          />
        </TouchableOpacity>
      </View>

      {/* stories */}
      <ScrollView showsVerticalScrollIndicator={false} className="mt-10">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={true}
          style={styles.storiesContainer}
          contentContainerStyle={styles.storiesContentContainer}
        >
          {STORIES.map((story) => (
            <Story key={story.id} {...story} />
          ))}
        </ScrollView>
        {posts?.map((post) => (
          <Post key={post._id} post={post} />
        ))}
      </ScrollView>
    </View>
  );
}
