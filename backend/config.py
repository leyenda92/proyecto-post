import os
from dotenv import load_dotenv
import socket
import logging

# Cargamos las variables del archivo .env si existe
load_dotenv()

# Extraemos la configuración de acceso del .env
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASSWORD = os.getenv("DB_PASSWORD", "postgres")
DB_NAME = os.getenv("DB_NAME", "posts_db")

# Extraemos los puertos del .env (y ponemos respaldos por seguridad si no existen)
PUERTO_LOCAL = int(os.getenv("DB_PUERTO_LOCAL", 5432))
PUERTO_DOCKER = int(os.getenv("DB_PUERTO_DOCKER", 5433))

# Estructura de logs para información y alertas
logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

def verificar_puerto_local(puerto=5432):
    """
    Intenta abrir un socket en el puerto indicado.
    Devuelve True si el puerto esta activo y respondiendo.
    """
    try:
        # Timeout de 0.5 segundos para que la app no se quede congelada al arrancar
        socket.create_connection(("localhost", puerto), timeout=0.5)
        return True
    except OSError:
        return False

def seleccionar_base_de_datos():
    """
    Retorna la dirección de conexión correspondiente segun la disponibilidad de los puertos.
    """
    # Base de la URL para evitar repetir el texto de credenciales
    base_url = f"postgresql://{DB_USER}:{DB_PASSWORD}@localhost"

    # 1. Si el puerto 5432 (Local) esta abierto, se conecta a la BD nativa de postgres
    if verificar_puerto_local(5432):
        logging.info(
            f"[DB CONFIG] PostgreSQL Local {PUERTO_LOCAL} detectado. Conectando..."
        )
        return f"{base_url}:{PUERTO_LOCAL}/{DB_NAME}"
    
    if verificar_puerto_local(5433):
    # 2. Si el 5432 esta cerrado, asume que debe enviar la data al Docker en el puerto 5433
        logging.info(
            f"[AUTOMÁTICO] Puerto {PUERTO_LOCAL} Apagado. Puerto {PUERTO_DOCKER} Activo -> Conectando a Docker"
        )
        return f"{base_url}:{PUERTO_DOCKER}/{DB_NAME}"

    # RESPALDO FINAL: Si ambos están apagados, le damos una ruta por defecto a Flask para que no explote
    logging.warning(
        f"[ALERTA] Ningún puerto responde. Usando local ({PUERTO_LOCAL}) como ruta por defecto"
    )
    return f"{base_url}:{PUERTO_LOCAL}/{DB_NAME}"

class Config:
    """
    Configuracion general de la app.
    Se sacan de las variables de entorno.
    """
    SQLALCHEMY_DATABASE_URI = seleccionar_base_de_datos()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    # Descomentar para ver los logs en la consola para depuracion
    # SQLALCHEMY_ECHO = True