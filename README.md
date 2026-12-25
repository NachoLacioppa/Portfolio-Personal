# Portfolio personal

Portfolio de Ignacio Lacioppa, hecho con Vue 3, Vue Router, Vite y Bootstrap 5.

Sitio: https://nacholacioppa.github.io/Portfolio-Personal/

## Desarrollo

```sh
npm install
npm run dev      # servidor local
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Dónde editar el contenido

Los textos están en `src/data/`, separados de los componentes:

- `profile.js`: presentación, CV y contacto
- `experience.js`: experiencia laboral
- `info.js`: conocimientos, educación y habilidades
- `projects.js`: proyectos (las capturas van en `src/assets/`)

## Publicación

Cada push a `gh-pages` compila y publica el sitio con GitHub Actions
(`.github/workflows/deploy.yml`). En Settings > Pages, "Source" tiene que
estar en "GitHub Actions".
