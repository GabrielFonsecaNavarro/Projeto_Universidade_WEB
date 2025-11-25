// public/js/dashboard.js

async function loadDashboard() {
    console.log("Carregando Dashboard...");
    const container = document.getElementById('dashboard-content-area');
    
    // Mostra loading local se necessário, ou usa o global
    container.innerHTML = '<div style="text-align:center; padding: 20px;">Carregando dados...</div>';

    try {
        const response = await fetch(`${API_BASE_URL}/dashboard`);
        if (!response.ok) throw new Error("Falha ao buscar dados do dashboard");
        
        const data = await response.json();
        renderDashboard(data, container);
        
    } catch (error) {
        console.error(error);
        container.innerHTML = `<div style="color:red; text-align:center;">Erro ao carregar dashboard: ${error.message}</div>`;
    }
}

function renderDashboard(data, container) {
    const { resumo, lotacao, inadimplentes } = data;

    // Formata moeda
    const formatBRL = (val) => parseFloat(val).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    container.innerHTML = `
        <div class="dashboard-container">
            <!-- 1. Cards de KPI -->
            <div class="kpi-grid">
                <div class="kpi-card">
                    <h3>Alunos Ativos</h3>
                    <div class="value">${resumo.total_alunos}</div>
                </div>
                <div class="kpi-card">
                    <h3>Turmas Abertas</h3>
                    <div class="value">${resumo.total_turmas}</div>
                </div>
                <div class="kpi-card success">
                    <h3>Receita Recebida</h3>
                    <div class="value">${formatBRL(resumo.total_recebido)}</div>
                </div>
                <div class="kpi-card danger">
                    <h3>Valor em Atraso</h3>
                    <div class="value">${formatBRL(resumo.total_atrasado)}</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                
                <!-- 2. Lotação das Turmas -->
                <div class="dashboard-section">
                    <h3>📊 Ocupação das Salas</h3>
                    <div id="lotacao-list">
                        ${lotacao.map(turma => {
                            let colorClass = 'progress-low';
                            if(turma.ocupacao_porcentagem > 50) colorClass = 'progress-medium';
                            if(turma.ocupacao_porcentagem > 90) colorClass = 'progress-high';

                            return `
                                <div class="turma-lotacao-item">
                                    <div class="turma-info">
                                        <span>${turma.nome_turma}</span>
                                        <span>${turma.alunos_matriculados}/${turma.limite_alunos} (${turma.ocupacao_porcentagem}%)</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill ${colorClass}" style="width: ${turma.ocupacao_porcentagem}%"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                        ${lotacao.length === 0 ? '<p>Nenhuma turma encontrada.</p>' : ''}
                    </div>
                </div>

                <!-- 3. Inadimplência -->
                <div class="dashboard-section">
                    <h3>⚠️ Pagamentos em Atraso</h3>
                    <div style="max-height: 300px; overflow-y: auto;">
                        <table class="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Aluno</th>
                                    <th>Ref.</th>
                                    <th>Valor</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${inadimplentes.map(pg => `
                                    <tr>
                                        <td>
                                            <strong>${pg.nome_aluno}</strong><br>
                                            <small style="color:#666">${pg.curso}</small>
                                        </td>
                                        <td>${pg.periodo_referencia}</td>
                                        <td class="text-danger">${formatBRL(pg.valor)}</td>
                                    </tr>
                                `).join('')}
                                ${inadimplentes.length === 0 ? '<tr><td colspan="3">Nenhum pagamento atrasado! 🎉</td></tr>' : ''}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Expõe a função para ser chamada pelo script.js principal se necessário
window.loadDashboard = loadDashboard;