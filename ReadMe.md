# AdoptMe Backend

API para manejar Usuarios, Mascotas y Adopciones en AdoptMe.

Repositorio en GitHub: [https://github.com/LimaGianFranco/Backend3_LimaGianFranco]

Imagen Docker disponible en Docker Hub: [https://hub.docker.com/r/lima9710/ultimaversion]

---

## Tecnologías

- Node.js
- Express
- MongoDB
- Docker
- Swagger 

---

## Instalación local

1. Clonar el proyecto:
```bash

Clonar el proyecto

git clone https://github.com/LimaGianFranco/Backend3_LimaGianFranco.git
cd Backend3_LimaGianFranco


Instalar dependencias

npm install


Configurar variables de entorno
Crear un archivo .env en la raíz con:

PORT=8080
MONGO_URI=mongodb://host.docker.internal:27017/backend3


Ejecutar el servidor

npm start

 Swagger disponible en: http://localhost:8080/api-docs

 Docker
Construir la imagen
docker build -t lima9710/ultimaversion:latest

Ejecutar un contenedor
docker run -d -p 8080:8080 lima9710/limagianfranco

Rutas principales
Usuarios

GET /api/users → Obtener todos los usuarios

GET /api/users/:uid → Obtener un usuario por ID

POST /api/users → Crear un usuario

PUT /api/users/:uid → Actualizar un usuario

DELETE /api/users/:uid → Eliminar un usuario

Mascotas

GET /api/pets → Obtener todas las mascotas

POST /api/pets → Crear una mascota

PUT /api/pets/:pid → Actualizar una mascota

DELETE /api/pets/:pid → Eliminar una mascota

Adopciones

GET /api/adoptions → Obtener todas las adopciones

GET /api/adoptions/:aid → Obtener adopción por ID

POST /api/adoptions/:uid/:pid → Crear adopción

DELETE /api/adoptions/:aid → Eliminar adopción

Generar datos de prueba

GET /api/generateTestData → Genera usuarios, mascotas y adopciones de prueba

Documentación

Acceder a la documentación completa de la API con Swagger:
http://localhost:8080/api-docs