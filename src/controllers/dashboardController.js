const dashboardModel = require("../models/dashboardModel");

async function getDashboardData(req, res) {
  try {
    // Executa todas as consultas em paralelo para ser mais rápido
    const [resumo, lotacao, inadimplentes] = await Promise.all([
      dashboardModel.getResumoGeral(),
      dashboardModel.getLotacaoTurmas(),
      dashboardModel.getInadimplentes()
    ]);

    res.json({
      resumo,
      lotacao,
      inadimplentes
    });
  } catch (err) {
    console.error("Erro ao buscar dados do dashboard:", err);
    res.status(500).json({ error: "Erro interno ao gerar dashboard" });
  }
}

module.exports = { getDashboardData };