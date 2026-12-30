
# CiberRastro — Cada rastro cuenta

## 1. Descripción del proyecto

CiberRastro es una startup ficticia orientada a la informática forense y la ciberseguridad. Su objetivo es ayudar a empresas y organizaciones a investigar incidentes digitales, analizar evidencias y comprender qué ha ocurrido durante un ciberataque o una brecha de seguridad.

El proyecto consiste en el desarrollo de una web corporativa utilizando tecnologías web del lado del cliente.

**Producto principal:** CiberRastro Forensic.

## 2. Problema que queremos resolver

Las empresas pueden sufrir ciberataques, accesos no autorizados, filtraciones de información o pérdida de datos. En estas situaciones resulta importante identificar el origen del incidente, preservar las evidencias digitales y reconstruir los acontecimientos.

CiberRastro plantea una solución que combina una plataforma digital con el trabajo de especialistas en informática forense.

## 3. Producto y funcionalidades

CiberRastro Forensic es una plataforma ficticia diseñada para organizar y consultar investigaciones digitales.

Sus funcionalidades propuestas son:

- Análisis de dispositivos y soportes digitales.
- Identificación de posibles evidencias.
- Reconstrucción cronológica de acontecimientos.
- Preservación de evidencias mediante funciones hash.
- Aplicación de procedimientos de cadena de custodia.
- Elaboración de informes forenses.
- Seguimiento de investigaciones.

### Modelo de negocio

Se plantea un modelo mixto basado en una plataforma digital y servicios especializados.

- **Basic:** 49 €/mes.
- **Professional:** 149 €/mes.
- **Enterprise:** precio personalizado.

Los precios son orientativos y ficticios, utilizados exclusivamente para la presentación académica del proyecto. No se trata de servicios comerciales reales.

## 4. Misión, visión y objetivos

**Misión:** Ayudar a empresas a comprender, investigar y resolver incidentes de seguridad mediante técnicas de informática forense.

**Visión:** Convertirnos en una empresa de referencia en investigación digital y ciberseguridad.

**Objetivos:**

- Realizar análisis digitales fiables.
- Preservar la integridad de las evidencias.
- Reducir los riesgos de seguridad de los clientes.
- Mejorar la capacidad de respuesta ante incidentes.

## 5. Documento de Diseño y Desarrollo (DDD)

### 5.1. Diseño del producto

CiberRastro se plantea como una web corporativa que presenta los servicios, el producto, la organización, los socios de referencia y los medios de contacto de la startup.

La web se organiza en las siguientes páginas:

- **Inicio:** presentación de la empresa y acceso a sus principales secciones.
- **Producto:** explicación de CiberRastro Forensic y sus funcionalidades.
- **Startup:** misión, visión, objetivos e historia de la empresa.
- **Equipo:** estructura organizativa y responsabilidades.
- **Perfil:** presentación de la fundadora.
- **Blog:** artículos relacionados con la informática forense y la ciberseguridad.
- **Socios:** empresas de referencia del sector.
- **Contacto:** formulario de contacto con validación mediante JavaScript.
- **FAQ:** respuestas a preguntas frecuentes.
- **Legal:** aviso legal, privacidad y condiciones de uso.

El diseño visual sigue una estética tecnológica, con predominio de tonos azul oscuro y elementos turquesa. Se busca mantener una identidad visual coherente, una navegación sencilla y una adaptación a diferentes tamaños de pantalla.

### 5.2. Roles y responsabilidades

El proyecto se realiza individualmente, por lo que una única persona asume las distintas responsabilidades de la startup.

- **CEO:** dirección general y toma de decisiones.
- **CTO:** dirección tecnológica y desarrollo de la solución.
- **CPO:** definición del producto y sus funcionalidades.
- **CMO:** comunicación e imagen de marca.
- **COO:** organización y coordinación de actividades.
- **CFO:** planificación económica.
- **UX/UI Lead:** diseño y experiencia de usuario.

Se presta especial atención al área tecnológica, especialmente a las responsabilidades de CTO, ya que el desarrollo de la web y la aplicación de los conocimientos de programación constituyen una parte central del proyecto.

### 5.3. Tecnologías utilizadas

