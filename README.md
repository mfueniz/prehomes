# Prehomes · Universidad de los Andes

Páginas de entrada (prehomes) para campañas de admisión. Cada página es un HTML
independiente y todas comparten la misma hoja de estilos y el mismo script.

```
prehomes/
├── admision-2027.html
├── proceso-de-matricula.html
├── proceso-de-postulacion.html
├── semana-del-postulante.html
└── assets/
    ├── css/prehome.css   ← estilos compartidos
    └── js/prehome.js     ← efecto de entrada (barrido + desvanecido)
```

Los logos y fondos se cargan desde `www.uandes.cl/wp-content/uploads/` y la
tipografía (DM Sans) desde Google Fonts.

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

## Enlaces

Las prehomes se muestran como popup (dentro de un iframe), así que cada enlace
indica dónde abrir:

| Enlace                    | Destino                                                  | Abre en                                    |
| ------------------------- | -------------------------------------------------------- | ------------------------------------------ |
| Logo, `uandes.cl` y la X  | `https://www.uandes.cl/?source=%E2%80%9Dcerrar%E2%80%9D` | la misma ventana (`target="_top"`)          |
| admisión                  | `https://admision.uandes.cl/`                            | pestaña nueva (`target="_blank"`)           |
| postgrados                | `https://postgrados.uandes.cl/`                          | pestaña nueva (`target="_blank"`)           |

`target="_top"` hace que el enlace abra en la página completa y no dentro del
popup. Todos los enlaces llevan además `utm_source=prehome` para Analytics.

Al agregar un enlace nuevo:

- A `www.uandes.cl`: `target="_top"`.
- A otro sitio: `target="_blank" rel="noopener"` y la clase
  `prehome__nav-link--external` si debe mostrar la flecha ↗.
- Siempre con `?utm_source=prehome` (o `&amp;utm_source=prehome` si la URL ya
  tiene parámetros).

### Temas de color

| Zona              | Modificadores                                        |
| ----------------- | ---------------------------------------------------- |
| Columna lateral   | `prehome__aside--rojo`, `--azul`, `--beige`          |
| Contenido (fondo) | `prehome__main--rojo`, `--blanco`, `--azul`          |

Se pueden combinar libremente. Con `prehome__aside--beige` se usa el logo azul;
con los demás, el logo blanco. La X toma sola el color que contrasta con el
fondo del contenido.

### Efecto de entrada

Cualquier elemento con `data-reveal` entra con un barrido y desvanecido. Dentro
de cada `data-reveal-group` los elementos entran en orden, uno tras otro. Si el
sistema pide reducir el movimiento, o si el JavaScript no carga, el contenido se
muestra sin animación.

## Adaptación a pantallas

- **Escritorio y tablets en horizontal:** se replica el diseño de 1920 × 1080 y
  todo escala en proporción. En ventanas bajas también se reduce para que quepa.
- **Pantallas más anchas que 1920 px:** el contenido queda centrado con su
  tamaño original y los fondos siguen hasta los bordes.
- **Móviles y tablets en vertical:** el logo y los enlaces pasan a una franja
  superior y el contenido ocupa el resto de la pantalla.

## Pendientes

Los botones del contenido están como `#` hasta tener las URL definitivas
(marcados con `<!-- Pendiente -->` en el HTML). Mientras tanto no llevan
`target`: con `target="_top"`, un `#` cargaría el propio HTML del popup en la
página completa. Al poner cada URL, agregar `target` y `utm_source` según la
sección Enlaces.
