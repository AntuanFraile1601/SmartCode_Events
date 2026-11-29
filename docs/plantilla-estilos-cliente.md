# Plantilla de Diseño — Interfaces de Cliente
**Proyecto:** SmartCode - Events (Elegancia en Eventos, Bogotá D.C.)

## 1. Alcance y fuente

- Esta plantilla define colores, tipografía, bordes, componentes, header, footer y comportamiento responsive de las interfaces de la vista Cliente.
- Los valores de color fueron medidos directamente de los mockups aprobados.
- La paleta base proviene del Estándar IEEE830 (3.1.1): azul marino como color primario, dorado o champán como acento, fondos en blanco o gris claro.
- Los tamaños no se definen en este documento. Ver sección 7.
- Alcance actual: desarrollo de frontend de la vista Cliente. Las demás vistas se incorporan posteriormente.
- Los íconos de las interfaces provienen de Bootstrap Icons (sección 14).

---

## 2. Paleta base

| Color | HEX | Aplicación |
|---|---|---|
| **Azul marino** (primario) | `#000080` | Títulos de pantalla y de tarjeta, borde de tarjetas, texto de inputs, enlaces, texto de botones secundarios, fondo de botones Cancelar/Cerrar, fondo del botón de la página actual en el nav, flechas de paginación, ícono de lápiz, títulos y enlaces del footer |
| **Dorado** (acento) | `#EFBF04` | Fondo de botones principales (CTA), borde de inputs, línea separadora (bajo títulos, header y footer), íconos de campana, mensajes y perfil, punto de "sin leer", ícono de ojo, valores en $, estrellas llenas, punto de día disponible, borde de opción seleccionada, copyright, estados positivos |
| **Dorado oscuro** | `#D39C2F` | Estados en espera, badge "Pendiente" de observaciones, leyenda "Reservada", ícono de Recordatorio |
| **Blanco** | `#FFFFFF` | Fondo de header, footer, tarjetas, modales, formularios y calendario |
| **Gris de página** | `#D3D3D3` | Fondo del cuerpo de todas las páginas y franja de presentación del inicio |
| **Gris placeholder** | `#E6E6E6` | Cajas de imagen vacías (logo, fotos, banner) |
| **Gris ícono placeholder** | `#B3B3B3` | Ícono de imagen (bi-image) dentro de las cajas vacías |
| **Gris secundario** | `#898989` | Subtítulos, etiquetas de formulario, valores de datos secundarios |
| **Gris texto** | `#333333` | Descripciones y datos de contacto del footer, párrafos largos |
| **Gris oscuro** | `#606060` | "No Disponible" (texto y borde), estados negativos, estrellas vacías |
| **Gris punto** | `#AFAFAF` | Punto del día no disponible en el calendario |
| **Verde** | `#008000` | Éxito: "Agregado a la Cotización", "Seleccionado", "Resuelta", "PAGO EXITOSO", "Las contraseñas coinciden", texto del mensaje flotante de éxito |
| **Rojo** | `#FF2C2C` | Errores: mensaje flotante de alerta, errores bajo formularios, "Tu Cotización fue Rechazada", ícono de Actualización |

---

## 3. Tonos de apoyo

| Elemento | Fondo | Borde | Texto |
|---|---|---|---|
| Mensaje flotante de error | `#F5DFDF` | `#FA8181` | `#FF2C2C` |
| Mensaje flotante de éxito | `#DBE8DB` | `#7FBC7F` | `#008000` |
| Estado del pago: Pago completo | `#FDF5DA` | `#EFBF04` | `#EFBF04` |
| Estado del pago: Pago parcial | `#F8F0E0` | `#D39C2F` | `#D39C2F` |
| Estado del pago: Sin pagos registrados | `#EDEDED` | `#898989` | `#898989` |
| Leyenda de calendario: Disponible | `#FDF8E5` | `#EFBF04` | `#EFBF04` |
| Leyenda de calendario: Reservada | `#FBF5EA` | `#D39C2F` | `#D39C2F` |
| Leyenda de calendario: No Disponible | `#EFEFEF` | `#606060` | `#606060` |

Punto de día Reservado en el calendario: `#E9CD97`.

---

## 4. Regla de deshabilitado y solo lectura

