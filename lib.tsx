import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

// Largura da tela para cálculo dos cards
const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = SCREEN_WIDTH * 0.35; // Largura do poster

// Dados falsos para simular o conteúdo da imagem
const CATALOG_DATA = [
  {
    id: '1',
    title: 'Em alta',
    data: [
      { id: '1a', name: 'Filme A', img: 'https://placehold.co/300x450/222/FFF?text=Em+Alta+1' },
      { id: '1b', name: 'Filme B', img: 'https://placehold.co/300x450/333/FFF?text=Em+Alta+2' },
      { id: '1c', name: 'Filme C', img: 'https://placehold.co/300x450/444/FFF?text=Em+Alta+3' },
    ],
  },
  {
    id: '2',
    title: 'Longamontos', // Mantendo o nome da imagem (provavelmente Longas-metragens)
    data: [
      { id: '2a', name: 'Longa 1', img: 'https://placehold.co/300x450/006/FFF?text=Longa+1' },
      { id: '2b', name: 'Longa 2', img: 'https://placehold.co/300x450/007/FFF?text=Longa+2' },
    ],
  },
  {
    id: '3',
    title: 'Mais populares',
    data: [
      { id: '3a', name: 'Popular 1', img: 'https://placehold.co/300x450/800/FFF?text=Popular+1' },
      { id: '3b', name: 'Popular 2', img: 'https://placehold.co/300x450/801/FFF?text=Popular+2' },
      { id: '3c', name: 'Popular 3', img: 'https://placehold.co/300x450/802/FFF?text=Popular+3' },
    ],
  },
  {
    id: '4',
    title: 'Terror',
    data: [
      { id: '4a', name: 'Terror 1', img: 'https://placehold.co/300x450/000/FFF?text=Terror+1' },
      { id: '4b', name: 'Terror 2', img: 'https://placehold.co/300x450/111/FFF?text=Terror+2' },
    ],
  },
];

export default function ExplorarScreen() {
  
  // Renderiza cada seção vertical (Ex: "Em alta", "Terror")
  const renderSection = ({ item }: { item: typeof CATALOG_DATA[0] }) => (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{item.title}</Text>
        <TouchableOpacity>
          <Text style={styles.seeMoreText}>ver mais</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={item.data}
        keyExtractor={(subItem) => subItem.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item: movie }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: movie.img }} style={styles.posterImage} />
            <Text style={styles.movieName} numberOfLines={1}>{movie.name}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ width: 15 }} />}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <Ionicons name="chevron-back" size={26} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Catálogo</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="search-outline" size={26} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* --- Lista de Seções --- */}
      <FlatList
        data={CATALOG_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderSection}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerBtn: {
    padding: 5,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  // Section Styles
  sectionContainer: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  seeMoreText: {
    color: '#888',
    fontSize: 13,
  },
  // Card Styles
  card: {
    width: CARD_WIDTH,
  },
  posterImage: {
    width: '100%',
    height: CARD_WIDTH * 1.5, // Proporção 2:3 padrão de poster
    borderRadius: 10,
    backgroundColor: '#333',
  },
  movieName: {
    color: '#FFF',
    marginTop: 8,
    fontSize: 13,
    fontWeight: '500',
  },
});