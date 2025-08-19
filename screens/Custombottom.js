export default function CustomButton({ title, onPress, theme }) {
  return (
    <TouchableOpacity style={[styles.button, theme.button]} onPress={onPress}>
      <Text style={[styles.text, { color: '#fff' }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#6A1B9A',
  },
  text: {
    fontSize: 16,
  },
});
