import * as SQLite from 'expo-sqlite'; // Biblioteca que permite utilizar banco de dados SQLite no celular

export const db = SQLite.openDatabaseSync('helpnow.db'); // Abre ou cria o banco de dados chamado helpnow.db