- **HTML5:** estructura y contenido de las páginas.
- **CSS3:** diseño visual, distribución y adaptación a diferentes dispositivos.
- **JavaScript:** interactividad, actualización de elementos y validación del formulario.
- **Git:** control de versiones del proyecto.
- **GitHub:** alojamiento y gestión del repositorio.
- **GitHub Pages:** plataforma prevista para la publicación de la web.

El proyecto se desarrolla sin necesidad de un backend ni de instalar dependencias externas.

### 5.4. Socios y empresas de referencia

Se han seleccionado cuatro empresas reales relacionadas con la tecnología y la ciberseguridad:

- **Microsoft Security:** soluciones y servicios de seguridad informática. https://www.microsoft.com/security
- **IBM Security:** tecnologías y servicios relacionados con la ciberseguridad. https://www.ibm.com/security
- **Cisco Security:** soluciones de protección de redes y sistemas. https://www.cisco.com/site/us/en/products/security/index.html
- **CrowdStrike:** soluciones de ciberseguridad y protección de dispositivos. https://www.crowdstrike.com/

Se presentan como posibles referentes o colaboradores del sector. Su inclusión en el proyecto no implica que exista una relación comercial real con CiberRastro.

### 5.5. Trabajo realizado

El desarrollo del proyecto comprende:

- Definición de la idea de negocio y de la identidad de marca.
- Diseño de la estructura de navegación.
- Creación de las páginas HTML.
- Desarrollo de una hoja de estilos común.
- Incorporación de funcionalidades JavaScript.
- Preparación de los contenidos de producto, empresa y equipo.
- Diseño del formulario de contacto y su validación.
- Organización de los archivos y carpetas del proyecto.
- Utilización de Git y GitHub para el control de versiones.

### 5.6. Problemas encontrados y soluciones

Durante el desarrollo ha sido necesario organizar los archivos y carpetas del proyecto, mantener las rutas relativas correctas entre las distintas páginas y conseguir que los estilos fueran coherentes en toda la web.

También ha sido necesario coordinar los identificadores y las clases de HTML con los selectores CSS y las funciones JavaScript.

Estos problemas se han abordado revisando la estructura del proyecto, comprobando las referencias entre archivos y manteniendo una organización común para todas las páginas.

### 5.7. Conclusiones

El desarrollo de CiberRastro permite aplicar los conocimientos de HTML, CSS y JavaScript a un proyecto empresarial ficticio.

Además de trabajar la programación web, el proyecto permite comprender cómo se puede transformar una idea relacionada con la informática forense en una propuesta de producto y negocio.

La realización individual también permite trabajar distintas responsabilidades de una startup y comprender la importancia de coordinar las áreas tecnológica, organizativa y empresarial.

## 6. Estructura del proyecto

```text
CiberRastro/
├── index.html
├── public/
│   ├── producto.html
│   ├── startup.html
│   ├── equipo.html
│   ├── perfil.html
│   ├── blog.html
│   ├── socios.html
│   ├── contacto.html
│   ├── faq.html
│   └── legal.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── producto/
│   ├── startup/
│   ├── equipo/
│   ├── perfil/
│   ├── blog/
│   ├── socios/
│   ├── contacto/
│   ├── faq/
│   └── legal/
├── docs/
│   └── CV.pdf
├── README.md
├── LICENSE
└── .gitignore
```

## 7. Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir `index.html` en un navegador o utilizar la extensión Live Server.
4. Navegar por las distintas páginas desde el menú principal.

No es necesario instalar dependencias ni configurar un servidor backend.

## 8. Formulario de contacto

El formulario utiliza JavaScript para comprobar los campos obligatorios y el formato del correo electrónico.

Se comprueba que los datos introducidos cumplen los requisitos establecidos antes de mostrar un mensaje de validación.

Es una demostración académica: los datos no se envían ni se almacenan en ningún servidor.

## 9. Enlaces del proyecto

- **Repositorio GitHub:** https://github.com/laurant78/CiberRastro
- **Web publicada:** Pendiente de publicación mediante GitHub Pages.

## 10. Autoría

Proyecto realizado individualmente por:

**Autora:** [Nombre y apellidos]  
**Asignatura:** Fundamentos de la Ingeniería Informática  
**Universidad:** Universidad Francisco de Vitoria  
**Práctica:** Práctica 2 — Tu primera startup digital.
