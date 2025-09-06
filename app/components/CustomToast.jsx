// toastConfig.js
import { BaseToast } from "react-native-toast-message";

export const toastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#92A3FD",
        borderLeftWidth: 5,
        backgroundColor: "#fff",
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
      }}
      text2Style={{
        fontSize: 14,
        color: "#555",
      }}
    />
  ),
  error: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#92A3FD", 
        borderLeftWidth: 5,
        backgroundColor: "#fff",
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "600",
        color: "#B00020",
      }}
      text2Style={{
        fontSize: 14,
        color: "#333",
      }}
    />
  ),
};
