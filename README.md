# GECAD - Sistema de Gestión de Cadetes

GECAD es una aplicación web desarrollada para la Escuela de Cadetes, destinada a centralizar y optimizar la administración de cadetes, tutores y cuotas mensuales.

El sistema busca digitalizar los procesos administrativos del área contable, facilitando el seguimiento de pagos, la generación de reportes, la gestión de información y el control de las operaciones realizadas.

## Funcionalidades principales

### Gestión de cadetes
- Registro, edición y consulta de cadetes.
- Búsqueda, filtrado y ordenamiento de registros.
- Desactivación y reactivación de cadetes mediante baja lógica.
- Asociación de tutores y administración de información académica.
- Importación masiva de registros desde archivos Excel y CSV.
- Generación de fichas individuales en formato PDF.
- Exportación de reportes generales a Excel, organizados por año de cursado.

### Gestión de tutores
- Registro, edición y consulta de tutores.
- Asociación de tutores con cadetes.
- Baja lógica mediante SoftDeletes.
- Importación masiva de registros desde archivos Excel y CSV.

### Gestión de cuotas
- Administración de cuotas mensuales.
- Asignación y seguimiento de cuotas por cadete.
- Registro de pagos y fechas correspondientes.
- Identificación automática de cuotas vencidas.
- Actualización de montos mediante el Índice de Precios al Consumidor (IPC) publicado por el INDEC.
- Consulta del estado de las obligaciones de cada cadete.

### Reportes y auditoría
- Generación de fichas individuales en PDF.
- Exportación de información a Excel.
- Registro de modificaciones realizadas sobre los datos contables.
- Registro de operaciones relacionadas con usuarios, roles y permisos.
- Consulta de registros de auditoría mediante vistas independientes.

### Seguridad y control de acceso
- Autenticación de usuarios.
- Administración de usuarios, roles y permisos.
- Protección de rutas y acciones mediante middleware de permisos.
- Auditoría de operaciones relacionadas con la seguridad del sistema.

### Automatizaciones
- Actualización automática del estado de las cuotas vencidas.
- Actualización mensual de montos mediante IPC.
- Generación programada de respaldos de la base de datos y archivos.

---

## Stack tecnológico

| Tecnología | Utilización |
|---|---|
| PHP 8.3+ | Lenguaje backend |
| Laravel 13 | Framework backend |
| Laravel Fortify | Autenticación |
| Inertia.js 3 | Integración entre backend y frontend |
| React | Interfaz de usuario |
| TypeScript | Tipado estático en frontend |
| Tailwind CSS | Estilos |
| MySQL | Sistema de gestión de bases de datos |
| Pest | Pruebas automatizadas |

### Paquetes principales

- `spatie/laravel-permission`: gestión de roles y permisos.
- `spatie/laravel-activitylog`: registro de auditoría de operaciones.
- `spatie/laravel-backup`: generación de respaldos de base de datos y archivos.
- `maatwebsite/excel`: importación y exportación de archivos Excel.
- `barryvdh/laravel-dompdf`: generación de documentos PDF.

---

## Arquitectura y organización del proyecto

El proyecto utiliza Laravel como backend, encargado de la lógica de negocio, el acceso a datos, la autenticación y la autorización.

La interfaz está desarrollada con React y TypeScript, utilizando Inertia.js para la comunicación entre el backend y el frontend, sin necesidad de implementar una API REST independiente.

La aplicación sigue la estructura convencional de Laravel, separando responsabilidades entre controladores, modelos, componentes y páginas.

### Organización de directorios principales

```text
app/
├── Console/          # Comandos Artisan
├── Http/
│   ├── Controllers/  # Controladores
│   └── Middleware/   # Middleware
├── Models/           # Modelos Eloquent
└── Notifications/    # Notificaciones

database/
├── factories/        # Factories para pruebas
├── migrations/       # Migraciones
└── seeders/          # Datos iniciales

resources/
└── js/
    ├── components/   # Componentes reutilizables
    ├── layouts/      # Diseños generales
    └── pages/        # Páginas de la aplicación

routes/
├── web.php           # Rutas web
└── console.php       # Comandos y tareas programadas
```

### Gestión de roles y permisos

Se utiliza `spatie/laravel-permission` para implementar un sistema de autorización basado en roles y permisos.

Los modelos `App\Models\Role` y `App\Models\Permission` extienden los modelos proporcionados por el paquete para permitir su integración con el sistema de auditoría.

Las rutas y acciones protegidas utilizan middleware de permisos, permitiendo controlar el acceso a las distintas funcionalidades del sistema.

### Auditoría

La auditoría se implementa mediante `spatie/laravel-activitylog`, separando los registros en dos canales (`log_name`):

- **Auditoría contable (`/auditoria`):** registra modificaciones sobre los modelos `Cadete`, `Tutor`, `Cuota` y `CuotaCadete`. Requiere el permiso `ver auditoria contable`.
- **Auditoría de seguridad (`/auditoria/seguridad`):** registra modificaciones sobre `User`, `Role` y `Permission`. Requiere el permiso `ver auditoria seguridad`.

---

## Requisitos del sistema

Para instalar y ejecutar el proyecto se necesitan los siguientes componentes:

- PHP >= 8.3.
- Composer.
- Node.js >= 20.
- npm.
- MySQL o MariaDB.

### Extensiones PHP

Se requieren las siguientes extensiones:

```text
pdo_mysql
mbstring
openssl
tokenizer
xml
ctype
json
bcmath
zip
gd
```

Adicionalmente, se necesita `pdo_sqlite` si se ejecutan las pruebas utilizando SQLite en memoria.

---

