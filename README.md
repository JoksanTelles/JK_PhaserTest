# Terror RPG

Una base funcional de un juego RPG de terror desarrollado con [Phaser 3](https://phaser.io/) y TypeScript, usando [Vite](https://vitejs.dev/) como empaquetador.

## Estructura del Proyecto y Archivos de Phaser

A continuación se detalla el propósito de cada archivo relacionado con la lógica del juego en Phaser:

### `src/main.ts`
El punto de entrada de la aplicación.
- Configura el objeto `Phaser.Game` (resolución, contenedor padre, físicas Arcade).
- Registra y carga todas las escenas del juego (`StartScreen`, `GameScene`, `UIScene`).

### `src/registry.ts`
Un archivo de utilidad.
- Exporta una instancia global de `Phaser.Events.EventEmitter`.
- Sirve como "puente de comunicación" entre distintas escenas. Por ejemplo, permite que `GameScene` envíe un evento de diálogo y que `UIScene` lo reciba para mostrar el texto en pantalla.

### `src/scenes/StartScreen.ts`
La pantalla de título o inicio del juego.
- **`create()`**: Dibuja el texto de inicio y configura un evento de ratón (`pointerdown`). Al hacer clic, detiene esta escena y arranca en paralelo la escena de juego y la interfaz gráfica (`GameScene` y `UIScene`).

### `src/scenes/GameScene.ts`
El núcleo jugable del proyecto. Contiene la lógica del mundo, el jugador y las colisiones.
- **`preload()`**: Se encarga de cargar en memoria las imágenes y los *spritesheets* desde la carpeta `public/assets/` antes de que inicie la escena.
- **`create()`**: 
  - Crea las animaciones del jugador.
  - Genera el mapa, los obstáculos, los NPCs y los objetos coleccionables.
  - Configura la cámara para que siga al jugador.
  - Establece los `colliders` (choques sólidos) y `overlaps` (superposiciones) del motor de físicas. Contiene la lógica donde los NPCs cambian de fotograma (se dan la vuelta) al interactuar con ellos.
- **`update()`**: Un bucle que se ejecuta constantemente en cada *frame*. Se encarga de leer las teclas de dirección (`cursors`), aplicar la velocidad (`setVelocity`) al jugador, y reproducir sus animaciones de caminar (`play()`).
- **`createTextures()`**: Una función auxiliar temporal que genera figuras de colores básicos (árboles, casas, llaves, mapas) directamente por código, útiles hasta que sean reemplazadas por gráficos reales (.png).

### `src/scenes/UIScene.ts`
La escena de la Interfaz de Usuario (HUD). Se dibuja por encima del juego y no se ve afectada por la cámara (si el jugador camina, la interfaz se queda fija en la pantalla).
- **`create()`**: Dibuja la caja de texto para los diálogos, la lista del inventario y el botón de "SALIR". También se suscribe a los eventos del `registry`.
- **`showDialogue(text)`**: Muestra la caja de diálogo con un texto específico y programa un temporizador (`delayedCall`) para ocultarla después de 3 segundos.
- **`addInventory(item)`**: Actualiza el arreglo interno de objetos recolectados y refresca el texto del inventario en la pantalla.
