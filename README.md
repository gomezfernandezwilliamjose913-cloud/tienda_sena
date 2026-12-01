# Tienda SENA

Proyecto formativo de la guía **Desarrollo Frontend con Django** del programa
Tecnólogo en Análisis y Desarrollo de Software (ADSO).

## Requisitos
- Python 3.10 o superior
- Visual Studio Code
- Conexión a internet para cargar Bootstrap desde CDN

## Abrir en Visual Studio Code
1. Descomprime la carpeta `tienda_sena`.
2. En VS Code selecciona **Archivo > Abrir carpeta** y elige `tienda_sena`.
3. Abre la terminal integrada.

## Crear y activar el entorno virtual (Windows PowerShell)
```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Si PowerShell bloquea la activación, puedes usar la terminal CMD:
```cmd
.venv\Scripts\activate.bat
```

## Instalar y ejecutar
```powershell
python -m pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Abre http://127.0.0.1:8000/ para ver la tienda y
http://127.0.0.1:8000/admin/ para administrar productos.

## Funcionalidades
- Inicio con catálogo, tarjetas responsivas y paginación.
- Búsqueda de productos en vivo mediante JavaScript y endpoint JSON.
- Detalle de producto.
- Registro de productos con validación del precio y protección CSRF.
- Página Acerca de.
- Panel de administración de Django.
- Herencia de plantillas y plantilla parcial reutilizable.

## Nota
La base de datos SQLite (`db.sqlite3`) se crea al ejecutar `python manage.py migrate`.
La carpeta `catalogo/static/catalogo/img/` está lista para que agregues tu logo.
