import { db } from '../database/database'; // Importa a conexão com o banco SQLite
import { createTables } from '../database/migrations'; // Importa a função que cria as tabelas

export function saveAlertHistory({ // Função para salvar um alerta no histórico
  contactName,
  contactPhone,
  latitude,
  longitude,
  status,
}) {
  createTables(); // Garante que a tabela exista antes de salvar

  const createdAt = new Date().toISOString(); // Gera data e hora atual

  db.runSync(
    `INSERT INTO alert_history 
    (contact_name, contact_phone, latitude, longitude, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?)`, // Comando SQL para inserir um novo registro
    [contactName, contactPhone, latitude, longitude, status, createdAt]
  );
}

export function getAlertHistory() { // Função para buscar o histórico de alertas
  createTables(); // Garante que a tabela exista antes da consulta

  return db.getAllSync(
    `SELECT * FROM alert_history ORDER BY id DESC` // Busca todos os alertas do mais recente para o mais antigo
  );
}