import requests
import time
import random

# --- CONFIGURACIÓN ---
TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiY29tcGFueV9pZCI6MSwiaWF0IjoxNzc0NjE2NTcxLCJleHAiOjE3NzcyMDg1NzF9.5Zi2dC5ZPiMEtI_JYsj89sjhssROAgReaz3XaUnh-mk"
DEVICE_IDS = [1, 6, 7, 8, 9]

# Cambié 127.0.0.1 por localhost para mayor compatibilidad con Node
URL_INGEST = "http://localhost:4001/api/telemetry/ingest"

def enviar_datos():
    headers = {
        "Authorization": f"Bearer {TOKEN}",
        "Content-Type": "application/json"
    }
    
    print("\n" + "="*50)
    print("🚀 SIMULADOR YPF INDUSTRIAL - VACA MUERTA")
    print("="*50 + "\n")

    while True:
        for d_id in DEVICE_IDS:
            # Generamos datos realistas para los pozos
            temp = round(random.uniform(60.0, 95.0), 2)
            pres = round(random.uniform(1000, 1500), 2)
            
            # IMPORTANTE: Los nombres de las llaves deben coincidir con el Backend
            payload = {
                "deviceId": d_id,      # Antes era device_id
                "temperature": temp,    # Antes era value
                "pressure": pres,       # Agregamos presión
                "status": "ACTIVO"
            }
            
            try:
                response = requests.post(URL_INGEST, json=payload, headers=headers)
                
                if response.status_code == 201 or response.status_code == 200:
                    print(f"  ✅ [POZO {d_id}]: Temp: {temp}°C | Pres: {pres} psi - Sincronizado")
                elif response.status_code == 404:
                    print(f"  ❌ Error 404: La ruta '{URL_INGEST}' no existe en el servidor.")
                elif response.status_code == 401:
                    print(f"  🔒 Error 401: Token inválido o expirado.")
                else:
                    print(f"  ⚠️ Error {response.status_code}: {response.text}")
                    
            except requests.exceptions.ConnectionError:
                print(f"  💥 ERROR: El servidor Node.js (Puerto 4001) está apagado.")
                break 
        
        print(f"\n⏳ Ronda finalizada. Esperando 10 segundos... ({time.strftime('%H:%M:%S')})\n")
        time.sleep(10)

if __name__ == "__main__":
    enviar_datos()