# Frontend - Desafío Técnico eDarkstore

Aplicación web  desarrollada en **ReactJS** (usando Vite) para la visualización de indicadores económicos. 

## Funcionalidades
* **Consumo de API REST:** Integración con endpoints locales mediante `Axios`.
* **Visualización de Datos:** Tabla dinámica que renderiza el historial de indicadores almacenados en DynamoDB.
* **Acceso a Documentos:** Enlace directo para visualización/descarga de archivos PDF desde el bucket S3 simulado.
* **Diseño UI/UX:** Interfaz limpia, centrada y minimalista utilizando **Bootstrap 5** y estilos personalizados.

## Instalación y Ejecución

Para que la aplicación funcione correctamente, el **Backend Serverless** debe estar ejecutándose en el puerto `3000` y sirviendo archivos estáticos (S3) en el puerto `4569`.

### 1. Clonar el repositorio
```bash
git clone <https://github.com/AnibalGonzalezV/frontend-edarkstore.git>
cd frontend-edarkstore
```
### 2. Instalar Dependencias
```
npm install
```

### 3. Ejecución en Desarrollo
```
npm run dev
```

## Configuración
El proyecto esta pre-configurado para conectarse al entrono local
* Endpoint de Datos: http://localhost:3000/dev/obtener-datos
* Bucket S3 Local: http://localhost:4569/edarkstore-bucket/

## Evidencia de Funcionamiento
Visualizador de Indicadores

![Visualizador](./evidencia/evidencia.png)
