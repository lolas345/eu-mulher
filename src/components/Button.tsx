import { useResponsivo } from "../components/responsivo/PagResponsivo";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  textColor?: string;
}

export function Button({
  label,
  textColor = "#AA7103",
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      {...props}
      style={[styles.button, props.style]}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 55,
    backgroundColor: "#ffeeca",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#844d26",
    borderWidth: 1,
  },

  text: {
    fontSize: 15,
    fontWeight: "bold",
  },

});
