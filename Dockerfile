# --- Etapa 1: Compilação (Build) com Node 20 ---
FROM node:20-alpine AS build

WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

# Instala as dependências do projeto
RUN npm install

# Copia o restante dos arquivos do projeto
COPY . .

# Compila o projeto React/Vite (gera a pasta dist)
RUN npm run build

# --- Etapa 2: Servidor de Produção (Nginx) ---
FROM nginx:alpine

# Copia os arquivos compilados da etapa anterior para a pasta pública do Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expõe a porta padrão do Nginx
EXPOSE 80

# Inicializa o Nginx
CMD ["nginx", "-g", "daemon off;"]