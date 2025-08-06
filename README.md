# Sistema de Gestión de Casos Tributarios

## 📋 Descripción

Sistema web multi-página en español para uso institucional interno que incluye funcionalidades para el ingreso, mantenimiento y seguimiento de casos legales tributarios, tanto civiles como penales.

## 🎯 Características Principales

### 🏠 Página Principal
- **Dos tablas de trabajo principales:**
  - **Casos Penales:** Número único, tribunal, RUC, RIT, nombre del caso (enlace), instancia, fecha presentación, estado, alerta
  - **Casos Civiles:** Número único, tribunal, RUC, RIT, carátula (enlace), procedimiento, instancia, alerta

### 📊 Página de Detalles del Caso
- **Encabezado completo** con información del caso (Rol/RIT, Carátula, Fecha Presentación, RUC, etc.)
- **Enlace "Ver Resolución TTA"**
- **Sistema de pestañas:**
  - **Acto Reclamado:** Nueva interfaz visual con información del contribuyente y documentos
  - **Contribuyente:** Tabla con identificador de caso y datos organizados
  - **Hitos:** Información legal con formularios y botones de acción
  - **Primera Instancia:** Información del tribunal de primera instancia
  - **Segunda Instancia:** Estado del proceso en segunda instancia
  - **Corte Suprema:** Información de instancia superior

### 👤 Sistema de Usuario
- **Identificación del usuario logueado** y su perfil
- **Gestión de sesiones** con funcionalidad de logout

## 🎨 Diseño y Estilos

### **Colores Institucionales:**
- **Primario:** #0064A0 (azul institucional)
- **Secundario:** #E6500A (naranja)
- **Terciario:** #737373 (gris)

### **Botones:**
- **Verde:** #00B050
- **Azul:** #0F69B4  
- **Naranja:** #FF6600

### **Tipografía:**
- **Fuente:** Arial
- **Alineación:** Texto a la izquierda, botones centrados

### **Footer:**
- **Color:** #00639f
- **Texto:** "Servicio de Impuestos Internos" (centrado)

## 🏗️ Estructura del Proyecto

```
├── dist/
│   ├── index.html              # Archivo principal HTML
│   ├── styles.css              # Estilos principales
│   ├── additional-styles.css   # Estilos adicionales (modales, notificaciones)
│   └── script.js              # Funcionalidad JavaScript
├── package.json               # Configuración del proyecto
├── package-lock.json         # Versiones exactas de dependencias
├── sistema-tributario-completo.html  # Archivo único con todo integrado
└── README.md                 # Documentación del proyecto
```

## 🚀 Instalación y Ejecución

### **Opción 1: Servidor HTTP (Recomendado para desarrollo)**

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar servidor:**
   ```bash
   npm run serve
   ```

3. **Acceder al sistema:**
   ```
   http://localhost:8080
   ```

### **Opción 2: Archivo único (Para pruebas rápidas)**

1. **Abrir directamente:**
   ```bash
   open sistema-tributario-completo.html
   ```

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y responsive design
- **JavaScript Vanilla** - Funcionalidad e interactividad
- **http-server** - Servidor de desarrollo

## 📱 Responsive Design

El sistema está optimizado para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (hasta 767px)

## 🔒 Funcionalidades Implementadas

### ✅ **Completadas:**
- [x] Sistema de navegación multi-página
- [x] Tablas de casos penales y civiles
- [x] Página de detalles con pestañas
- [x] Sistema de usuario y autenticación
- [x] Diseño responsive
- [x] Colores y estilos institucionales
- [x] Interfaz visual mejorada para "Acto Reclamado"
- [x] Tabla organizada para "Contribuyente"  
- [x] Formularios legales para "Hitos"

### 🚧 **En Desarrollo:**
- [ ] Funcionalidad completa de agregar casos
- [ ] Sistema de edición de casos
- [ ] Reportes avanzados
- [ ] Configuración de usuario

## 📞 Soporte y Contacto

**Área de Desarrollo - Servicio de Impuestos Internos**

Para soporte técnico o consultas sobre el sistema, contactar al equipo de desarrollo.

---

## 🏛️ **Servicio de Impuestos Internos**
*Sistema de Gestión de Casos Tributarios - Versión 1.0*