## Instalación y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd gecad
```

### 2. Instalar dependencias

```bash
composer install
npm install
```

### 3. Configurar variables de entorno

Copiar el archivo de configuración de ejemplo:

```bash
cp .env.example .env
```

Generar la clave de aplicación:

```bash
php artisan key:generate
```

### 4. Configurar la base de datos

Crear una base de datos MySQL y configurar las credenciales de conexión en el archivo `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gecad
DB_USERNAME=usuario
DB_PASSWORD=contraseña
```

### 5. Configurar servicios externos

Revisar las variables de entorno correspondientes al correo electrónico y a la API del INDEC.

Los detalles se encuentran en la sección [Variables de entorno](#variables-de-entorno).

### 6. Ejecutar migraciones y seeders

```bash
php artisan migrate --seed
```

### 7. Compilar los recursos del frontend

Para producción:

```bash
npm run build
```

Para desarrollo local:

```bash
composer run dev
```

---

## Variables de entorno

Además de las variables estándar de Laravel y de conexión a la base de datos, es necesario prestar atención a las siguientes configuraciones.

### Zona horaria y localización

```env
APP_TIMEZONE=America/Argentina/Salta
APP_LOCALE=es
```

### Integración con el INDEC

La actualización automática de cuotas utiliza la API del INDEC para consultar el índice de inflación mensual.

```env
INDEC_API_URL=https://api.indec.gob.ar/v1/ipc_nacional
INDEC_API_TOKEN=token_de_autenticacion
```

El token es necesario para ejecutar el comando `cuotas:actualizar-ipc`. Sin una credencial válida, la actualización automática no podrá completarse.

### Correo electrónico

Configurar las variables `MAIL_*` para establecer la conexión con el servidor SMTP institucional.

Entre las principales variables se encuentran:

```env
MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_FROM_ADDRESS=
MAIL_FROM_NAME="${APP_NAME}"
```

El servicio de correo se utiliza para el envío de notificaciones relacionadas con las cuotas.

### Colas de trabajo

El proyecto utiliza el controlador de colas basado en base de datos:

```env
QUEUE_CONNECTION=database
```

En producción debe mantenerse activo un worker para procesar los trabajos pendientes:

```bash
php artisan queue:work --tries=3
```

---

## Tareas programadas y comandos Artisan

Las tareas automáticas se encuentran definidas en `routes/console.php`.

Para habilitar su ejecución en servidores Linux, agregar la siguiente entrada al `crontab` del usuario que ejecuta la aplicación:

```cron
* * * * * cd /ruta/al/proyecto/gecad && php artisan schedule:run >> /dev/null 2>&1
```

### Tareas programadas

| Comando | Frecuencia | Descripción |
|---|---|---|
| `cuotas:actualizar-vencidas` | Diario, 09:00 | Marca como vencidas las cuotas impagas cuya fecha de vencimiento ya pasó y actualiza el estado de los cadetes. |
| `cuotas:actualizar-ipc` | Día 16 de cada mes, 09:00 | Consulta la API del INDEC y actualiza los montos de las cuotas según el IPC. |
| `backup:run` | Diario, 02:00 | Ejecuta el respaldo automático mediante `spatie/laravel-backup`. |

**Nota:** en entornos Windows, la ejecución del scheduler y el worker debe configurarse mediante mecanismos compatibles con ese sistema operativo, como el Programador de tareas de Windows y un proceso persistente para las colas.

---

## Respaldos

Se utiliza `spatie/laravel-backup` para generar respaldos automáticos de la base de datos y los archivos incluidos en la configuración del paquete.

La ejecución manual se realiza mediante:

```bash
php artisan backup:run
```

Para consultar el estado de los respaldos:

```bash
php artisan backup:list
```

La configuración de los archivos incluidos, el destino de almacenamiento y la retención de respaldos se encuentra en `config/backup.php`.

Los respaldos deben almacenarse en una ubicación adecuada para el entorno de producción. Se recomienda mantener copias independientes del equipo que ejecuta la aplicación.

---

## Tests y calidad de código

El proyecto utiliza Pest para las pruebas automatizadas.

### Ejecutar los tests

```bash
./vendor/bin/pest
```

**Configuración de la base de datos de pruebas:**

El archivo `phpunit.xml` está configurado por defecto para utilizar SQLite en memoria (`:memory:`).

Si el entorno no dispone de la extensión `pdo_sqlite`, se puede configurar una base de datos MySQL exclusiva para pruebas (por ejemplo, `gecad_test`) mediante `phpunit.xml` o `.env.testing`.

No utilizar la base de datos de desarrollo ni producción, ya que las pruebas que emplean `RefreshDatabase` pueden reiniciar las tablas.

### Análisis estático

El proyecto utiliza PHPStan con Larastan para detectar posibles errores y problemas de tipado.

```bash
./vendor/bin/phpstan analyse
```

### Formateo de código

Laravel Pint se utiliza para mantener un estilo de código consistente.

```bash
./vendor/bin/pint
```

---

## Consideraciones para futuros desarrolladores

Antes de desplegar o continuar el desarrollo del proyecto, tener en cuenta los siguientes aspectos:

- Configurar las credenciales de los servicios externos en el entorno correspondiente.
- Utilizar credenciales propias para la integración con el INDEC.
- Configurar el servidor SMTP institucional para habilitar el envío real de correos electrónicos.
- Mantener activos el scheduler y el worker de colas.
- Verificar la configuración de los respaldos y establecer un procedimiento de recuperación.
- Ejecutar las pruebas automatizadas después de realizar modificaciones importantes.
- Revisar las configuraciones de producción antes de habilitar el acceso al sistema.

Las credenciales, claves de API y demás datos sensibles deben mantenerse fuera del repositorio y gestionarse mediante variables de entorno.

---
