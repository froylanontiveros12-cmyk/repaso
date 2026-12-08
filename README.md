# RepasoEdu

Aplicación web educativa centrada en el **repaso**. Interfaz limpia organizada por materias, módulos de contenido en viñetas, sistema de búsqueda y enlaces externos para profundizar.

## Tecnologías

- HTML5 semántico
- CSS3 moderno (sin frameworks)
- JavaScript vanilla (sin dependencias)

## Características

- Navegación por materias
- Contenido organizado en tarjetas con viñetas
- Búsqueda en tiempo real
- Enlaces externos a recursos de calidad (Khan Academy, Wikipedia, RAE, etc.)
- Diseño responsive y accesible
- Código limpio y fácil de extender

## Estructura de archivos

```
/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Cómo usar

1. Descarga o clona este repositorio.
2. Abre `index.html` en cualquier navegador moderno.
3. ¡Listo! No necesitas servidor ni instalación.

### Para desarrollo local (opcional)

Puedes usar cualquier servidor estático, por ejemplo:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

## Subir a GitHub

1. Crea un nuevo repositorio en GitHub.
2. Sube estos cuatro archivos.
3. (Opcional) Activa **GitHub Pages** en la configuración del repositorio (Settings → Pages → Deploy from branch → main / root) para tener una URL pública.

## Personalizar el contenido

Edita el objeto `educationalData` dentro de `script.js` para:

- Añadir o quitar materias
- Agregar nuevos temas
- Modificar las viñetas
- Cambiar o añadir enlaces externos

Ejemplo de estructura de un tema:

```js
{
  title: "Nombre del tema",
  bullets: [
    "Punto clave 1",
    "Punto clave 2"
  ],
  links: [
    { text: "Texto del enlace", url: "https://ejemplo.com" }
  ]
}
```

## Licencia

Código abierto para uso educativo. Puedes modificarlo y compartirlo libremente.
