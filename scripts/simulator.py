import requests
import time
import random

# Configuración
URL = "http://localhost:4000/api"
USER = {"email": "roberto@ejemplo.com", "password": "mi_password_seguro"}

def iniciar_simulador():
    # 1. Login automático para no pedir token a mano
    print("🔑 Iniciando sesión...")
    res_auth = requests.post(f"{URL}/auth/login", json=USER)
    token = res_auth.json().get('token')

    if not token:
        print("❌ Error: No se pudo obtener el token. Revisa tus credenciales.")
        return

    print("🚀 Simulador activo. Enviando datos cada 5 segundos...")
    
    headers = {"Authorization": f"Bearer {token}"}
    
    while True:
        valor_presion = round(random.uniform(120.0, 160.0), 2)
        payload = {
            "device_id": 1,
            "type": "pressure",
            "value": valor_presion,
            "unit": "PSI"
        }
        
        try:
            requests.post(f"{URL}/telemetry/ingest", json=payload, headers=headers)
            print(f"✅ Enviado: {valor_presion} PSI")
        except Exception as e:
            print(f"❌ Error de conexión: {e}")
            
        time.sleep(5)

if __name__ == "__main__":
    iniciar_simulador()