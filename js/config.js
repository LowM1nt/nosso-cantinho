// js/config.js — conteúdo genérico de exemplo. Edite à vontade para o seu uso.

export const CONFIG = {
  // --- Cronograma: data em que a semana do jogo começa ---
  // Usado só para texto/datas; a liberação real vem da API de horário.
  dataInicio: '2026-01-05T00:00:00Z',

  timezone: 'America/Sao_Paulo',

  // --- Tela 1: Login ---
  // Senhas de exemplo — troque antes de compartilhar o link.
  senhaLogin: 'jardim123',
  senhaRecuperacao: 'template123',

  // --- Fragmentos (ordem fixa) -> JARDIM SECRETO ---
  fragmentos: { fase1: 'JAR', fase2: 'DIM', fase3: 'SE', fase4: 'CRETO' },

  // --- Fase 1: Criptografia (emoji -> letra). Palavra secreta: "jardim" ---
  fase1: {
    legenda: { '🌻': 'J', '⭐': 'A', '🌿': 'R', '🌸': 'D', '🍃': 'I', '💚': 'M' },
    desafios: [
      { dica: '🌻⭐🌿🌸🍃💚', resposta: 'jardim' },
    ],
  },

  // --- Fase 2: Mapa (coordenadas internas 0..100; fundo estilizado, não geo real) ---
  fase2: {
    alvo: { x: 50, y: 50 },
    raioAcertoPct: 10,
    nomeLocal: 'o jardim central do mapa',
  },

  // --- Fase 3: Quarto virtual (parser de comandos). Pista final na escrivaninha ---
  fase3: {
    pistaFinal: {
      palavrasChave: ['escrivaninha', 'escritorio', 'mesa', 'gaveta'],
      texto: 'Na escrivaninha, dentro de uma gavetinha secreta, um bilhete dobrado: 💌 fragmento "SE" — guarde com carinho!',
    },

    // objetos-decoy só pra ambientar (pode editar/adicionar):
    comandos: [
      { palavrasChave: ['cama', 'embaixo'], resposta: 'Embaixo da cama: só poeira fofa e um chinelo 🐰' },
      { palavrasChave: ['janela', 'cortina'], resposta: 'Pela janela, o céu do entardecer... mas nenhuma pista aqui 🌸' },
      { palavrasChave: ['guarda-roupa', 'armario', 'roupa'], resposta: 'No guarda-roupa, só roupas. Nada escondido 👗' },
    ],
  },

  // --- Fase 4: Caixinha de música. Música de exemplo — troque pelo arquivo que quiser ---
  fase4: {
    musicas: [
      { arquivo: 'audio/exemplo.mp3', resposta: 'exemplo' },
    ],
  },

  // --- Cofre Final / Voucher (exemplo genérico — edite antes de usar) ---
  voucher: {
    titulo: 'Voucher de exemplo: 1 dia de lazer',
    hotel: 'Local de exemplo — defina o seu',
    inclui: 'Defina o que está incluído',
    validade: 'Defina a validade',
    dedicatoria: 'Edite esta dedicatória com a sua mensagem.',
  },

  // --- Mural de imagens (placeholders genéricos, sem fotos de pessoas) ---
  fotos: [
    { arquivo: 'img/galeria/kitty-flores.png', legenda: 'flores 🌸' },
    { arquivo: 'img/galeria/kitty-bolo.png', legenda: 'bolo 🎂' },
    { arquivo: 'img/galeria/kitty-baloes-coracao.png', legenda: 'balões 🎈' },
    { arquivo: 'img/galeria/kitty-lendo-livro.png', legenda: 'livro 📖' },
    { arquivo: 'img/galeria/kitty-bailarina.png', legenda: 'dança 💃' },
    { arquivo: 'img/galeria/kitty-classica.png', legenda: 'clássica ✨' },
  ],

  // --- Webhook WhatsApp (CallMeBot) — desativado por padrão ---
  whatsapp: {
    ativo: false,
    phone: '',
    apikey: 'COLE_SUA_APIKEY_AQUI',
  },

};
