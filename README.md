# Bot de Discord UFC

Bot en Node.js + discord.js que obtiene eventos reales de UFC desde TheSportsDB y publica una cartelera en el canal que el usuario elija.

## Requisitos

- Node.js 18+
- Una aplicación de Discord con bot

## Configuración

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea `.env` a partir de `.env.example`.
3. Registra comandos slash en tu servidor:
   ```bash
   npm run deploy:commands
   ```
4. Inicia el bot:
   ```bash
   npm start
   ```

## Uso en Discord

1. Ejecuta `/set-canal` y elige el canal donde se publicarán carteleras.
2. Ejecuta `/post-cartelera` para que el bot publique las próximas 3 carteleras UFC.

## Notas

- La configuración de canal se guarda en `data/guild-config.json` por servidor.
- Si TheSportsDB no responde, el bot mostrará un mensaje de error temporal.