- Todo componente deshabilitado o de solo lectura se muestra al **50 % de opacidad**, sin cambiar sus colores base.
- Aplica a: ítems sin stock o no disponibles, botones deshabilitados, días reservados y no disponibles del calendario, y campos de solo lectura (tipo y número de documento en Perfil).
- Un componente deshabilitado no responde a clic.

---

## 5. Colores de estados

Los colores de estado aplican únicamente a etiquetas de estado. El rojo queda reservado para mensajes de error y no se usa en estados.

| Grupo | Color | Estados |
|---|---|---|
| **Positivo / avanzado** | Dorado `#EFBF04` | Confirmada, Confirmado, Aprobada, Aprobado, Finalizada, Finalizado, Pagado completo |
| **En espera / en curso** | Dorado oscuro `#D39C2F` | Pendiente (reserva, cotización y pago), En revisión administrativa, Ajustes solicitados, Reservado, En preparación, En ejecución, Pago parcial |
| **Negativo / terminal** | Gris oscuro `#606060` | Cancelada, Cancelado, Rechazada, Rechazado, Reembolsado |
| **Sin actividad** | Gris `#898989` | Sin pagos registrados |

Cualquier estado no ilustrado en los mockups se asigna al grupo que corresponda por significado.

---

## 6. Tipografía

**Familias**

| Uso | Familia | Respaldo |
|---|---|---|
| Títulos | Playfair Display | Georgia, serif |
| Todo lo demás | Lato | Arial, sans-serif |

- Pesos permitidos: Playfair Display 700; Lato 400 y 700.
- Playfair Display se usa **únicamente en títulos**. Nunca en botones, campos, etiquetas, datos ni textos de navegación.

**Asignación**

| Elemento | Familia | Peso | Color |
|---|---|---|---|
| Título de pantalla | Playfair Display | 700 | `#000080` |
| Título de tarjeta, sección o modal | Playfair Display | 700 | `#000080` |
| Título de columna del footer | Playfair Display | 700 | `#000080` |
| Etiqueta de categoría ("CATEGORIA") | Lato | 700 | `#EFBF04` |
| Subtítulo | Lato | 400 | `#898989` |
| Etiqueta de formulario | Lato | 400 | `#898989` |
| Texto dentro de un input | Lato | 400 | `#000080` |
| Etiqueta de dato ("Fecha:", "Horario:") | Lato | 700 | `#000080` |
| Valor de dato | Lato | 400 | `#898989` |
| Botones y botones del nav | Lato | 700 | Según tipo (sección 9) |
| Valores monetarios ($) | Lato | 700 | `#EFBF04` |
| Badges y etiquetas de estado | Lato | 700 | Según estado (sección 5) |
| Enlaces | Lato | 400 | `#000080` |
| Texto del footer | Lato | 400 | `#333333` |
| Copyright | Lato | 700 | `#EFBF04` |

---

## 7. Tamaños

- Los tamaños de fuente, espaciados, radios de esquina, sombras, medidas de componentes y tamaño de íconos se toman de la plantilla de la primera interfaz grafica entregada al equipo.
- Este documento solo fija el grosor de borde (1 px) y la opacidad de deshabilitado (50 %).

---

## 8. Forma, bordes y sombras

- **Todo componente define un borde explícito de 1 px.** Cuando el borde no debe notarse, usa el mismo color que el fondo del componente. No se usa el borde por defecto del navegador (negro).
- Botones, inputs, botones del nav, badges y mensajes flotantes tienen esquinas totalmente redondeadas.
- Tarjetas y modales tienen esquinas redondeadas y sombra suave.
- Las líneas divisoras (bajo títulos de tarjeta, entre header/cuerpo/footer) son de 1 px en `#EFBF04`.
- Los íconos no llevan borde. El punto de «sin leer» es un elemento independiente superpuesto al ícono y sí define borde explícito.

| Componente | Color de borde |
|---|---|
| Tarjetas, modales | `#000080` |
| Inputs | `#EFBF04` |
| Botón principal | `#EFBF04` |
| Botón secundario | `#000080` |
| Botón oscuro / página actual | `#000080` |
| Botón de confirmación | `#008000` |
| Badge "Pendiente" de observaciones | `#D39C2F` |
| Paginación | `#000080` |
| Celdas del calendario | `#000080` |
| Mensajes flotantes y badges de pago | Ver sección 3 |

