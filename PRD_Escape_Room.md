# PRD — Escape Room Digital (template genérico)

**Documento de Requisitos de Produto — template**
**Versão:** 2.0 (genérica)
**Tipo de projeto:** Single Page Application (SPA) estática — escape room digital
**Estética:** Kawaii / pastel

---

## 1. Visão Geral

### 1.1 Resumo Executivo
Aplicação web do tipo *escape room digital* que distribui uma experiência gamificada
ao longo de uma semana. Quem joga resolve um enigma por dia, coletando um
"fragmento" por fase. O acesso aos dias é controlado por **time-gating**
(bloqueio temporal validado por servidor). No último dia, os 4 fragmentos são
reunidos no **Cofre Final** para liberar a recompensa configurada em
`js/config.js` (voucher de exemplo — edite antes de usar).

### 1.2 Objetivo Único de Sucesso (North Star)
Quem joga completa as fases ao longo da semana e desbloqueia o cofre no último
dia, sem frustração técnica e sem conseguir "pular" os bloqueios temporais
facilmente.

## 2. Fases

| Fase | Nome | Mecânica |
|---|---|---|
| 1 | Receita Secreta | Criptografia (emoji → letra) |
| 2 | Mapa | Encontrar o local marcado no mapa |
| 3 | Detetive | Parser de comandos no quarto virtual |
| 4 | Caixinha de Música | Identificar a música de exemplo + acróstico + verso |
| 5 | Cofre Final | 4 charadas + combinação dos fragmentos |

Os 4 fragmentos, em ordem, formam a palavra secreta definida em
`CONFIG.fragmentos` (padrão: `JAR | DIM | SE | CRETO` → "JARDIM SECRETO").

## 3. Personalização

Todo o conteúdo editável está em `js/config.js` (senhas, datas, local,
voucher, mural) e `js/content.js` (enigmas, dicas, respostas). Troque as
senhas de exemplo antes de compartilhar o link. As imagens do mural são
placeholders genéricos em `img/galeria/`.

## 4. Stack e testes

HTML + JS Vanilla (ES modules), Tailwind via CDN, sem build. Testes com
`node --test` (`npm test`). Para rodar localmente: `npm run serve` e abrir
http://localhost:8000 (ES modules exigem servidor, não abra via `file://`).
