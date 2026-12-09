# Nexora Technologies

Website institucional e painel administrativo da Nexora Technologies (empresa fictícia para demonstração e portefólio).

## Tecnologias
- React, TypeScript e Vite
- React Router e Lucide
- Supabase Auth e PostgreSQL com Row Level Security (RLS)

## Executar localmente
1. Instale Node.js LTS.
2. Execute `npm install`.
3. Copie `.env.example` para `.env`.
4. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os dados do seu projecto Supabase.
5. Execute `npm run dev`; para validar a compilação, execute `npm run build`.

## Configurar Supabase
1. Crie um projecto em https://supabase.com/dashboard.
2. No painel do projecto, copie a Project URL e a chave publishable/anon (nunca a chave `service_role`).
3. No SQL Editor, execute todo o conteúdo de `supabase/schema.sql`. O script cria tabelas, políticas RLS e conteúdo inicial para serviços e portefólio.
4. Em Authentication > Users, crie o utilizador que será administrador.
5. Copie o UUID desse utilizador e execute no SQL Editor:
   ```sql
   insert into public.admin_users (user_id) values ('UUID-DO-UTILIZADOR');
   ```
6. Configure as variáveis de ambiente no ambiente onde o site será publicado:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Reinicie/republique a aplicação depois de definir as variáveis.

## Funcionalidades
- Páginas públicas: Início, Sobre, Serviços, Portefólio, Equipa e Contactos.
- Formulário público que grava pedidos na tabela `contact_requests`.
- Login Supabase e autorização por lista de administradores (`admin_users`).
- Dashboard com resumo e gestão dos pedidos (alterar estado e eliminar).
- CRUD de serviços e projectos: criar, editar, publicar/ocultar e eliminar.
- Páginas públicas de Serviços e Portefólio carregam os registos activos do Supabase; os conteúdos estáticos são fallback se a base de dados ainda não estiver ligada.
- As políticas RLS limitam a leitura e gestão de dados administrativos a utilizadores autorizados.

## Segurança
- Nunca adicionar a chave `service_role` ao frontend, ao GitHub ou a variáveis `VITE_*`.
- A chave publishable/anon pode estar no frontend porque o acesso é limitado pelas políticas RLS.
- Não activar registo público de utilizadores administrativos. Crie os utilizadores manualmente no Supabase Auth e adicione os UUIDs à tabela `admin_users`.
- Os contactos e endereço apresentados são fictícios para demonstração.


## PRD coverage
- Nine public service areas and six portfolio concepts clearly marked as demonstrative.
- Team directory with fictional demonstration profiles.
- Quote requests saved to `quote_requests` and managed from the admin dashboard.
- Supporting database tables: `team_members`, `contact_messages`, `site_settings` and `activity_logs`.
- Supabase project connection uses the publishable browser key; row-level security remains enabled.
