import { AppColors } from "@/core/theme/appColors";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomePage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text>HomeScreen.</Text>
        {/* Filter */}
        {/* List */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.lighterGrey,
  },
});

export default HomePage;
