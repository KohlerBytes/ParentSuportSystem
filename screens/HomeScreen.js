import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import CustomButton from './Custombottom';

const alunoImg = require('../assets/Aluno.png');
const { width, height } = Dimensions.get('window');

export default function HomeScreen({ goToProgress, theme }) {
  return (
    <View style={styles.container}>

      {/* 🟣 Linhas decorativas no fundo */}
      <View style={styles.backgroundLines}>
        <View style={styles.lineDiagonal} />
        <View style={styles.lineVertical} />
        <View style={styles.circle} />
      </View>

      {/* Conteúdo principal */}
      <Image source={alunoImg} style={[styles.avatar, { borderColor: '#6A1B9A' }]} />

      <Text style={[styles.title, { color: '#6A1B9A' }]}>Olá, Responsável!</Text>
      <Text style={[styles.subtitle, theme.text]}>Acompanhe o progresso do seu filho:</Text>
      <Text style={[styles.studentName, { color: '#6A1B9A' }]}>Aluno: João Pedro</Text>

      <CustomButton title="Ver Evolução" onPress={goToProgress} theme={theme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff8826ff', // laranja
  },

  // 🔲 Linhas e formas roxas no fundo
  backgroundLines: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },

  lineDiagonal: {
    position: 'absolute',
    width: 2,
    height: height,
    backgroundColor: '#6A1B9A',
    transform: [{ rotate: '45deg' }],
    opacity: 0.1,
    left: width * 0.2,
  },

  lineVertical: {
    position: 'absolute',
    width: 2,
    height: height,
    backgroundColor: '#6A1B9A',
    left: width * 0.75,
    opacity: 0.1,
  },

  circle: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6A1B9A',
    bottom: 40,
    right: 30,
    opacity: 0.07,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 10,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
});