---

## 9. Componentes

### Botones

| Tipo | Fondo | Texto | Borde | Ejemplos |
|---|---|---|---|---|
| Principal (CTA) | `#EFBF04` | `#000080` | `#EFBF04` | Registrarse, Guardar cambios, Pagar/Abonar, Siguiente Paso, Empezar a cotizar, Volver, Enviar Mensaje |
| Secundario | `#FFFFFF` | `#000080` | `#000080` | Catálogo, Disponibilidad, Explorar catálogo |
| Oscuro | `#000080` | `#FFFFFF` | `#000080` | Cancelar, Cerrar, Cerrar Sesión (Perfil) |
| Página actual (nav) | `#000080` | `#FFFFFF` | `#000080` | Botón activo del nav |
| Confirmación | `#008000` | `#FFFFFF` | `#008000` | Agregado a la Cotización, Seleccionado |
| Badge Pendiente (observaciones) | `#D39C2F` | `#FFFFFF` | `#D39C2F` | Observaciones |

- Hover del botón principal: fondo `#D39C2F`.
- Foco: anillo `#000080`.
- Deshabilitado: ver sección 4.

### Inputs
- Fondo blanco, borde `#EFBF04`, texto `#000080`.
- Etiqueta encima en `#898989`.
- Íconos de los campos: ver sección 14.
- Mensaje de error debajo en `#FF2C2C`; de confirmación en `#008000`.
- Campos de solo lectura: ver sección 4.

### Tarjetas y modales
- Fondo blanco, borde `#000080`, sombra suave.
- Línea divisora `#EFBF04` bajo el título.
- Los modales flotantes (pago, comprobante, nuevo mensaje, cierre de sesión) usan la misma regla y no llevan fondo de página propio.

### Mensajes
- **Flotantes:** forma de píldora, centrados en la parte superior, con los colores de error o éxito de la sección 3.
- **Bajo formulario:** texto pequeño debajo del campo afectado, en rojo (error) o verde (confirmación).

### Calendario
- Contenedor blanco con borde `#000080`; celdas con borde `#000080`.
- Disponible: punto `#EFBF04`, número `#000080`.
- Reservada: punto `#E9CD97`, número al 50 %.
- No disponible: punto `#AFAFAF`, número al 50 %.
- Seleccionado: borde dorado en la celda y etiqueta "✓ Seleccionado" en verde.
- Leyenda: píldoras de la sección 3.
- Las versiones de consulta libre y de cotización comparten estilos; la de consulta no incluye selección, hora ni botón de avance.

### Catálogo
- Badge "Disponible": dorado.
- "Sin Stock Disponible": dorado al 50 %.
- "No Disponible": gris `#606060`, con la píldora "EN MANTENIMIENTO" en azul marino cuando aplique.
- La tarjeta de un ítem no disponible se muestra al 50 %.
- El detalle de ítem es solo de consulta y nunca lleva botón de selección.

### Calificación (estrellas)
- Íconos y colores: ver sección 14.

### Paginación
- Círculos blancos con borde y flecha `#000080`.

### Notificaciones
- Íconos por tipo: ver sección 14.
- Indicador de no leída: dorado oscuro; leída: verde.

### Íconos
- Ver sección 14.

---

## 10. Header y footer

### Header
- Fondo blanco, con línea dorada de 1 px en el borde inferior.
- Logo a la izquierda; al hacer clic lleva a la página de inicio.
- Los botones de navegación usan el estilo Secundario; el de la página actual usa el estilo Página actual.
- Los íconos del header (campana, mensajes y perfil) siguen la sección 14.

**Sin sesión iniciada**

| Orden | Elemento | Estilo |
|---|---|---|
| 1 | Catálogo | Secundario |
| 2 | Disponibilidad | Secundario |
| 3 | Iniciar Sesión | Secundario |
| 4 | Registrarse | Principal (CTA) |

No incluye campana, mensajes ni perfil. "Cotizar" no va en el nav.

**Con sesión iniciada**

