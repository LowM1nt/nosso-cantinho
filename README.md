# Nosso Cantinho — template genérico de espaço compartilhado

Escape room digital genérico em HTML + JS Vanilla, com 4 fases ao longo de uma semana e um cofre final. Use como template: edite só `js/config.js` e `js/content.js` para personalizar senhas, enigmas e recompensa.

## Rodar localmente

ES modules exigem servidor (não abra via file://):

```
npm run serve      # ou: python -m http.server 8000
```

Abra http://localhost:8000

## Testar a lógica

```
npm test           # node --test, sem dependências
```

## Publicar

git push → GitHub Pages (Settings → Pages → branch main). HTTPS automático.

## Personalizar

Todo o conteúdo editável (senhas, enigmas, voucher) está em `js/config.js` e `js/content.js`. As imagens do mural são placeholders genéricos em `img/galeria/` — não há fotos de pessoas neste repositório.

Áudio: a fase 4 aponta para `audio/exemplo.mp3` — adicione seu próprio arquivo de áudio nesse caminho antes de usar.
