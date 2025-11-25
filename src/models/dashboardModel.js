const { sql, getPool } = require("../config/db");

// Busca dados gerais para os "Cards" do topo
async function getResumoGeral() {
  const pool = await getPool();
  
  // Query paralela para buscar contagens totais
  const result = await pool.request().query(`
    SELECT 
      (SELECT COUNT(*) FROM aluno WHERE status = 'ativo') as total_alunos,
      (SELECT COUNT(*) FROM curso) as total_cursos,
      (SELECT COUNT(*) FROM turma) as total_turmas,
      (SELECT ISNULL(SUM(valor), 0) FROM pagamento WHERE status = 'atrasado') as total_atrasado,
      (SELECT ISNULL(SUM(valor), 0) FROM pagamento WHERE status = 'pago') as total_recebido
  `);
  
  return result.recordset[0];
}

// Busca a lotação das turmas (Alunos Matriculados vs Limite)
async function getLotacaoTurmas() {
  const pool = await getPool();
  
  // Faz um LEFT JOIN para contar matrículas ativas por turma
  const result = await pool.request().query(`
    SELECT 
      t.id_turma,
      c.sigla + ' - ' + t.periodo as nome_turma,
      t.limite_alunos,
      COUNT(m.id_matricula) as alunos_matriculados,
      CAST((COUNT(m.id_matricula) * 100.0 / t.limite_alunos) AS DECIMAL(5,2)) as ocupacao_porcentagem
    FROM turma t
    INNER JOIN curso c ON t.id_curso = c.id_curso
    LEFT JOIN matricula m ON t.id_turma = m.id_turma AND m.status_matricula = 'ativa'
    GROUP BY t.id_turma, c.sigla, t.periodo, t.limite_alunos
    ORDER BY ocupacao_porcentagem DESC
  `);
  
  return result.recordset;
}

// Busca lista de inadimplentes (Alunos com pagamentos atrasados)
async function getInadimplentes() {
  const pool = await getPool();
  
  const result = await pool.request().query(`
    SELECT 
      a.nome as nome_aluno,
      c.descricao as curso,
      p.periodo_referencia,
      p.valor,
      p.data_pagamento,
      p.tipo_pagamento
    FROM pagamento p
    INNER JOIN matricula m ON p.id_matricula = m.id_matricula
    INNER JOIN aluno a ON m.id_aluno = a.id_aluno
    INNER JOIN turma t ON m.id_turma = t.id_turma
    INNER JOIN curso c ON t.id_curso = c.id_curso
    WHERE p.status = 'atrasado'
    ORDER BY a.nome
  `);
  
  return result.recordset;
}

module.exports = {
  getResumoGeral,
  getLotacaoTurmas,
  getInadimplentes
};