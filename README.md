# 🏫 **Sistema de Gestão Acadêmica - Universidade WEB**
Bem-vindo ao repositório do **Sistema de Gestão Acadêmica**. Este projeto consiste em uma aplicação web Full Stack desenvolvida para o gerenciamento de instituições de ensino, permitindo o controle de departamentos, cursos, turmas, alunos, matrículas e fluxo financeiro.

O sistema opera com uma arquitetura MVC, utilizando **Node.js** no backend e **SQL Server** como banco de dados relacional.
## **📋 Pré-requisitos de Ambiente**
Para executar este projeto localmente, certifique-se de que sua máquina atenda aos seguintes requisitos de software:
### **1. Node.js (Runtime)**
O ambiente de execução JavaScript.
* **Versão Recomendada: v20.19.4 (LTS)** ou anterior.⚠️ **Atenção:** Versões muito recentes do Node.js (v21+) podem apresentar incompatibilidade com o driver atual do SQL Server (mssql). Recomenda-se estritamente o uso da versão LTS v20.
* **Download:** [Node.js Previous Releases](https://nodejs.org/en/about/previous-releases)
### **2. Microsoft SQL Server 2022 Developer**
O motor de banco de dados utilizado. A edição Developer é gratuita para uso em desenvolvimento.
* **Edição:** SQL Server 2022 Developer.
* **Download:** [SQL Server Downloads](https://www.microsoft.com/pt-br/sql-server/sql-server-downloads)
* **Instalação:** Selecione a instalação "Básica". Durante o processo, defina e anote a senha do administrador (sa). A aplicação está configurada para usar a senha padrão 123456.
### **3. SQL Server Management Studio (SSMS)**
Ferramenta para gerenciamento e execução de scripts SQL.
* **Download:** [Baixar SSMS](https://learn.microsoft.com/pt-br/ssms/install/install)
## **⚙️ Configuração e Instalação**
Siga este guia passo-a-passo para configurar o ambiente de desenvolvimento.
### **Passo 1: Preparar o Banco de Dados**
Antes de rodar a aplicação, é necessário criar a estrutura do banco.
1. Abra o **SQL Server Management Studio (SSMS)**.
2. Conecte-se ao seu servidor local (ex: localhost ou .\SQLEXPRESS).
3. Vá em File > Open > File e abra o arquivo: src/database/projeto_universidade_web.sql
4. Execute o script (Pressione **F5** ou clique em **Execute**).
    * *O banco de dados ProjetoUniversidadeWeb e suas tabelas serão criados.*
### **Passo 2: Instalação das Dependências**
1. Clone este repositório ou extraia os arquivos em uma pasta de sua preferência.
2. Abra a pasta do projeto no **Visual Studio Code**.
3. Abra o terminal integrado (Ctrl + ') e execute o comando abaixo para instalar todas as bibliotecas necessárias (Express, MSSQL, Faker, Nodemon, etc):

`npm install`
### **Passo 3: Popular o Banco de Dados (Seed)**
Como o banco de dados é criado vazio, utilize os scripts de "seed" configurados no projeto para gerar dados fictícios e testar as funcionalidades.

No terminal, execute os comandos na seguinte ordem:
1. **Gerar Alunos e Matrículas:** `npm run seed:alunos`
2. **Gerar Pagamentos:** `npm run seed:pagamentos`
### **Passo 4: Executar a Aplicação**
Para iniciar o servidor em modo de desenvolvimento (com hot-reload via nodemon), utilize o comando: `npm run dev`

Se a configuração estiver correta, o terminal exibirá:

        🚀 Servidor rodando na porta 3000
        🔗 API disponível em: http://localhost:3000
## **✨ Funcionalidades do Projeto**
### **Gestão Acadêmica (CRUD)**
O sistema permite a criação, leitura, atualização e remoção de registros para:
* Departamentos e Cursos;
* Turmas e Salas;
* Alunos e Matrículas;
* Pagamentos e Mensalidades.
### **📊 Dashboard de Gestão (Nova Feature)**
Uma funcionalidade analítica foi implementada para auxiliar na tomada de decisão:
* **KPIs em Tempo Real:** Visualização rápida do total de alunos ativos, turmas abertas e balanço financeiro.
* **Monitor de Ocupação:** Acompanhamento visual da lotação das salas de aula.
* **Controle de Inadimplência:** Relatório detalhado de alunos com mensalidades em atraso.
## **🛠️ Stack Tecnológica**
| **Camada**       | **Tecnologia**                         |
| ---------------- | -------------------------------------- |
| **Frontend**     | HTML5, CSS3, JavaScript (Vanilla ES6+) |
| **Backend**      | Node.js, Express.js                    |
| **Database**     | SQL Server 2022, T-SQL                 |
| **Drivers/Libs** | mssql, faker.js, nodemon               |
## **🐛 Solução de Problemas Comuns**
* **Erro de Conexão (Login Failed):** Verifique se o seu SQL Server está rodando e se a senha do usuário sa é 123456. Caso seja diferente, ajuste o arquivo src/config/db.js.
* **Erro "Protocolo TCP/IP":** Abra o "SQL Server Configuration Manager", vá em "Network Configuration" e habilite o protocolo TCP/IP.
