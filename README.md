# Tostado Cafetería

Aplicación de gestión para una cafetería. El proyecto contiene una aplicación Java 17 con Jakarta Servlet/JSP y un front-end React independiente que permite verificar la navegación, las pantallas y los flujos principales del sistema.

## Tecnologías

- Java 17, Jakarta Servlet/JSP y Maven.
- MySQL 8 y Apache Tomcat 10.1.
- React 19, React Router y Vite.
- Vitest y Testing Library.

## Front-end React

El front-end se encuentra en la raíz del proyecto, con los componentes en `src/App.jsx`, los datos de demostración en `src/data.js` y los estilos en `src/styles.css`.

### Requisitos

- Node.js LTS.
- npm.
- Windows PowerShell.

### Instalar y ejecutar

Desde la raíz del proyecto:

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Abre:

```text
http://localhost:5173
```

Si `npm` no aparece en una terminal nueva, utiliza `npm.cmd` con la ruta completa indicada arriba o agrega `C:\Program Files\nodejs` al `PATH`.

### Acceso de demostración

```text
Usuario: admin
Contraseña: admin123
```

### Navegación disponible

| Ruta | Pantalla |
|---|---|
| `/` | Inicio |
| `/pedido` | Menú público, categorías, carrito y comentarios |
| `/login` | Acceso del personal |
| `/dashboard` | Panel administrativo |
| `/pos` | Punto de venta |
| `/mesas` | Disponibilidad de mesas |
| `/productos` | Gestión de productos |
| `/inventario` | Gestión de inventario |
| `/clientes` | Gestión de clientes |
| `/reportes` | Informes |
| `/cuentas` | Gestión de cuentas |
| `/comentarios` | Comentarios y sugerencias |

Las rutas administrativas requieren iniciar sesión. La sesión se conserva en el navegador mediante `localStorage`.

### Validar el front-end

```powershell
& "C:\Program Files\nodejs\npm.cmd" test
& "C:\Program Files\nodejs\npm.cmd" run build
```

Las pruebas verifican la navegación pública, la protección de rutas, el acceso administrativo, el filtrado de categorías y la validación del carrito.

## Aplicación Java

La aplicación Java utiliza `database.sql`, Maven y Tomcat. Esta sección corresponde al despliegue de la aplicación original.

### 1. Crear la base de datos

Ejecuta el archivo `database.sql`:

```powershell
Get-Content .\database.sql -Raw |
  & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
```

La base creada se llama `tostado_cafe`.

### 2. Configurar la conexión a MySQL

Edita `C:\Tools\apache-tomcat-10.1.31\bin\setenv.bat`:

```bat
set "DB_HOST=localhost"
set "DB_PORT=3306"
set "DB_NAME=tostado_cafe"
set "DB_USER=root"
set "DB_PASSWORD=TU_CONTRASENA"
```

No incluyas la contraseña real dentro del repositorio.

### 3. Compilar el proyecto

Desde la carpeta del proyecto:

```powershell
mvn clean package
```

El sistema genera:

```text
target\tostado-cafeteria.war
```

### 4. Instalar en Tomcat

Copia el WAR a Tomcat:

```powershell
Copy-Item `
  .\target\tostado-cafeteria.war `
  C:\Tools\apache-tomcat-10.1.31\webapps\tostado-cafeteria.war `
  -Force
```

### 5. Iniciar el sistema

Configura Java y inicia Tomcat:

```powershell
$env:CATALINA_HOME = "C:\Tools\apache-tomcat-10.1.31"
$env:CATALINA_BASE = "C:\Tools\apache-tomcat-10.1.31"
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.8-hotspot"
$env:JRE_HOME = $env:JAVA_HOME

& "C:\Tools\apache-tomcat-10.1.31\bin\startup.bat"
```

Abre:

- Inicio de sesion: http://localhost:8080/tostado-cafeteria/login
- Pedidos publicos: http://localhost:8080/tostado-cafeteria/pedido.html
- Dashboard: http://localhost:8080/tostado-cafeteria/dashboard

### Comentarios y sugerencias

- **Comentarios (publicos):** en `pedido.html` cualquier cliente puede publicar un comentario y todos lo ven. API: `GET/POST /api/comentarios`.
- **Sugerencias (privadas):** se envian desde `pedido.html` (boton **Sugerencias**) con `POST /api/sugerencias` y no se muestran al publico.
- **Vista de administracion:** `/admin/sugerencias` (enlace **Comentarios** en el menu) lista sugerencias y comentarios. Requiere iniciar sesion con rol `administrador`.
- Las tablas `cafeteria_comentario` y `cafeteria_sugerencia` se crean automaticamente al iniciar la aplicacion; no hace falta ejecutar SQL adicional.

### Detener el sistema

```powershell
& "C:\Tools\apache-tomcat-10.1.31\bin\shutdown.bat"
```

### Ejecutar pruebas Java

```powershell
mvn clean test
```

## Solución rápida

- **Sin productos:** verifica MySQL, ejecuta `database.sql` y confirma que `cafeteria_producto.disponible` sea `1`.
- **Access denied:** corrige `DB_PASSWORD` en `setenv.bat` y reinicia Tomcat.
- **404 login:** confirma que exista el archivo `target\tostado-cafeteria.war` desplegado en Tomcat.
- **MySQL desconocida:** ejecuta nuevamente `database.sql`.
- **npm no reconocido:** usa la ruta completa `C:\Program Files\nodejs\npm.cmd` o abre una terminal nueva después de actualizar el `PATH`.
