import React, { useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View} from 'react-native';
import { styles } from "./styles";
import { Tarefa } from "../components/tarefa";


export function Home(){

    const [tarefa,setTarefa]= useState<string[]>([]);
    const [tarefaName,setTarefaName]= useState("");

    function handleAddTarefa() {
        if(tarefa.includes(tarefaName)){
            return Alert.alert("tarefa ja cadatrado", "Já existe uma tarefa na lista com esse nome.");   
        }
        console.log(tarefaName)
        setTarefa([... tarefa, tarefaName]);
    }

    function handleTarefaRemove(name: string) {
            
        Alert.alert("Remover", `Deseja remover a tarefa Limpar a Casa?`,[
            {
                text: 'Sim',
                onPress:()=> setTarefaName(tarefa.filter(tarefa => tarefa !== name))
            },
            {
                text: 'Não',
                style:"destructive"
            }
        ]);   

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Lista de Tarefas</Text>
            <Text style={styles.subTitle}>Adicione suas atividades a lista de tarefas</Text>
            
            <View style={styles.form}>
                <TextInput
                    style={styles.input}
                    placeholder="Descrição da tarefa"
                    placeholderTextColor="#BDBABA"
                    keyboardType="default"
                    onChangeText={setTarefaName}
                    
                />

                <TouchableOpacity style={styles.button} onPress={handleAddTarefa}>
                    <Text style={styles.textButton}> + </Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.listTitle}>Tarefas Pendentes</Text>
                <FlatList
                    data={tarefa}
                    keyExtractor={item => item}
                    contentContainerStyle={styles.list}
                    renderItem={({ item }) => <Tarefa name={item} onRemove={() => handleAddTarefa(item)} />}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <Text style={styles.listEmptyText}>
                        </Text>
                    )}
                />
            
        
        </View>
    
    
);

}
}
