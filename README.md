# Ejercicio 2 - Ganador del juego

Aplicación Angular que determina el ganador de un juego según la **mayor ventaja acumulada** alcanzada en cualquier ronda.

## Requisitos

- Node.js 22+
- npm 10+

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

Abre `http://localhost:4200` y carga un archivo `.txt` con el formato indicado en pantalla.

## Formato del archivo

```
<número de rondas>
<puntos jugador 1> <puntos jugador 2>
...
```

Ejemplo (`ejemplo.txt` incluido en el proyecto):

```
5
140 82
89 134
90 110
112 106
88 90
```

Salida esperada: `1 58`

## Stack

- Angular 21.2
- TypeScript 5.9
- Standalone components y signals

## Nota sobre Angular 22

La versión más reciente de Angular (22.x) requiere Node.js `v22.22.3+`. Con Node `v22.22.0` se usa Angular 21, que es la versión estable más reciente compatible con tu entorno.
