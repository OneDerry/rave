import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
type story = {
  id: string;
  username: string;
  avatar: string;
  hasStory: boolean;
};

export default function Story({ avatar, username, hasStory }: story) {
  if (hasStory) {
    return (
      <TouchableOpacity activeOpacity={0.8} className="mr-5">
        <View className="items-center">
          <View className="p-0.5 rounded-full border-2 border-green-500">
            <Image
              source={{ uri: avatar }}
              className="w-16 h-16 rounded-full"
            />
          </View>
          <Text
            className="text-white text-xs mt-1 text-center max-w-16"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {username}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity activeOpacity={0.8} className="mr-5">
      <View className="items-center">
        <View className="p-0.5 rounded-full border-2 border-zinc-500">
          <Image source={{ uri: avatar }} className="w-16 h-16 rounded-full" />
        </View>
        <Text
          className="text-white text-xs mt-1 text-center max-w-16"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          You
        </Text>
      </View>
    </TouchableOpacity>
  );
}
