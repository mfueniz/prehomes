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
  </main>
</div>
```

### Temas de color

| Zona              | Modificadores                                        |
| ----------------- | ---------------------------------------------------- |
| Columna lateral   | `prehome__aside--rojo`, `--azul`, `--beige`          |
| Contenido (fondo) | `prehome__main--rojo`, `--blanco`, `--azul`          |

Se pueden combinar libremente. Con `prehome__aside--beige` se usa el logo azul;
con los demás, el logo blanco.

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

Estos enlaces están como `#` hasta tener la URL definitiva (marcados con un
comentario `<!-- Pendiente -->` en el HTML):

- «Revisa tus resultados» (matrícula y postulación)
- «Simula con tus puntajes PAES» (semana del postulante)
