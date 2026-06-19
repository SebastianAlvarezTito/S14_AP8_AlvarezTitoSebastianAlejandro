# 🌍 Mundial 2026 - Angular App

![Angular](https://img.shields.io/badge/Angular-16+-red?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?logo=typescript)
![CSS3](https://img.shields.io/badge/CSS3-3.0+-blue?logo=css3)
![Status](https://img.shields.io/badge/Status-Completado-brightgreen)

> Aplicación web desarrollada en Angular sobre la Copa Mundial de Fútbol 2026, implementando **Routing** y **Autenticación** para el control de acceso.

---

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Sistema de Autenticación](#-sistema-de-autenticación)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Páginas y Funcionalidades](#️-páginas-y-funcionalidades)
- [Instalación y Ejecución](#️-instalación-y-ejecución)
- [Configuración de Rutas](#️-configuración-de-rutas)
- [Comandos Útiles](#-comandos-útiles)
- [Evidencia del Proyecto](#-evidencia-del-proyecto)
- [Requisitos Cumplidos](#-requisitos-cumplidos)
- [Aprendizajes Aplicados](#-aprendizajes-aplicados)
- [Diagrama de Navegación](#-diagrama-de-navegación)
- [Autor](#-autor)
- [Licencia](#-licencia)

---

## 📋 Descripción del Proyecto

Esta aplicación forma parte de los retos prácticos del curso de Angular:

| Reto | Descripción |
|------|-------------|
| **S13 \| AP7** | Navegación Web con Routing en Angular |
| **S14 \| AP8** | Integración de Autenticación y Login en Angular |

La temática elegida es el **Mundial de Fútbol 2026**, donde se muestran:

- ✅ Las **48 selecciones participantes**
- ✅ La **distribución de los 12 grupos**
- ✅ El **calendario completo** de la fase de grupos
- ✅ Información de **contacto**
- ✅ **Sistema de autenticación** con Login y Logout
- ✅ **Protección de rutas** con Guards

---

## 🔐 Sistema de Autenticación

La aplicación cuenta con un sistema de login que protege el acceso a todas las páginas.

### Credenciales de Prueba

| Campo | Valor |
|-------|-------|
| **Email** | `admin@mundial2026.com` |
| **Contraseña** | `123456` |

### Características del Login

- ✅ Formulario con **Reactive Forms**
- ✅ Validaciones:
  - `required` - Campos obligatorios
  - `email` - Formato de correo válido
  - `minlength(6)` - Contraseña mínima 6 caracteres
- ✅ Mensajes de error personalizados
- ✅ Indicador de carga al iniciar sesión
- ✅ Redirección automática al Home tras login exitoso
- ✅ Mensaje de error por credenciales incorrectas
- ✅ Botón **"Cerrar Sesión"** en el menú
- ✅ Protección de rutas con **AuthGuard**
- ✅ Persistencia de sesión con **localStorage**

---

## 🚀 Tecnologías Utilizadas

| Tecnología | Descripción |
|------------|-------------|
| ![Angular](https://img.shields.io/badge/Angular-16+-red) | Framework principal |
| ![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue) | Lenguaje de programación |
| ![CSS3](https://img.shields.io/badge/CSS3-3.0+-blue) | Estilos y diseño responsive |
| ![HTML5](https://img.shields.io/badge/HTML5-5.0+-orange) | Estructura de la aplicación |
| ![Reactive Forms](https://img.shields.io/badge/Reactive_Forms-✓-purple) | Formularios reactivos |
| ![flagcdn](https://img.shields.io/badge/flagcdn-API-green) | Banderas de los países |

---

## 📂 Estructura del Proyecto

```text
mundial-app/
├── src/
│   └── app/
│       ├── guards/
│       │   └── auth.guard.ts      # Protección de rutas
│       ├── services/
│       │   └── auth.service.ts    # Servicio de autenticación
│       ├── pages/
│       │   ├── home/              # Página de Inicio
│       │   ├── equipos/           # Página de Equipos
│       │   ├── grupos/            # Página de Grupos
│       │   ├── partidos/          # Página de Partidos
│       │   ├── contacto/          # Página de Contacto
│       │   └── login/             # Página de Login
│       ├── app.component.ts       # Componente principal
│       ├── app.module.ts          # Módulo principal
│       └── app-routing.module.ts  # Configuración de rutas
├── angular.json
├── package.json
└── README.md
```

---

## 🗺️ Páginas y Funcionalidades

### 🔐 Login
- Formulario de inicio de sesión
- Validaciones en tiempo real
- Mensajes de error personalizados
- Redirección al Home tras autenticación

### 🏠 Inicio
- Banner principal con el nombre del proyecto
- Descripción del Mundial 2026
- Datos destacados (48 selecciones, 104 partidos, etc.)
- Vista previa de los 12 grupos con banderas
- Partidos imperdibles de la primera jornada
- Llamada a la acción para navegar a otras páginas

### 🏆 Equipos
- Lista completa de las 48 selecciones
- Filtro por grupo (A-L)
- Banderas de cada país usando `flagcdn.com`

### 📋 Grupos
- Distribución de los 12 grupos del Mundial
- 4 equipos por grupo con sus respectivas banderas
- Diseño en grid responsive

### 📅 Partidos
- Calendario completo de la fase de grupos
- Filtro por jornada (1, 2 y 3)
- Fecha, hora, equipos y sede de cada partido
- Horarios adaptados a la hora de Perú (PET)

### 📧 Contacto
- Información de contacto (teléfono, email, dirección)
- Formulario de contacto funcional
- Redes sociales

### 🚪 Cerrar Sesión
- Botón en el menú de navegación
- Redirige automáticamente a la página de Login
- Elimina la sesión almacenada

---

## 🛠️ Instalación y Ejecución

### Requisitos previos

- Node.js (v16 o superior)
- Angular CLI (v16 o superior)

```bash
# Verificar versiones
node --version
ng version
```

### Pasos para ejecutar

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/S14_AP8_AlvarezTitoSebastianAlejandro.git

# 2. Navegar al proyecto
cd S14_AP8_AlvarezTitoSebastianAlejandro

# 3. Instalar dependencias
npm install

# 4. Ejecutar en modo desarrollo
ng serve
```

### Abrir en el navegador

```
http://localhost:4200
```

> **Nota:** La primera página que verás será el **Login**. Usa las credenciales de prueba para acceder.

---

## 🗺️ Configuración de Rutas

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'equipos', component: EquiposComponent, canActivate: [AuthGuard] },
  { path: 'grupos', component: GruposComponent, canActivate: [AuthGuard] },
  { path: 'partidos', component: PartidosComponent, canActivate: [AuthGuard] },
  { path: 'contacto', component: ContactoComponent, canActivate: [AuthGuard] }
];
```

---

## 🔧 Comandos Útiles

| Comando | Descripción |
|---------|-------------|
| `ng serve` | Ejecuta el servidor de desarrollo |
| `ng build` | Construye el proyecto para producción |
| `ng test` | Ejecuta los tests unitarios |
| `ng generate component pages/nombre` | Genera un nuevo componente |
| `ng generate service services/nombre` | Genera un nuevo servicio |
| `ng generate guard guards/nombre` | Genera un nuevo guard |

---

## 📸 Evidencia del Proyecto

| Página | Vista |
|--------|-------|
| 🔐 Login | Formulario de autenticación |
| 🏠 Inicio | Banner principal y datos destacados |
| 🏆 Equipos | Lista de 48 selecciones con filtros |
| 📋 Grupos | Grid de los 12 grupos |
| 📅 Partidos | Calendario por jornadas |
| 📧 Contacto | Formulario y datos de contacto |

---

## ✅ Requisitos Cumplidos

### S13 | AP7 - Routing

| Requisito | Estado |
|-----------|--------|
| Página de Inicio con nombre, descripción y banner | ✅ |
| 4 páginas adicionales (Equipos, Grupos, Partidos, Contacto) | ✅ |
| Configuración de Routing (Routes, RouterModule) | ✅ |
| RouterLink en menú de navegación | ✅ |
| RouterOutlet mostrando contenido dinámico | ✅ |
| Navegación sin recargar el navegador | ✅ |
| Proyecto organizado por carpetas | ✅ |

### S14 | AP8 - Autenticación

| Requisito | Estado |
|-----------|--------|
| Página de Login con email y contraseña | ✅ |
| Validaciones: required, email, minlength | ✅ |
| Mensajes de error personalizados | ✅ |
| Inicio de sesión exitoso redirige a Home | ✅ |
| Error por credenciales incorrectas | ✅ |
| Navegación entre páginas después del login | ✅ |
| Botón "Cerrar Sesión" funcional | ✅ |
| Al cerrar sesión redirige a Login | ✅ |
| Protección de rutas con AuthGuard | ✅ |
| Persistencia de sesión con localStorage | ✅ |

---

## 📚 Aprendizajes Aplicados

- ✅ **Configuración de rutas** en Angular usando `Routes` y `RouterModule`
- ✅ **Navegación declarativa** con `routerLink` y `routerLinkActive`
- ✅ **Contenido dinámico** con `router-outlet`
- ✅ **Organización de proyectos** por carpetas y módulos
- ✅ **Uso de servicios externos** (flagcdn.com para banderas)
- ✅ **Diseño responsive** con CSS Flexbox y Grid
- ✅ **Filtros interactivos** (por grupo y por jornada)
- ✅ **Reactive Forms** con validaciones personalizadas
- ✅ **Servicios de autenticación** con BehaviorSubject
- ✅ **Guards** para proteger rutas
- ✅ **Persistencia de sesión** con localStorage
- ✅ **Manejo de estado** con Observables y Subscriptions

---

## 📊 Diagrama de Navegación

```text
                    ┌─────────────────┐
                    │   🔐 LOGIN      │
                    │  (Página inicial)│
                    └────────┬────────┘
                             │
                    Credenciales ✅
                             ▼
                    ┌─────────────────┐
                    │   🏠 HOME       │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  🏆 EQUIPOS   │  │  📋 GRUPOS    │  │  📅 PARTIDOS  │
└───────────────┘  └───────────────┘  └───────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                             ▼
                    ┌───────────────┐
                    │  📧 CONTACTO  │
                    └───────────────┘
                             │
                    Cerrar Sesión 🚪
                             │
                             ▼
                    ┌───────────────┐
                    │   🔐 LOGIN    │
                    └───────────────┘
```

---

## 👨‍💻 Autor

| Campo | Valor |
|-------|-------|
| **Nombre** | Sebastian Alejandro Alvarez Tito |
| **Retos** | Práctico – Navegación Web con Routing \| Integración de Autenticación |
| **Fecha** | 19 de Junio 2026 |

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos como parte del curso de Angular.

---

⭐ **¡Gracias por visitar el proyecto!** ⭐
