
import { generator } from "@/ai/generator";
import { styles } from "@/styles";
import React, { useState } from "react";
import { StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { MotiView } from "moti";

export default function Index() {
  const [excuse, setExcuse] = useState('')
  const [answer, setAnswer] = useState('')
  const [isLoading, setLoading] = useState(false)


  const handlePress = async () => {

    if (excuse.length < 5) {
      alert("Mensagem muito curta!")
      return;
    }

    setLoading(true)
    setAnswer('')
    const result = await generator(excuse);
    setAnswer(result || "...");
    setLoading(false);
  }

  return (
    <View
      
      style={styles.container}>
      <Text style={styles.title}>Readow</Text>
      <Text style={styles.subtitle}>Nós acharemos um livro interessante pra você!</Text>
      <TextInput
        value={excuse}
        onChangeText={setExcuse}
        style={styles.input}
        placeholder="Escreva os detalhes ..."
      />
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.button_text}>{isLoading ? "Carregando ..." : "Pesquisar"}</Text>
      </TouchableOpacity>

      {answer && <MotiView
        from={{ opacity: 0, translateY: 200 }}
        animate={{ opacity: 1, translateY: 0 }}
        style={styles.card}>
        <Text style={styles.card_title}>Sugestões de livros:</Text>
        <Text style={styles.card_text}>{answer}</Text>
      </MotiView>}
    </View>
  );
}