| Orden | Elemento | Destino |
|---|---|---|
| 1 | Catálogo | Catálogo General |
| 2 | Disponibilidad | Consultar Disponibilidad |
| 3 | Mis Cotizaciones | Listado de cotizaciones (incluye "+ Nueva Cotización") |
| 4 | Mis Reservas | Listado de reservas |
| 5 | Mis Pagos | Resumen de pagos por evento |
| 6 | Campana | Notificaciones y Recordatorios |
| 7 | Mensajes | Comunicación con la Empresa |
| 8 | Perfil | Mi Perfil (datos, seguridad y cierre de sesión) |

### Footer
- Fondo blanco, con línea dorada de 1 px en el borde superior.
- Tres columnas y una línea inferior:
  1. **Marca:** "Elegancia en Eventos" y descripción breve.
  2. **Enlaces rápidos:** cuatro enlaces en azul marino (ver abajo).
  3. **Contacto:** ubicación (Bogotá D.C.), teléfono y correo; los datos reales los define la empresa.
  4. **Línea inferior:** divisor y "© 2026 Elegancia en Eventos. Todos los derechos reservados."
- Títulos de columna en azul marino, enlaces en azul marino, textos en `#333333`, copyright en dorado.

| Estado de sesión | Enlaces rápidos |
|---|---|
| Sin sesión | Catálogo, Disponibilidad, Iniciar Sesión, Registrarse |
| Con sesión | Catálogo, Disponibilidad, Mis Reservas, Mi Perfil |

- El footer no incluye íconos de redes sociales (su integración está fuera del alcance del sistema).
- El footer no incluye opciones de otros roles.

---

## 11. Página de inicio

- Misma página para todos los usuarios; solo cambia el nav del header.
- Franja de presentación sobre `#D3D3D3`, con línea dorada de 1 px arriba y abajo: imagen, descripción, y los botones "Empezar a cotizar" (Principal) y "Explorar catálogo" (Secundario).
- Comportamiento de "Empezar a cotizar": con cuenta, lleva al Paso 1 del asistente de cotización; sin cuenta, lleva al Registro.

---

## 12. Responsive

Todas las interfaces se adaptan a escritorio, tablet y móvil, conforme a la sección 3.1.1 del Estándar y a los requisitos de portabilidad móvil (RF-DFH-005, RNF-COT-007, RNF-PAG-006, RNF-SEV-007). Colores, tipografía, bordes y componentes son los mismos en todos los tamaños. Los puntos de quiebre son los de Bootstrap (sección 15); las medidas se toman de la plantilla de la primera interfaz grafica y del mockup.

| Elemento | Comportamiento en pantallas pequeñas |
|---|---|
| **Header** | Logo a la izquierda. Los botones de navegación se agrupan en un menú desplegable con ícono de menú (bi-list). Con sesión, los íconos de campana, mensajes y perfil permanecen visibles. Sin sesión, "Registrarse" permanece visible |
| **Cuerpo** | Las cuadrículas de tarjetas pasan de varias columnas a una sola columna apilada |
| **Formularios** | Una sola columna; los campos ocupan el ancho disponible |
| **Botones** | Los botones principales de tarjetas y modales ocupan el ancho completo |
| **Modales** | Ocupan casi todo el ancho de la pantalla, con márgenes |
| **Paginación** | Se mantiene; el límite de elementos por página puede reducirse |
| **Calendario** | Conserva sus 7 columnas con celdas compactas; la leyenda y el selector de hora se ubican debajo |
| **Perfil** | El menú lateral (Configuración y Tus Apartados) se ubica arriba de la tarjeta de contenido |
| **Detalle de ítem** | Imagen principal arriba y miniaturas debajo |
| **Página de inicio** | La imagen y el texto de la franja se apilan, con la imagen arriba |
| **Footer** | Las tres columnas se apilan; el copyright permanece centrado |
| **Imágenes** | Se ajustan al ancho de su contenedor sin deformarse |
| **Áreas táctiles** | Botones e inputs con tamaño suficiente para uso táctil |

- Ninguna página genera desplazamiento horizontal.

---

## 13. Contraste de color (referencia)

| Combinación | Contraste |
|---|---|
| Azul marino sobre blanco | 16:1 |
| Azul marino sobre gris de página | 10.7:1 |
| Azul marino sobre dorado | 9.2:1 |
| `#333333` sobre blanco | 12.6:1 |
| Verde sobre blanco | 5.1:1 |
| Gris `#606060` sobre blanco | 6.3:1 |
| Gris `#898989` sobre blanco | 3.5:1 |
| Gris `#898989` sobre gris de página | 2.3:1 |
| Dorado oscuro sobre blanco | 2.5:1 |
| Dorado sobre blanco | 1.7:1 |
| Dorado sobre gris de página | 1.2:1 |

