# Guía de Cambios — Header / Navbar

Este documento detalla todos los cambios estéticos realizados en el header (navbar) del sitio **Grow Educativa**. No se modificó ninguna funcionalidad ni la estructura HTML — solo el CSS visual.

Todos los cambios se hacen en el archivo **`style.css`**.

---

## Resumen de cambios

| Elemento | Antes | Después |
|---|---|---|
| Fondo del navbar | Blanco liso (`rgba(255,255,255,0.98)`) | Degradado sutil con efecto blur (desenfoque) |
| Sombra del navbar | Sombra genérica gris | Sombra con tono del color principal (#4b006e) |
| Logo (ícono) | SVG plano del color principal | Ícono dentro de un contenedor con degradado, bordes redondeados y sombra |
| Logo (texto) | `1.5rem` sin espaciado de letras | `1.4rem` con `letter-spacing: -0.02em` (más compacto y moderno) |
| Menú de navegación | Links sueltos con separación | Links dentro de una "píldora" con fondo tenue y bordes redondeados |
| Link activo | Subrayado animado (barra inferior) | Fondo con degradado del color principal + sombra |
| Link hover | Solo cambio de color | Cambio de color + fondo tenue |
| Botón hamburguesa | Sin fondo | Fondo sutil redondeado + hover |
| Menú móvil | Fondo blanco liso, sin bordes | Fondo con blur, bordes redondeados inferiores, sombra con tono principal |
| Línea inferior decorativa | No existía | Línea del color principal visible al inicio que **se desvanece** al hacer scroll |

---

## Cambio 1 — Fondo del navbar (`.navbar`)

### Código anterior

```css
.navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    background-color: rgba(255, 255, 255, 0.98);
    box-shadow: var(--shadow-sm);
    z-index: 1000;
    transition: var(--transition-base);
}
```

### Código nuevo

```css
.navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    background: linear-gradient(135deg, rgba(75, 0, 110, 0.03) 0%, rgba(255, 255, 255, 0.95) 50%, rgba(75, 0, 110, 0.03) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(75, 0, 110, 0.08);
    z-index: 1000;
    transition: var(--transition-base);
}
```

### Qué cambió

- `background-color` → `background` con un degradado de 135° que va de un tono muy sutil del color principal a blanco y vuelve al tono sutil. Da profundidad sin perder el aspecto limpio.
- Se agregó `backdrop-filter: blur(12px)` (con prefijo `-webkit-` para Safari). Esto crea el efecto de "cristal esmerilado" (glassmorphism) suave.
- `box-shadow` ahora usa una sombra de 1px con el tono del color principal en lugar de la sombra gris genérica.

---

## Cambio 2 — Estado "scrolled" del navbar (`.navbar.scrolled`)

### Código anterior

```css
.navbar.scrolled { box-shadow: var(--shadow-md); }
```

### Código nuevo

```css
.navbar.scrolled {
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 2px 20px rgba(75, 0, 110, 0.08);
}
```

### Qué cambió

- Al hacer scroll, el fondo pasa a un blanco con 92% de opacidad (sigue permitiendo ver el blur).
- El blur aumenta a 16px para más definición.
- La sombra usa el tono del color principal (`rgba(75, 0, 110, 0.08)`).

---

## Cambio 3 — Línea inferior decorativa (`.navbar::after` y `.navbar.scrolled::after`)

### Código anterior

No existía.

### Código nuevo

```css
.navbar::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
    opacity: 0.4;
    transition: opacity var(--transition-base);
}

.navbar.scrolled::after { opacity: 0; }
```

### Qué cambió

- **Nuevo**: se agrega un pseudo-elemento `::after` que dibuja una línea horizontal de 2px en la base del navbar. La línea es un degradado que va de transparente al color principal y vuelve a transparente, con 40% de opacidad.
- **La línea está visible desde el inicio** (cuando la página está arriba del todo).
- **Al hacer scroll, la línea se desvanece** gradualmente hasta desaparecer (`opacity: 0`). Esto se logra con la clase `.scrolled` que el JavaScript agrega cuando el usuario baja más de 50px.
- La transición de opacidad usa `var(--transition-base)` (300ms) para que el desvanecimiento sea suave.

> **Nota**: el JavaScript NO se modifica. La clase `.scrolled` ya se agrega y quita automáticamente según la posición del scroll (ver `main.js`, función `window.addEventListener('scroll', ...)`).

---

## Cambio 4 — Logo (`.logo` y `.logo-icon`)

### Código anterior

```css
.logo {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    text-decoration: none;
    color: var(--color-primary);
    font-weight: 700;
    font-size: 1.5rem;
    transition: var(--transition-fast);
}

.logo:hover { transform: scale(1.02); }

.logo-icon { width: 32px; height: 32px; }
```

### Código nuevo

```css
.logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--color-primary);
    font-weight: 700;
    font-size: 1.4rem;
    transition: var(--transition-fast);
    letter-spacing: -0.02em;
}

.logo:hover { transform: scale(1.02); }

.logo-icon {
    width: 36px; height: 36px;
    padding: 6px;
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
    border-radius: 10px;
    stroke: var(--color-white);
    box-shadow: 0 4px 12px rgba(75, 0, 110, 0.25);
    transition: var(--transition-base);
}

.logo:hover .logo-icon {
    transform: rotate(-5deg);
    box-shadow: 0 6px 16px rgba(75, 0, 110, 0.35);
}
```

### Qué cambió

- **Texto del logo**: el tamaño baja de `1.5rem` a `1.4rem` y se agrega `letter-spacing: -0.02em` para que las letras estén más juntas (look más moderno y compacto). El `gap` entre ícono y texto pasa de `var(--spacing-xs)` a `10px` fijo.
- **Ícono del logo**: antes era un SVG plano de 32x32. Ahora es un contenedor de 36x36 con:
  - `padding: 6px` para que el SVG tenga aire dentro del contenedor.
  - `background` con degradado del color principal al color principal claro.
  - `border-radius: 10px` para bordes redondeados.
  - `stroke: var(--color-white)` para que el SVG se vea blanco sobre el fondo de color.
  - `box-shadow` con tono del color principal.
- **Hover del ícono**: al pasar el mouse por el logo, el ícono gira `-5deg` (ligera rotación) y la sombra se intensifica.

---

## Cambio 5 — Menú de navegación (`.nav-menu`)

### Código anterior

```css
.nav-menu {
    display: flex;
    list-style: none;
    gap: var(--spacing-sm);
}
```

### Código nuevo

```css
.nav-menu {
    display: flex;
    list-style: none;
    gap: 4px;
    background-color: rgba(75, 0, 110, 0.04);
    padding: 4px;
    border-radius: var(--radius-xl);
}
```

### Qué cambió

- El `gap` entre links pasa de `var(--spacing-sm)` (1rem) a `4px` (más juntos).
- Se agrega un `background-color` con un tono muy sutil (4% de opacidad) del color principal.
- Se agrega `padding: 4px` para que los links no toquen los bordes.
- Se agrega `border-radius: var(--radius-xl)` (20px) para que toda la barra de links se vea como una "píldora" redondeada.

---

## Cambio 6 — Links de navegación (`.nav-link`)

### Código anterior

```css
.nav-link {
    text-decoration: none;
    color: var(--color-gray-700);
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--radius-md);
    transition: var(--transition-fast);
    font-weight: 500;
    position: relative;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%;
    width: 0; height: 2px;
    background-color: var(--color-primary);
    transition: var(--transition-fast);
    transform: translateX(-50%);
}

.nav-link:hover, .nav-link.active { color: var(--color-primary); }

.nav-link:hover::after, .nav-link.active::after { width: 80%; }
```

### Código nuevo

```css
.nav-link {
    text-decoration: none;
    color: var(--color-gray-600);
    padding: 8px 18px;
    border-radius: var(--radius-lg);
    transition: var(--transition-base);
    font-weight: 500;
    font-size: 0.95rem;
    position: relative;
    display: inline-block;
}

.nav-link:hover {
    color: var(--color-primary);
    background-color: rgba(75, 0, 110, 0.06);
}

.nav-link.active {
    color: var(--color-white);
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
    box-shadow: 0 2px 8px rgba(75, 0, 110, 0.3);
}

.nav-link::after { display: none; }
```

### Qué cambió

- **Color base**: pasa de `--color-gray-700` a `--color-gray-600` (un tono más suave).
- **Padding**: pasa de `var(--spacing-xs) var(--spacing-sm)` a `8px 18px` (valores fijos para mejor control).
- **Border-radius**: pasa de `--radius-md` (8px) a `--radius-lg` (12px) para bordes más redondeados.
- **Transición**: pasa de `--transition-fast` (150ms) a `--transition-base` (300ms) para una animación más suave.
- **Tamaño de fuente**: se agrega `font-size: 0.95rem` para un look ligeramente más compacto.
- **Hover**: ahora cambia el color al principal **y** agrega un fondo tenue (`rgba(75, 0, 110, 0.06)`). Antes solo cambiaba el color.
- **Link activo**: antes solo cambiaba el color y mostraba una barra inferior. Ahora tiene fondo con degradado del color principal, texto blanco y sombra. El look es de una "píldora activa" seleccionada.
- **Subrayado animado (`::after`)**: se elimina por completo (`display: none`). El indicador visual ahora es el fondo del link, no la barra inferior.

---

## Cambio 7 — Botón hamburguesa (`.menu-toggle`)

### Código anterior

```css
.menu-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: var(--spacing-xs);
}
```

### Código nuevo

```css
.menu-toggle {
    display: none;
    background: rgba(75, 0, 110, 0.06);
    border: none;
    cursor: pointer;
    padding: 10px;
    border-radius: var(--radius-md);
    transition: var(--transition-fast);
}

.menu-toggle:hover { background-color: rgba(75, 0, 110, 0.1); }
```

### Qué cambió

- El `background` pasa de `none` a un tono sutil del color principal (6% opacidad).
- El `padding` pasa de `var(--spacing-xs)` a `10px` fijo.
- Se agrega `border-radius: var(--radius-md)` (8px) para que el botón tenga bordes redondeados.
- Se agrega `transition` para suavizar el hover.
- **Nuevo**: estado `hover` que intensifica el fondo a 10% de opacidad.

---

## Cambio 8 — Líneas del hamburguesa (`.hamburger`)

### Código anterior

```css
.hamburger {
    display: block;
    width: 24px; height: 2px;
    background-color: var(--color-primary);
    position: relative;
    transition: var(--transition-fast);
}

.hamburger::before, .hamburger::after {
    content: '';
    position: absolute;
    width: 24px; height: 2px;
    background-color: var(--color-primary);
    transition: var(--transition-fast);
}
```

### Código nuevo

```css
.hamburger {
    display: block;
    width: 22px; height: 2px;
    background-color: var(--color-primary);
    position: relative;
    transition: var(--transition-fast);
}

.hamburger::before, .hamburger::after {
    content: '';
    position: absolute;
    width: 22px; height: 2px;
    background-color: var(--color-primary);
    transition: var(--transition-fast);
}
```

### Qué cambió

- El ancho de las líneas pasa de `24px` a `22px` (ligeramente más chico para coincidir con el nuevo padding del botón).
- Todo lo demás del hamburger se mantiene igual (las animaciones de rotación al abrir el menú no cambiaron).

---

## Cambio 9 — Menú móvil responsive (`@media max-width: 768px`)

### Código anterior

```css
@media (max-width: 768px) {
    .menu-toggle { display: block; }
    .nav-menu {
        position: fixed;
        top: 64px; left: 0; right: 0;
        background-color: var(--color-white);
        flex-direction: column;
        padding: var(--spacing-md);
        box-shadow: var(--shadow-lg);
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: var(--transition-base);
    }
    .nav-menu.active {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
    }
    .nav-link {
        display: block;
        padding: var(--spacing-sm);
        text-align: center;
    }
    .nav-link::after { display: none; }
    ...
}
```

### Código nuevo

```css
@media (max-width: 768px) {
    .menu-toggle { display: block; }
    .nav-menu {
        position: fixed;
        top: 64px; left: 0; right: 0;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        flex-direction: column;
        padding: var(--spacing-md);
        box-shadow: 0 4px 20px rgba(75, 0, 110, 0.1);
        border-radius: 0 0 var(--radius-lg) var(--radius-lg);
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: var(--transition-base);
        gap: 4px;
    }
    .nav-menu.active {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
    }
    .nav-link {
        display: block;
        padding: 12px var(--spacing-md);
        text-align: center;
        border-radius: var(--radius-md);
        font-size: 1rem;
    }
    .nav-link.active {
        background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
        color: var(--color-white);
    }
    .nav-link::after { display: none; }
    ...
}
```

### Qué cambió

- **Fondo**: pasa de blanco liso (`var(--color-white)`) a blanco con 98% opacidad + `backdrop-filter: blur(16px)` (efecto cristal).
- **Sombra**: pasa de la sombra genérica (`var(--shadow-lg)`) a una sombra personalizada con el tono del color principal (`rgba(75, 0, 110, 0.1)`).
- **Bordes**: se agrega `border-radius: 0 0 var(--radius-lg) var(--radius-lg)` para que el menú desplegable tenga esquinas redondeadas solo en la parte inferior.
- **Gap**: se agrega `gap: 4px` para que los links del menú móvil tengan una pequeña separación.
- **Links**: el padding pasa de `var(--spacing-sm)` a `12px var(--spacing-md)`, se agrega `border-radius: var(--radius-md)` y `font-size: 1rem`.
- **Link activo móvil**: se agrega el mismo estilo de degradado que en desktop (fondo con degradado del color principal + texto blanco).

---

## Notas importantes

1. **No se tocó el HTML** (`index.html`). La estructura del navbar sigue siendo exactamente la misma.
2. **No se tocó el JavaScript** (`main.js`). La lógica de scroll, toggle del menú móvil y navegación sigue igual. La clase `.scrolled` ya se agrega automáticamente cuando el usuario baja más de 50px y se quita cuando vuelve arriba.
3. **No se tocaron las variables CSS** (`:root`). Los colores, espaciados y radios se mantienen.
4. **El color principal** (`--color-primary: #4b006e`) se usa en todos los nuevos efectos. Si tu proyecto local usa otro color, simplemente reemplaza `#4b006e` y `rgba(75, 0, 110, ...)` por tu color correspondiente.
5. Los valores `rgba(75, 0, 110, X)` son el equivalente RGB del color principal `#4b006e`. Si cambias el color principal, debes actualizar también estos valores RGBA.
