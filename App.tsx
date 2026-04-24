import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, TextInput, Text, View,Button,Alert, Image } from 'react-native';

export default function App() {
  const [tempo, setTempo] = useState(''); 
  const [banhos, setBanhos] = useState (''); 
  const [resultado, setResultado] = useState('')

  const calcular = () => {
    const minTempo = parseFloat(tempo);
    const numBanhos = parseFloat(banhos); 
  
    if(isNaN(minTempo) || isNaN(numBanhos)){
      setResultado ("Por favor, preencha os campos corretamente")
      return;
    }
  
   const consumoMensal = ((5.5*minTempo/60)*numBanhos*30);
   const emissao = consumoMensal * 0.1;
   const valor = consumoMensal * 0.7; 

   let mensagem = `Consumo: ${consumoMensal.toFixed(2)} Litros/mês\n`;
   mensagem += `Emissão: ${emissao.toFixed(2)} kg de Co2/mês\n`;
   mensagem += `Custo estimado: R$ ${valor.toFixed(2)}/mês\n\n`;


   if (emissao > 5){
    mensagem += "Pegada alta! Tente reduzir o tempo ou frequência";
   } else {
    mensagem += "Pegada sustentável! Você está dentro da meta consciente"; 
   }

  setResultado(mensagem);

  };

  return (
    <View style={styles.container}>
      <Image source={require('./assets/logo.png')} style={styles.logo} resizeMode = "contain"/>

      <TextInput 
        style = {styles.input}
        placeholder = "Tempo de banho"
        keyboardType = "numeric"
        onChangeText = {setTempo} />

      <TextInput 
        style = {styles.input}
        placeholder = "Quantidade de banhos por dia"
        keyboardType = "numeric"
        onChangeText = {setBanhos}/>
      
      <View style={styles.button}>
        <Button title='Calcular' onPress = {calcular} />
      </View>

      {resultado !== ' ' &&(<Text style = {styles.resultado} > {resultado} </Text>)}
  
    <Text style={styles.footer}>Prova de Jéssica Martins e Sophia Vasconelos</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7af',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '100%', 
    borderWidth: 1,
    borderColor: '#2fabaf',
    padding: 10, 
    borderRadius: 8, 
    marginBottom: 15,
  },
  logo:{
    width: 150, 
    height: 150, 
    marginBottom: 20, 
    alignItems: 'center',
  }, 
  button:{
    width: '100%', 
    marginBottom: 20,
  },
  resultado: {
    fontSize: 20, 
    fontWeight: 'bold', 
    textAlign: 'center',
  },
  footer: {
    fontStyle: 'italic', 
    fontSize: 12, 
    textAlign: 'center',
  },
});
