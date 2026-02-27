# 🦖 Dinosaurio Runner - Juego de Google Chrome

Una recreación del icónico juego del dinosaurio de Google Chrome que aparece cuando no hay conexión a internet.

## 🎮 Características

- **Dinosaurio con animaciones**: Saltos, agacharse y animación de patas
- **Obstáculos variados**: Cactus de diferentes tamaños y pájaros voladores
- **Sistema de puntuación**: Puntuación actual y récord guardado en el navegador
- **Velocidad progresiva**: El juego se vuelve más difícil a medida que avanzas
- **Diseño responsivo**: Funciona en dispositivos móviles y desktop
- **Controles táctiles**: Compatible con pantallas táctiles

## 🕹️ Controles

- **Espacio** o **Flecha Arriba**: Hacer saltar al dinosaurio
- **Flecha Abajo**: Agacharse (útil para esquivar pájaros)
- **Click** o **Tap**: También puedes saltar haciendo click/tap en el canvas

## 🚀 Cómo jugar

1. Abre el archivo `index.html` en tu navegador web
2. Presiona **Espacio**, **Flecha Arriba** o haz **click** para comenzar
3. Evita los obstáculos (cactus y pájaros) saltando o agachándote
4. ¡Intenta conseguir la puntuación más alta!

## 📁 Estructura del proyecto

```
dinosaurio-google/
│
├── index.html      # Estructura HTML del juego
├── styles.css      # Estilos y animaciones
├── game.js         # Lógica del juego
└── README.md       # Este archivo
```

## 🛠️ Tecnologías utilizadas

- **HTML5 Canvas**: Para renderizar los gráficos del juego
- **CSS3**: Para el diseño y animaciones de la interfaz
- **JavaScript (Vanilla)**: Para toda la lógica del juego
- **LocalStorage**: Para guardar el récord personal

## 🎯 Características técnicas

- Sistema de detección de colisiones por hitbox
- Animaciones de sprites mediante frames
- Generación procedural de obstáculos
- Sistema de física simple (gravedad y saltos)
- Aumento progresivo de dificultad
- Nubes decorativas en el fondo

## 📱 Compatibilidad

El juego funciona en todos los navegadores modernos que soporten HTML5 Canvas:
- Chrome/Edge
- Firefox
- Safari
- Opera

## 🎨 Personalización

Puedes personalizar fácilmente:
- Velocidad inicial del juego (variable `gameSpeed` en game.js)
- Gravedad (variable `gravity` en game.js)
- Colores y estilos (archivo styles.css)
- Tamaño del dinosaurio y obstáculos (clases en game.js)

## 📄 Licencia

Este proyecto está bajo la licencia especificada en el archivo LICENSE.

---

¡Diviértete jugando! 🎮🦖

