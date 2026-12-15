# Prehomes · Universidad de los Andes

Páginas de entrada (prehomes) para campañas de admisión. Cada página es un HTML
independiente y todas comparten la misma hoja de estilos y el mismo script.

```
prehomes/
├── admision-2027.html
├── semana-del-postulante.html
├── proceso-de-postulacion.html   ← «Resultados de selección»
├── proceso-de-matricula.html
├── listas-de-espera.html
├── repostulacion.html
└── assets/
    ├── css/prehome.css   ← estilos compartidos
    ├── js/prehome.js     ← efecto de entrada (barrido + desvanecido)
    └── img/              ← fondos SVG (rojo, blanco y azul)
```

Hay que subir la carpeta completa, manteniendo la estructura: los HTML cargan
`assets/` con rutas relativas. Los logos y la X se cargan desde
`www.uandes.cl/wp-content/uploads/`, y la tipografía (DM Sans), desde Google
Fonts.

| Página                    | Columna lateral | Contenido | Botones |
| ------------------------- | --------------- | --------- | ------- |
| Admisión 2027             | rojo            | rojo      | 1       |
| Semana del postulante     | azul            | azul      | 2       |
| Resultados de selección   | beige           | blanco    | 2       |
| Proceso de matrícula      | azul            | blanco    | 2       |
| Listas de espera          | rojo            | rojo      | 2       |
| Repostulación             | beige           | blanco    | 3       |

## Estructura de una página

```html
<div class="prehome">
  <header class="prehome__aside prehome__aside--azul" data-reveal-group>
    <a class="prehome__logo">…</a>
    <nav class="prehome__nav">…</nav>
  </header>

  <main class="prehome__main prehome__main--blanco" data-reveal-group>
    <h1 class="prehome__title"><span>Línea 1</span> <span>Línea 2</span></h1>
    <p class="prehome__text">…</p>
    <div class="prehome__actions">
      <a class="prehome__button">Botón principal</a>
      <a class="prehome__button prehome__button--outline">Botón secundario</a>
    </div>
    <a class="prehome__close" aria-label="Cerrar"></a>
  </main>
</div>
```

Con tres botones, `prehome__actions--grid` los ordena en dos columnas en
escritorio para que todo quepa en una pantalla. En móviles siguen apilados.

## Enlaces

Las prehomes se muestran como popup (dentro de un iframe), así que cada enlace
indica dónde abrir:

| Enlace                    | Destino                                                  | Abre en                                    |
| ------------------------- | -------------------------------------------------------- | ------------------------------------------ |
| Logo, `uandes.cl` y la X  | `https://www.uandes.cl/?source=%E2%80%9Dcerrar%E2%80%9D` | la misma ventana (`target="_top"`)          |
| admisión                  | `https://admision.uandes.cl/`                            | pestaña nueva (`target="_blank"`)           |
| postgrados                | `https://postgrados.uandes.cl/`                          | pestaña nueva (`target="_blank"`)           |
| Botones del contenido     | ver tabla siguiente                                      | pestaña nueva (`target="_blank"`)           |

Cada botón lleva siempre al mismo destino, en cualquier página donde aparezca:

| Botón                     | Destino                                                  |
| ------------------------- | -------------------------------------------------------- |
| Ir a la web de admisión   | `https://admision.uandes.cl/`                            |
| Revisa tus resultados     | `https://webapp.uandes.cl/convocados/`                   |
| ¿Cómo me matriculo?       | `https://admision.uandes.cl/matricula-2027`              |
| Lista de espera           | `https://admision.uandes.cl/matricula-2027/lista-de-espera` |
| Repostulación             | `https://admision.uandes.cl/matricula-2027/repostulacion` |

`target="_top"` hace que el enlace abra en la página completa y no dentro del
popup. Todos los enlaces llevan además `utm_source=prehome` para Analytics,
menos los de cierre (logo, `uandes.cl` y la X), que ya se miden con
`source="cerrar"`.

Al agregar un enlace nuevo:

- A `www.uandes.cl`: `target="_top"`.
- A otro sitio: `target="_blank" rel="noopener"` y la clase
  `prehome__nav-link--external` si debe mostrar la flecha ↗.
- Con `?utm_source=prehome` (o `&amp;utm_source=prehome` si la URL ya tiene
  parámetros), salvo los enlaces de cierre.

### Temas de color

| Zona              | Modificadores                                        |
| ----------------- | ---------------------------------------------------- |
| Columna lateral   | `prehome__aside--rojo`, `--azul`, `--beige`          |
| Contenido (fondo) | `prehome__main--rojo`, `--blanco`, `--azul`          |

Se pueden combinar libremente. Con `prehome__aside--beige` se usa el logo azul;
con los demás, el logo blanco. La X y el fondo SVG los elige el tema del
contenido.

### Efecto de entrada

Cualquier elemento con `data-reveal` entra con un barrido y desvanecido. Dentro
de cada `data-reveal-group` los elementos entran en orden, uno tras otro. Si el
sistema pide reducir el movimiento, o si el JavaScript no carga, el contenido se
muestra sin animación.

## Adaptación a pantallas

- **Escritorio y tablets en horizontal:** se replica el diseño de 1920 × 1080 y
  todo escala en proporción. En ventanas bajas también se reduce para que quepa.
  El contenido va anclado abajo: el borde inferior del último botón queda en la
  línea de base de «postgrados», el último enlace del menú lateral.
- **Pantallas más anchas que 1920 px:** el contenido queda centrado con su
  tamaño original y los fondos siguen hasta los bordes.
- **Móviles y tablets en vertical:** el logo y los enlaces pasan a una franja
  superior y el contenido ocupa el resto de la pantalla.

## Pendientes

Los botones de `semana-del-postulante.html` («Simula con tus puntajes PAES» y
«Obtener asesoría») siguen como `#` hasta tener las URL definitivas (marcados
con `<!-- Pendiente -->` en el HTML). Mientras tanto no llevan `target`: con
`target="_top"`, un `#` cargaría el propio HTML del popup en la página
completa. Al poner cada URL, agregar `target` y `utm_source` según la sección
Enlaces.
