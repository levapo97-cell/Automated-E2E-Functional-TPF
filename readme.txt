========================================================
  PRUEBA E2E AUTOMATIZADA - SAUCEDEMO
  Framework: Cypress.io
  Patrón: Page Object Model (POM)
========================================================

DESCRIPCIÓN
-----------
Automatización del flujo de compra completo en https://www.saucedemo.com
Incluye: Login → Agregar productos → Carrito → Checkout → Confirmación


PRE-REQUISITOS
--------------
- Node.js v16 o superior (https://nodejs.org)
- npm v8 o superior
- Conexión a internet estable
- Windows 10/11 (probado en win32-x64 10.0.26200)


INSTRUCCIONES DE INSTALACIÓN
-----------------------------
1. Clonar o descomprimir el repositorio en una carpeta local.

2. Abrir PowerShell y navegar a la carpeta del proyecto:
   cd Automated-E2E-Functional-TPF

3. Instalar las dependencias:
   npm install

4. Instalar el binario de Cypress:
   npx cypress install

5. Verificar instalación correcta:
   npx cypress verify


INSTRUCCIONES DE EJECUCIÓN
---------------------------
OPCIÓN A - Modo headless (recomendado):
   npx cypress run

OPCIÓN B - Modo interactivo con UI:
   npx cypress open

OPCIÓN C - Con reporte mochawesome:
   npm test


ESTRUCTURA DEL PROYECTO
------------------------
Automated-E2E-Functional-TPF/
├── cypress/
│   ├── e2e/
│   │   └── saucedemo_purchase_flow.cy.js
│   ├── fixtures/
│   │   └── testData.json
│   ├── support/
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── InventoryPage.js
│   │   │   ├── CartPage.js
│   │   │   └── CheckoutPage.js
│   │   ├── commands.js
│   │   └── e2e.js
│   ├── screenshots/
│   ├── videos/
│   └── reports/
├── cypress.config.js
├── package.json
├── readme.txt
└── conclusiones.txt


DATOS DE PRUEBA
---------------
Usuario:        standard_user
Password:       secret_sauce
Productos:      Sauce Labs Backpack, Sauce Labs Bike Light
Nombre:         Juan
Apellido:       Pérez
Código postal:  10001


CASOS DE PRUEBA
---------------
1. Flujo completo de compra E2E
2. Validación de login con credenciales incorrectas
3. Validación de formulario de checkout vacío


ERRORES CONOCIDOS Y SOLUCIONES
--------------------------------

ERROR 1:
   "No version of Cypress is installed in Cache\13.17.0"
CAUSA:
   El binario de Cypress se descarga separado del paquete npm.
   npm install descarga el paquete pero no instala el ejecutable.
SOLUCIÓN:
   npx cypress install
   Si no funciona: npx cypress install --force

ERROR 2:
   "Unzipping Cypress 0% 0s" — se congela sin avanzar
CAUSA:
   Velocidad de internet lenta, antivirus bloqueando la descarga,
   o falta de permisos de escritura en la carpeta de caché.
SOLUCIÓN:
   - Esperar al menos 5-10 minutos antes de cancelar
   - Desactivar temporalmente el antivirus (Windows Defender)
   - Ejecutar PowerShell como Administrador
   - Conectarse a una red más estable
   - Si persiste: npx cypress install --force

ERROR 3:
   "JSONParseError: Unexpected end of JSON input"
CAUSA:
   El archivo package.json fue creado vacío con New-Item
   y no tenía contenido JSON válido.
SOLUCIÓN:
   Abrir package.json en VS Code y pegar el contenido JSON
   completo antes de ejecutar npm install.

ERROR 4:
   "Cannot find module 'cypress'" en cypress.config.js
CAUSA:
   node_modules no estaba instalado en el proyecto nuevo.
   Cypress global no puede resolver módulos locales.
SOLUCIÓN:
   npm install
   npx cypress install
   npx cypress run


RESULTADOS FINALES
------------------
Tests:     3
Passing:   3
Failing:   0
Duration:  10 segundos
Screenshots generadas: 8
Video: saucedemo_purchase_flow.cy.js.mp4

========================================================



========================================================
  PRUEBAS DE API REST - DEMOBLAZE
  Endpoints: /signup y /login
========================================================

DESCRIPCIÓN
-----------
Pruebas automatizadas de los servicios REST de DemoBlaze
URL Base: https://api.demoblaze.com
Herramienta: Cypress.io (cy.request)


CASOS DE PRUEBA API
--------------------
TC01 - Crear un nuevo usuario (signup exitoso)
TC02 - Intentar crear un usuario ya existente
TC03 - Login con usuario y password correcto
TC04 - Login con usuario y password incorrecto


ENTRADAS Y SALIDAS
------------------

TC01 - Signup nuevo usuario:
  Entrada:  POST /signup
            Body: { username: "testuser_cypress_2026", password: "Test1234!" }
  Salida:   Status 200 - Body: null (sin errorMessage)

TC02 - Signup usuario existente:
  Entrada:  POST /signup
            Body: { username: "testuser_cypress_2026", password: "Test1234!" }
  Salida:   Status 200 - Body: { errorMessage: "This user already exist." }

TC03 - Login correcto:
  Entrada:  POST /login
            Body: { username: "testuser_cypress_2026", password: "Test1234!" }
  Salida:   Status 200 - Body: "Auth_token:xxxxxx"

TC04 - Login incorrecto:
  Entrada:  POST /login
            Body: { username: "usuario_no_existe_xyz", password: "passwordincorrecto123" }
  Salida:   Status 200 - Body: { errorMessage: "User does not exist." }


EJECUCIÓN SOLO PRUEBAS DE API
------------------------------
npx cypress run --spec "cypress/e2e/api/demoblaze_api.cy.js"


EJECUCIÓN TODAS LAS PRUEBAS (E2E + API)
----------------------------------------
npx cypress run


ESTRUCTURA API
--------------
cypress/
├── e2e/
│   ├── api/
│   │   └── demoblaze_api.cy.js    ← Pruebas de API
│   └── saucedemo_purchase_flow.cy.js
└── fixtures/
    ├── apiTestData.json           ← Datos de prueba API
    └── testData.json

========================================================


