# Girgado Abogados · web

Web estática (HTML y CSS, sin compilación) sacada del lienzo de diseño "Web Girgado Abogados con cambios de Carlos" (claude.ai, 30 de noviembre de 2026).

## Páginas

| Archivo | Página |
| --- | --- |
| `index.html` | Inicio |
| `sobre-nosotros.html` | Sobre nosotros |
| `servicios.html` | Servicios |
| `contacto.html` | Contacto |

Estilos comunes en `css/estilos.css`; imágenes y logo en `img/`. Tipografías Domine y Open Sans desde Google Fonts.

## Ver en local

```
python -m http.server 8765
```

y abrir http://localhost:8765.

## Pendiente

- Los formularios de contacto no envían nada: falta decidir a dónde van (correo, Formspree o similar).
- Foto de Extranjería en Servicios: hay un hueco marcado.
- Testimonios de ejemplo en Inicio: sustituir por opiniones reales.
- Enlaces del pie (aviso legal, privacidad, cookies, accesibilidad) y "Leer más" / "Ver todas" del blog apuntan a `#`.
- El nombre de Antonio bajo su foto en Sobre nosotros es inferido.
