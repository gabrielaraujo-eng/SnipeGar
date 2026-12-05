export const missions = [
  { id: 'linha-verde', operation: 'Operação Linha Verde', chapter: 'Capítulo 01 • Reconhecimento', region: 'Floresta de altitude', objective: 'Neutralize cinco alvos fictícios antes do tempo acabar.', reward: 250, unlocked: true },
  { id: 'poeira-fria', operation: 'Operação Poeira Fria', chapter: 'Capítulo 02 • Contraluz', region: 'Vale desértico', objective: 'Complete a sequência com precisão mínima de 70%.', reward: 400, unlocked: false },
  { id: 'cume-branco', operation: 'Operação Cume Branco', chapter: 'Capítulo 03 • Linha de visão', region: 'Montanhas nevadas', objective: 'Acierte alvos móveis em condições de baixa visibilidade.', reward: 650, unlocked: false },
  { id: 'cidade-silenciosa', operation: 'Operação Cidade Silenciosa', chapter: 'Capítulo 04 • Última janela', region: 'Zona urbana fictícia', objective: 'Conclua a extração sem disparos desperdiçados.', reward: 900, unlocked: false },
]
export const challenges = [
  { id: 'precisao', title: 'Prova de Precisão', detail: 'Alvos estáticos • bônus por acerto limpo', difficulty: 'INICIANTE' },
  { id: 'relogio', title: 'Contra o Relógio', detail: 'Tempo reduzido • pontuação por sequência', difficulty: 'INTERMEDIÁRIO' },
  { id: 'sequencia', title: 'Sequência de Alvos', detail: 'Alvos móveis • combo de precisão', difficulty: 'AVANÇADO' },
]
export const rifles = [
  { id: 'vigilante', name: 'Vigilante', detail: 'Rifle de precisão modular', stats: 'Precisão 94 • Estabilidade 88 • Óptica 4×', unlocked: true },
  { id: 'raposa-9', name: 'Raposa-9', detail: 'Plataforma leve de reconhecimento', stats: 'Precisão 86 • Mobilidade 96 • Óptica 3×', unlocked: false, requirement: 'NÍVEL 3' },
  { id: 'sentinela', name: 'Sentinela MK-II', detail: 'Rifle de longo alcance com estabilizador', stats: 'Precisão 98 • Estabilidade 92 • Óptica 8×', unlocked: false, requirement: 'CONCLUA 3 MISSÕES' },
]
export const SAVE_KEY = 'snipegar-save-v1'
