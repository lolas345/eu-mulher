import { useState, type ComponentProps } from "react";
import {
  TextInput,
  StyleSheet,
  View,
  Pressable,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

type IconName = ComponentProps<typeof Ionicons>["name"];

interface InputProps extends Omit<TextInputProps, "style" | "secureTextEntry"> {
  style?: StyleProp<ViewStyle>;
  secureTextEntry?: boolean;
}

export function Input({
  placeholder,
  secureTextEntry = false,
  style,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  let iconName: IconName = "create-outline";

  if (placeholder?.toLowerCase().includes("nome")) {
    iconName = "person-outline";
  } else if (placeholder?.toLowerCase().includes("e-mail")) {
    iconName = "mail-outline";
  } else if (placeholder?.toLowerCase().includes("senha")) {
    iconName = "lock-closed-outline";
  }

  return (
    <View style={[styles.container, style]}>
      <Ionicons
        name={iconName}
        size={21}
        color="#844d26"
        style={styles.leftIcon}
      />

      <TextInput
        {...props}
        placeholder={placeholder}
        placeholderTextColor="#844d26"
        secureTextEntry={secureTextEntry && !showPassword}
        style={styles.input}
      />

      {secureTextEntry && (
        <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={10}>
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={21}
            color="#844d26"
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 55,
    backgroundColor: "#ffeeca",
    borderWidth: 1,
    borderColor: "#e0a261",
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  leftIcon: {
    marginRight: 8,
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 13,
    color: "#844d26",
    paddingVertical: 0,
  },
});
