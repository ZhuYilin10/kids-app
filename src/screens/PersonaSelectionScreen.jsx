import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import PersonaCard from '../components/PersonaCard';
import { PERSONAS } from '../constants/personas';
import { COLORS, FONTS, SPACING } from '../constants/theme';

export default function PersonaSelectionScreen({ navigation }) {
  const handlePersonaSelect = (persona) => {
    console.log('Selected:', persona.name);
  };

  const renderItem = ({ item }) => (
    <PersonaCard
      persona={item}
      onPress={() => handlePersonaSelect(item)}
      style={styles.cardContainer}
    />
  );

  const ListHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Who do you want to talk to?</Text>
      <Text style={styles.headerSubtitle}>Pick a friend!</Text>
    </View>
  );

  return (
    <ScreenWrapper>
      <FlatList
        data={PERSONAS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={ListHeader}
        showsVerticalScrollIndicator={false}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: SPACING.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  headerContainer: {
    marginVertical: SPACING.l,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes.title,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.subtitle,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.l,
  },
  cardContainer: {
    marginBottom: SPACING.m,
  },
});
