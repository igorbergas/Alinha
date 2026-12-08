# Alinha – Clínica de Quiropraxia

Aplicação web de agendamento feita com React + Vite + React Router.

## Como rodar no VS Code
1. Instale o Node.js (versão 18 ou superior): https://nodejs.org
2. Abra a pasta `alinha` no VS Code (Arquivo > Abrir Pasta).
3. Abra o terminal (Ctrl + ') e rode:
```
npm install
npm run dev
```
4. Acesse o endereço mostrado (normalmente http://localhost:5173).

## Contas de teste
- Paciente: ana@email.com / 123
- Administrador: admin@alinha.com / admin123

## Estrutura
```
src/
  components/  Header, Logo, ListaConsultas
  pages/       Home, Login, Agendar, Minhas, Admin
  data/        pacientes.js, consultas.js
  App.jsx      estado global e rotas
```

## Subir no GitHub
```
git init
git add .
git commit -m "feat: projeto inicial Alinha"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/alinha.git
git push -u origin main
```
Cada integrante deve clonar o repositório e fazer seus próprios commits (use branches: `git checkout -b feature/nome`).

## Conceitos aplicados
useState, useEffect, componentes, props, React Router, map(), filter(), find(), eventos, condicionais, ES6+.
