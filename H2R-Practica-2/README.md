# H2R IA · Práctica 2
Cliente propio Next.js y equipo de Agno con Gemini, SQLite y ChromaDB persistente. Uso educativo en localhost. Se requiere Python 3.14 de 64 bits, Node 24, npm e internet.

En PowerShell, dentro de H2R-Practica-2:

    python -m venv .venv
    .venv/Scripts/python.exe -m pip install -r requirements.txt
    $k = Read-Host "Clave de Gemini" -AsSecureString
    $env:GOOGLE_API_KEY = [Net.NetworkCredential]::new("",$k).Password
    .venv/Scripts/python.exe servidor.py

Abre http://127.0.0.1:7792/docs. En una segunda terminal:

    cd ui
    npm.cmd ci
    npm.cmd run dev -- -H 127.0.0.1 -p 3002

Abre http://127.0.0.1:3002. Registra una cuenta con contraseña de 8 caracteres o más. En Base vectorial carga Corolla.txt y Yamaha.txt por separado. Crea y renombra una sesión. Pregunta por la cilindrada de la Yamaha MT-03 (321 cc) y verifica Yamaha.txt, fragmento 1. En otra sesión solicita una cuota a 24 meses para USD 10000 al 12 % nominal anual (USD 470,73). Sal y vuelve a entrar para revisar el historial. Elimina solo sesiones de prueba.

La API integra rutas propias en AgentOS mediante base_app. POST /h2r/sessions/{i}/runs valida la propiedad de la sesión y ejecuta equipo.run. Las rutas genéricas que permitirían omitir el control de acceso están bloqueadas. Las rutas /h2r requieren Authorization: Bearer seguido del token de acceso. La sesión de acceso dura una hora o hasta reiniciar el servidor. Las conversaciones y los documentos permanecen en datos/. La recuperación consulta el vecino más próximo por distancia coseno sin umbral de rechazo. El historial enviado se limita a ocho mensajes.

Los fragmentos de 120 palabras comparten 20. Gemini Embedding 001 genera 768 dimensiones. Las fichas son ejemplos del proyecto sin verificación comercial. El contenido de los documentos y las preguntas se envía a Google. Evita documentos sensibles y considera la cuota de la API. No expongas el servidor a internet.


## Equipo Vehicular H2R
El coordinador Gemini usa TeamMode.coordinate. GET /teams devuelve el equipo y GET /agents registra los tres especialistas. Los nombres de los participantes y herramientas se extraen de member_responses y se guardan junto a la respuesta. Los ocho mensajes anteriores se recuperan desde SQLite por usuario y sesión.

- Analista Técnico: buscar_catalogo consulta la colección de ChromaDB asociada a la identidad autenticada.
- Asesor Financiero: CalculatorTools y calcular_cuota.
- Investigador de Mercado: DuckDuckGoTools y una subclase de WebsiteTools que limita la lectura directa a las fichas configuradas de Honda México y Yamaha USA. Prueba en otra sesión: Lee https://www.honda.mx/motos/nx500 y cita la cilindrada de la NX500. La disponibilidad de las páginas y la búsqueda externa depende de la red.

Esta edición de la práctica usa el acceso de usuario registrado. No incluye el panel administrativo del proyecto original.
