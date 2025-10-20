FROM nginx:alpine

# Copia os arquivos do sistema para o diretório padrão do Nginx
COPY . /usr/share/nginx/html

# Expõe a porta padrão do Nginx
EXPOSE 80