## 14. Íconos

### Reglas

- La única librería de íconos es **Bootstrap Icons**. No se mezclan otras librerías, emojis ni caracteres de texto usados como ícono (✓ ← → + ● ^).
- Versión: Bootstrap Icons 1.13.2 (versión fija). Se incorpora de forma local en el proyecto, sin depender de CDN.
- Estilo: variante de contorno por defecto. La variante `-fill` se usa solo donde la tabla lo indica.
- Color: el ícono hereda el color (`currentColor`) del elemento que lo contiene. Se asigna el color indicado en la tabla; no se usan colores propios.
- Tamaño: se toma de la plantilla de mockup (sección 7).
- Un ícono dentro de un componente deshabilitado o de solo lectura sigue la regla del 50 % de opacidad (sección 4).
- Los íconos no llevan borde. El punto de «sin leer» es un elemento independiente con borde explícito (sección 8).
- Accesibilidad:
  - Un ícono decorativo junto a un texto lleva `aria-hidden="true"`.
  - Un botón que contiene solo un ícono (campana, mensajes, perfil, menú, mostrar/ocultar contraseña) tiene nombre accesible (`aria-label`).
  - El significado de un estado nunca se transmite solo con el color o el ícono; siempre lo acompaña un texto.

### Catálogo de íconos

| Uso | Ícono | Color | Notas |
|---|---|---|---|
| Notificaciones (header) | `bi-bell` | `#EFBF04` | Punto de «sin leer» aparte |
| Mensajes (header) | `bi-chat-square` | `#EFBF04` | Punto de «sin leer» aparte |
| Perfil (header) | `bi-person-circle` | `#EFBF04` | Sin punto |
| Abrir menú (responsive) | `bi-list` | `#000080` | Cerrar: `bi-x-lg` |
| Mostrar contraseña | `bi-eye` | `#EFBF04` | |
| Ocultar contraseña | `bi-eye-slash` | `#EFBF04` | Estado inicial: contraseña oculta |
| Editar campo | `bi-pencil-square` | `#000080` | |
| Selector de fecha | `bi-calendar3` | `#000080` | |
| Adjuntar archivo | `bi-paperclip` | `#000080` | |
| Volver / Paso Anterior | `bi-arrow-left` | Color del texto del botón | |
| Siguiente / Ver más | `bi-arrow-right` | Color del texto del botón | |
| Agregar | `bi-plus-lg` | Color del texto del botón | |
| Confirmación (Agregado, Seleccionado, Resuelta, leída, Enviar Cotización, Cotizar) | `bi-check-lg` | Color del texto del elemento | |
| Pago exitoso | `bi-check-lg` | `#008000` | |
| Paginación | `bi-chevron-left` / `bi-chevron-right` | `#000080` | |
| Expandir / contraer (Cocineros Asociados) | `bi-chevron-down` / `bi-chevron-up` | `#000080` | |
| Punto de estado (Disponible, Enviado, Respondido) | `bi-circle-fill` | Color del estado (sección 5) | |
| Estado «Leído» (mensajes) | `bi-clock-history` | Color de la insignia | |
| Calificación | `bi-star-fill` | Llena `#EFBF04`; vacía `#606060` | Ambas usan la variante `-fill` |
| Personal (tarjeta) | `bi-person-circle` | `#EFBF04` | |
| Notificación tipo «Actualización» | `bi-megaphone` | `#FF2C2C` | |
| Notificación tipo «Recordatorio» | `bi-calendar-event` | `#D39C2F` | |
| Imagen vacía (placeholder) | `bi-image` | `#B3B3B3` | Sobre fondo `#E6E6E6` | |

## 15. Bootstrap y organización de estilos

### Tecnologías

