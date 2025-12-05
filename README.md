# 🐳 Servidor Web Estático con Nginx y Docker Compose

## 📝 Descripción
Este repositorio contiene un proyecto web estático (HTML, CSS, JS) que se sirve mediante un contenedor **Nginx**, orquestado con **Docker Compose**.

## 🛠️ Requisitos
Necesitas tener instalado y en ejecución **Docker Desktop**.

## 📂 Estructura del Proyecto
* **`Dockerfile`**: Receta para construir la imagen de Nginx y copiar el contenido web.
* **`docker-compose.yml`**: Configuración para levantar el servicio `webserver` en el puerto `8080`.
* **`html/`**: Contiene todo el código de la página web (index.html, CSS, JS).

## 🚀 Cómo Iniciar
1.  Navega a la carpeta raíz del proyecto en tu terminal:
    ```bash
    cd mi-servidor-docker
    ```
2.  Ejecuta el comando para construir la imagen y levantar el contenedor:
    ```bash
    docker-compose up -d --build
    ```

3.  **Acceso Web:**
    Tu proyecto estará disponible en el navegador en la siguiente dirección:
    * 🌐 **URL:** `http://localhost:8080`

## 🛑 Detener el Servidor
Para detener el contenedor que se ejecuta en segundo plano:
```bash
docker-compose down