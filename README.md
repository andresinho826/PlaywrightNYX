# Playwright UI & API Testing Project

## Estructura del Proyecto

```
.
├── .env                         # Variables de entorno (URLs, credenciales, etc.)
├── package.json                 # Dependencias y scripts de npm
├── playwright.config.ts         # Configuración de Playwright (proyectos UI/API, baseURL, etc.)
├── tests/
│   ├── example.spec.ts
│   ├── api/
│   │   └── tests/
│   │       └── products.api.spec.ts
│   └── ui/
│       ├── components/
│       │   └── test-data/
│       │       ├── producto.json
│       │       └── registro.json
│       ├── pages/
│       │   ├── cartPage.ts
│       │   ├── checkoutPage.ts
│       │   ├── laptopsPage.ts
│       │   ├── loginPage.ts
│       │   ├── passwordResetPage.ts
│       │   ├── registroPage.ts
│       │   └── searchPage.ts
│       └── tests/
│           ├── checkout.ui.spec.ts
│           ├── password-reset.ui.spec.ts
│           ├── registro.ui.spec.ts
│           ├── search.ui.spec.ts
│           └── shopping-cart.ui.spec.ts
└── ...
```

## Prerrequisitos

- **Node.js** (v16 o superior recomendado)
- **npm** (v8 o superior)
- Acceso a internet para instalar dependencias y ejecutar pruebas contra el entorno de pruebas (por ejemplo, [OpenCart Demo](https://opencart.abstracta.us/))

## Instalación

1. **Clona el repositorio**  
   ```sh
   git clone <URL_DEL_REPOSITORIO>
   cd <nombre-del-proyecto>
   ```

2. **Instala las dependencias**  
   ```sh
   npm install
   ```

3. **Configura las variables de entorno**  
   Crea un archivo `.env` en la raíz con el siguiente contenido (ajusta las URLs según tu entorno):
   ```
   UI_BASE_URL=https://opencart.abstracta.us
   API_BASE_URL=https://api.tu-backend.com
   ```

## Estructura de los tests

- **tests/ui/pages/**: Page Objects (clases que encapsulan la lógica y selectores de cada página).
- **tests/ui/components/test-data/**: Datos de prueba en formato JSON.
- **tests/ui/tests/**: Archivos de pruebas UI (`*.ui.spec.ts`).
- **tests/api/tests/**: Archivos de pruebas API (`*.api.spec.ts`).

## Ejecución de pruebas

### Pruebas UI

Ejecuta todos los tests UI (archivos que terminan en `.ui.spec.ts`):

```sh
npx playwright test --project=ui
```

O un archivo específico:

```sh
npx playwright test tests/ui/tests/checkout.ui.spec.ts --project=ui
```

### Pruebas API

Ejecuta todos los tests API (archivos que terminan en `.api.spec.ts`):

```sh
npx playwright test --project=api
```

O un archivo específico:

```sh
npx playwright test tests/api/tests/products.api.spec.ts --project=api
```

### Pruebas performance

Ejecutar simular 150 usuarios concurrentes:

```sh
k6 run load-test.js
```

Ejecutar usuarios concurrentes desde 100 hasta 1000:

```sh
k6 run load-test-ramp.js
```

### Opciones útiles

- **Ver reporte HTML**:  
  ```sh
  npx playwright show-report
  ```
- **Ejecutar en modo headed (ver navegador)**:  
  ```sh
  npx playwright test --headed
  ```
- **Filtrar por nombre de test**:  
  ```sh
  npx playwright test -g "nombre del test"
  ```

## Flujo típico de un test UI (ejemplo: checkout)

1. **Preparación**:  
   - Se navega a la página de login y se inicia sesión (si aplica).
   - Se busca un producto y se agrega al carrito.
   - Se navega al carrito y luego al checkout.

2. **Checkout**:  
   - Se selecciona "Guest Checkout".
   - Se llenan los datos de facturación usando datos de `registro.json`.
   - Se continúa con los pasos de envío y pago.
   - Se confirma la orden y se valida el mensaje de éxito.

El archivo [`tests/ui/tests/checkout.ui.spec.ts`](tests/ui/tests/checkout.ui.spec.ts) contiene un ejemplo completo de este flujo usando la clase [`CheckoutPage`](tests/ui/pages/checkoutPage.ts).

## Buenas prácticas

- Mantén los selectores y lógica de interacción en los Page Objects.
- Usa datos dinámicos para evitar conflictos en registros.
- Separa los datos de prueba en archivos JSON.
- Usa variables de entorno para URLs y credenciales sensibles.

## Recursos útiles

- [Documentación oficial de Playwright](https://playwright.dev/)
- [Playwright Test Runner](https://playwright.dev/docs/test-intro)
- [Guía de Page Object Model](https://playwright.dev/docs/pom)

---

**cualquier informacion adicional a mi correo electronico: andresinho826@gmail.com**