- Frontend en HTML, CSS y JavaScript con **Bootstrap 5.3.8** (CSS y JS) y **Bootstrap Icons 1.13.2** (sección 14).
- No se utiliza React en esta fase.
- Todos los recursos se incorporan de forma local, sin CDN: Bootstrap, Bootstrap Icons y las fuentes Playfair Display y Lato (mediante `@font-face`, solo con los pesos de la sección 6).
- Se utiliza `bootstrap.bundle.min.js`, que incluye lo necesario para modales, menús y componentes desplegables. No se agregan jQuery ni otras librerías de interfaz.
- Los archivos de Bootstrap no se modifican.
- La carpeta `fonts/` de Bootstrap Icons se conserva junto a su archivo CSS, porque las rutas relativas del CSS dependen de ella.

### Estructura y orden de carga

```
css/
  vendor/
    bootstrap.min.css
    bootstrap-icons.min.css      (con su carpeta fonts/ al lado)
  tema.css                       (plantilla)
  [interfaz].css                 (uno por interfaz)
js/
  vendor/bootstrap.bundle.min.js
fonts/                           (Playfair Display y Lato)
```

Orden de carga en cada página:

1. `bootstrap.min.css`
2. `bootstrap-icons.min.css`
3. `tema.css`
4. El archivo CSS de la interfaz

El script `bootstrap.bundle.min.js` se carga al final del `body`.

### Archivo de tema (`tema.css`)

El archivo de tema es el único lugar donde se definen los valores de esta plantilla.

**Contenido exclusivo del tema:**

- Variables de color (secciones 2 y 3), con el prefijo `--se-`.
- Tipografía (sección 6).
- Fondo de página y regla de bordes (sección 8).
- Header y footer (sección 10).
- Botones, inputs, tarjetas y modales (sección 9).
- Mensajes flotantes y mensajes bajo formulario.
- Etiquetas de estado (sección 5).
- Paginación.
- Color de los íconos y regla de deshabilitado (secciones 4 y 14).

**Reglas de escritura:**

- Cada color se define una sola vez como variable del tema y se asigna a la variable de Bootstrap que corresponda.
- Cuando Bootstrap expone una variable (`--bs-*`) para un valor, se asigna esa variable y no se redeclara la propiedad.
- Cuando Bootstrap no la expone, se declara únicamente la propiedad necesaria, una sola vez, en `tema.css`.
- Las variantes de componentes de la sección 9 se definen como clases del tema (por ejemplo `btn-principal`, `btn-secundario`, `btn-oscuro`).

### Archivos de interfaz

- Cada interfaz tiene su propio archivo, con únicamente lo que le es propio: composición de la pantalla y componentes específicos (calendario, catálogo, notificaciones, mensajería, perfil, página de inicio).
- No se repite ningún valor ya definido en el tema (colores, tipografía, bordes, sombras). Se usan las variables del tema.
- Toda clase propia lleva el prefijo de su interfaz (por ejemplo `pagos-`, `reservas-`, `cotizacion-`), de modo que los archivos puedan unirse en uno solo sin conflictos.
- Un componente que usan varias interfaces y no está en el tema (por ejemplo el calendario) tiene su propio archivo y su propio prefijo.
- Los selectores son únicamente por clase. No se usan `id`, `!important`, reglas sobre etiquetas globales (`body`, `h1`, `button`, etc.) ni estilos en línea (`style=`).
- Los espaciados, alineaciones y la distribución se resuelven en el HTML con las utilidades y la grilla de Bootstrap, sin crear clases nuevas.

### Componentes de Bootstrap utilizados

| Elemento de la plantilla | Componente de Bootstrap |
|---|---|
| Botones | `.btn` |
| Campos y listas desplegables | `.form-control`, `.form-select` |
| Mensajes bajo formulario | `.invalid-feedback`, `.valid-feedback` |
| Tarjetas | `.card` |
| Modales flotantes (pago, comprobante, nuevo mensaje, cierre de sesión) | `.modal` |
| Mensajes flotantes | `.toast` |
| Menú del header en pantallas pequeñas | `.navbar` con `.collapse` u `.offcanvas` |
| Paginación | `.pagination` |
| Etiquetas de estado | `.badge` |
| Expandir y contraer (Cocineros Asociados) | `.collapse` |
| Distribución de la página | `.container`, `.row`, `.col-*` |

### Puntos de quiebre

Se utilizan los puntos de quiebre de Bootstrap: `sm` 576 px, `md` 768 px, `lg` 992 px, `xl` 1200 px y `xxl` 1400 px.