import { db } from './database'; // Importa a conexão com o banco SQLite

export function createTables() { // Função responsável por criar as tabelas do banco

  db.execSync(`
    CREATE TABLE IF NOT EXISTS contacts ( -- Cria a tabela de contatos caso ela não exista
      id INTEGER PRIMARY KEY AUTOINCREMENT, -- ID único gerado automaticamente
      name TEXT NOT NULL, -- Nome do contato
      phone TEXT NOT NULL -- Telefone do contato
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS alert_history ( -- Cria a tabela de histórico de alertas
      id INTEGER PRIMARY KEY AUTOINCREMENT, -- ID único gerado automaticamente
      contact_name TEXT, -- Nome do contato que recebeu o SOS
      contact_phone TEXT, -- Telefone do contato
      latitude REAL, -- Latitude da localização
      longitude REAL, -- Longitude da localização
      status TEXT, -- Status do alerta
      created_at TEXT -- Data e hora do alerta
    );
  `);
}