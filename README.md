# Alinha – Clínica de Quiropraxia

## Sobre o projeto

O **Alinha** é uma aplicação web desenvolvida para uma clínica de quiropraxia, com o objetivo de facilitar o agendamento e o gerenciamento de consultas.

O sistema permite que pacientes realizem agendamentos online e consultem suas consultas, enquanto administradores possuem acesso a uma área de gerenciamento.

## Objetivo

Desenvolver uma aplicação web que facilite a organização dos atendimentos de uma clínica, proporcionando praticidade aos pacientes e melhor controle administrativo.

## Tecnologias utilizadas

- React
- JavaScript (ES6+)
- Vite
- React Router
- CSS
- Git e GitHub

## Funcionalidades

- Página inicial da clínica.
- Login de pacientes e administradores.
- Agendamento de consultas.
- Visualização de consultas agendadas.
- Painel administrativo.
- Listagem e gerenciamento de consultas.
- Navegação entre páginas utilizando React Router.

## Como executar o projeto

### Pré-requisitos

- Node.js versão 18 ou superior.
- Git instalado.
- Visual Studio Code.

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/igorbergas/Alinha.git
```

2. Entre na pasta do projeto:

```bash
cd Alinha
```

3. Instale as dependências:

```bash
npm install
```

4. Execute a aplicação:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal, normalmente:

```text
http://localhost:5173
```

## Contas de teste

| Tipo de usuário | E-mail | Senha |
|---|---|---|
| Paciente | ana@email.com | 123 |
| Administrador | admin@alinha.com | admin123 |

*As contas acima são destinadas exclusivamente a testes e demonstrações.*

## Estrutura do projeto

```text
alinha/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Logo.jsx
│   │   ├── Icons.jsx
│   │   └── ListaConsultas.jsx
│   ├── data/
│   │   ├── pacientes.js
│   │   └── consultas.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Agendar.jsx
│   │   ├── Minhas.jsx
│   │   └── Admin.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Conceitos de programação aplicados

- Componentização com React.
- Estados com useState.
- Efeitos com useEffect.
- Passagem de propriedades (props).
- Navegação com React Router.
- Manipulação de arrays com map(), filter() e find().
- Eventos e renderização condicional.
- JavaScript moderno (ES6+).

## Versionamento com Git e GitHub

O projeto utiliza Git e GitHub para controle de versão e organização do desenvolvimento.

Foram utilizados:

- Commits para registrar alterações.
- Branches para separar etapas de desenvolvimento.
- Pull Requests para propor alterações na branch principal.

Repositório: https://github.com/igorbergas/Alinha

## Publicação

Link da aplicação: **Aguardando publicação.**

## Projeto acadêmico

Projeto desenvolvido como atividade final do curso de Desenvolvimento de Sistemas do SENAI.