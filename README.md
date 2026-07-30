# PokeDexius

PokeDexius es una Pokedex web hecha con HTML, CSS y JavaScript puro consumiendo la [PokeAPI](https://pokeapi.co/).

El proyecto funciona como un sitio estatico: no usa `npm`, bundlers ni frameworks.

## Demo

- Produccion: `https://ricardonavarretedev.github.io/PokeApi/`

## Caracteristicas

- Listado paginado de Pokemon desde PokeAPI.
- Busqueda por nombre o ID.
- Cards con diseno de Pokedex e imagen del Pokemon.
- Modal con detalle del Pokemon.
- Descripcion en espanol usando `species.flavor_text_entries`.
- Reproduccion del cry del Pokemon desde el modal.
- Sidebar responsive con enlaces directos.

## Tecnologias

- HTML5
- CSS3
- JavaScript ES Modules
- SweetAlert2 por CDN
- [PokeAPI](https://pokeapi.co/)

## Como ejecutarlo

Como es un sitio estatico, tienes dos formas simples de abrirlo:

### Opcion 1: abrir el archivo

Abre `index.html` directamente en el navegador.

### Opcion 2: levantar un servidor local

Desde la raiz del proyecto:

```bash
python -m http.server
```

Luego abre en el navegador:

```text
http://localhost:8000
```

## Estructura del proyecto

```text
PokeAPI2/
├── index.html
├── AGENTS.md
├── PLAN-JS.txt
└── assets/
    ├── css/
    │   └── style.css
    ├── img/
    │   ├── favicon/
    │   ├── images/
    │   └── svg/
    └── js/
        ├── index.js
        ├── api/
        │   └── pokemon.js
        ├── state/
        │   └── app-state.js
        ├── ui/
        │   ├── cards.js
        │   ├── modal.js
        │   ├── pagination.js
        │   └── sidebar.js
        └── utils/
            └── format.js
```

## Flujo principal

- `index.html` carga `assets/js/index.js` como modulo principal.
- `assets/js/index.js` inicializa sidebar, carga la pagina actual y conecta eventos de paginacion, busqueda, cards y modal.
- `assets/js/api/pokemon.js` centraliza las peticiones a PokeAPI.
- `assets/js/ui/cards.js` renderiza las cards del listado.
- `assets/js/ui/modal.js` rellena y abre el modal con el detalle del Pokemon.

## Funcionalidades actuales

### Listado

- Carga 12 Pokemon por pagina.
- Extrae el ID desde la `url` que devuelve PokeAPI.
- Renderiza una card estilo Pokedex para cada Pokemon.

### Busqueda

- Permite buscar por nombre o por ID.
- Soporta IDs con ceros a la izquierda, por ejemplo `001`.
- Si el input queda vacio y se pierde el foco o se envia el formulario, vuelve al listado actual.

### Modal

- Muestra nombre, ID, imagen, tipos, peso, altura, stats y descripcion.
- Obtiene la descripcion desde la especie del Pokemon en espanol.
- Reproduce el cry del Pokemon y lo reinicia al cerrar el modal.

## Notas importantes

- No hay tests automatizados, linter ni pipeline de build.
- La verificacion real del proyecto es manual en el navegador.
- Las cards usan `data-pokemon-id` para abrir el detalle correcto.
- Los assets SVG viven en `assets/img/svg/`.

## Proximos pasos posibles

- Mejorar el estado visual al buscar.
- Agregar filtro en vivo sobre la pagina actual.
- Seguir puliendo el fondo y la composicion visual.
- Revisar el enlace real de `Portfolio` en el sidebar.

## Autor

Proyecto desarrollado por Ricardo Navarrete.
