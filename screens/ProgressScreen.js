import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from './Custombottom';

export default function ProgressScreen({ goBack, theme }) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, theme.text]}>Progresso de João Pedro</Text>

      <View style={styles.section}>
        <Text style={[styles.label, theme.text]}>📘 Aulas Concluídas:</Text>
        <Text style={[styles.content, theme.text]}>12 de 20</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, theme.text]}>🤖 Projetos Entregues:</Text>
        <Text style={[styles.content, theme.text]}>3 Robôs (Sensor de Luz, Line Follower, Robô de Combate)</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, theme.text]}>🗣️ Feedback do Instrutor:</Text>
        <Text style={[styles.content, theme.text]}>
          João tem se mostrado muito criativo e participativo nas aulas. Precisa focar mais em testes práticos.
        </Text>
      </View>

      <CustomButton title="Voltar" onPress={goBack} theme={theme} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  content: {
    fontSize: 15,
  },
});
