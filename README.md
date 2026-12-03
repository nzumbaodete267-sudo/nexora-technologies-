# Nexora Technologies

Website institucional e plataforma administrativa da Nexora Technologies, empresa fictícia criada para demonstração e portefólio.

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Supabase (Auth e Database)

## Executar localmente
1. Instale Node.js (LTS).
2. Execute `npm install`.
3. Copie `.env.example` para `.env` e preencha URL e chave anon/public do Supabase.
4. Execute `npm run dev`.

## Supabase
Execute o ficheiro `supabase/schema.sql` no SQL Editor do Supabase. Crie os utilizadores administrativos no Supabase Auth. O frontend nunca deve receber a chave `service_role`.

## Funcionalidades
- Páginas públicas: Início, Sobre, Serviços, Portefólio, Equipa e Contactos.
- Formulário de contacto ligado à tabela `contact_requests`.
- Login administrativo e dashboard com consulta de pedidos.
- Modo sem configuração: o website público continua navegável; submissões e autenticação informam que precisam de configuração.

## Dados demonstrativos
Nexora Soluções Tecnológicas, Lda. — Maianga, Luanda, Angola. Telefone +244 925 805 065 e email contacto@nexora-tech.example são dados fictícios para demonstração.
