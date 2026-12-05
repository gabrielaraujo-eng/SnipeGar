# SnipeGar

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/SnipeGar/">
    <img src="./assets/snipegar-banner.png" alt="Banner promocional do SnipeGar: rifle de precisão diante de alvos em uma floresta de montanha" width="100%">
  </a>
</p>

<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/SnipeGar/">▶ Jogar SnipeGar</a></strong></p>

> FPS de sniper em primeira pessoa criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

**SnipeGar** é um jogo de precisão para navegador. Na versão atual, você controla um rifle fictício em uma operação de treinamento na floresta de altitude, procura alvos de prática, usa a mira telescópica e tenta concluir a operação com o maior nível de precisão possível.

O projeto está em **beta**. A base jogável já existe e a campanha, os desafios, o arsenal e o sistema de progressão estão sendo expandidos por etapas.

## O que já dá para jogar

- Operação Linha Verde em um cenário 3D de floresta;
- cinco alvos de treino, incluindo alvos móveis;
- câmera em primeira pessoa;
- rifle fictício visível na tela;
- mira, zoom e retícula de precisão;
- disparos, pontuação, cronômetro e indicador de precisão;
- menus de campanha, desafios, arsenal, operador e configurações;
- XP, créditos, missões, estatísticas e conquistas;
- arsenal com equipamentos disponíveis e desbloqueáveis;
- controles para computador e celular;
- progresso salvo no `localStorage` do navegador;
- interface integralmente em português brasileiro.

## Controles

| Ação | Computador | Celular |
| --- | --- | --- |
| Movimentação | `WASD` | botões direcionais na tela |
| Mirar | mouse | arrastar na área **ARRASTE PARA MIRAR** |
| Disparar | clique esquerdo | botão **DISPARAR** |
| Aproximar a mira | `Q` | disponível na próxima revisão touch |
| Correr | `Shift` | — |
| Pausar | `Esc` | botão do navegador ou retornar ao menu |

No computador, clique no canvas para capturar o mouse. No celular, os controles aparecem somente depois de iniciar uma operação.

## Como jogar

1. Abra a página publicada.
2. Escolha **CAMPANHA** ou **CONTINUAR**.
3. Use a retícula para localizar os alvos.
4. Atire somente quando tiver uma linha de visão limpa.
5. Acompanhe o tempo, a pontuação, a munição e a precisão.
6. Consulte **OPERADOR** para ver seu progresso e **ARSENAL** para acompanhar os desbloqueios.

O jogo não usa contas nem servidor próprio. XP, créditos, estatísticas e configurações ficam armazenados no navegador do dispositivo.

## Estado atual e próximos passos

A versão atual é uma beta funcional. O próximo ciclo de desenvolvimento vai ampliar:

- operações de campanha em deserto, montanhas, neve e zona urbana fictícia;
- objetivos diferentes para cada missão;
- desafios com regras próprias, recordes e avaliações;
- recarga, munição e comportamento balístico mais detalhados;
- sons de interface, ambiente, disparo e recarga;
- animações da arma e transições de tela;
- mais rifles fictícios, acessórios e personalização;
- desempenho e controles touch em aparelhos variados.

## Stack

- HTML5 e CSS3;
- JavaScript com módulos ES;
- [Three.js](https://threejs.org/) para o cenário 3D, câmera, iluminação e alvos;
- `localStorage` para progresso, estatísticas e configurações;
- GitHub Actions e GitHub Pages para publicação;
- sem backend próprio, contas ou pagamentos obrigatórios.

## Estrutura

```text
.
├── index.html                    # jogo e metadados
├── style.css                     # identidade visual e responsividade
├── js/
│   ├── main.js                   # execução do jogo e cena 3D
│   ├── mobile.js                 # controles touch
│   ├── expansion.js              # campanha, desafios e telas de progressão
│   ├── data.js                   # missões, desafios e rifles
│   └── engine.js                 # salvamento e regras auxiliares
├── assets/
│   ├── snipegar-banner.png       # banner oficial do projeto
│   ├── snipegar-favicon.png      # favicon oficial do projeto
│   └── ManusCC0-*.ttf            # tipografia local
├── js/
│   └── three.min.js              # dependência estática Three.js
├── versoes-antigas/              # histórico da organização inicial
└── .github/workflows/pages.yml   # publicação no GitHub Pages
```

## Rodar localmente

O jogo é estático e não exige instalação de dependências:

```bash
python3 -m http.server 8000
```

Depois abra <http://localhost:8000>.

Também é possível usar Live Server ou qualquer servidor HTTP estático. Abrir diretamente com `file://` pode impedir o carregamento correto dos módulos.

## Publicação

O repositório publica automaticamente a raiz do projeto no GitHub Pages por meio do workflow:

```text
.github/workflows/pages.yml
```

- **Jogar:** <https://gabrielaraujo-eng.github.io/SnipeGar/>
- **Código:** <https://github.com/gabrielaraujo-eng/SnipeGar>

## Privacidade

SnipeGar funciona localmente no navegador. O jogo não envia partidas, pontuações, progresso ou dados pessoais para um servidor próprio. O salvamento é feito no armazenamento local do dispositivo.

## Créditos

Criado por **Gabriel Lúcio de Araújo**.

Assets visuais do banner e do favicon foram produzidos especificamente para representar a beta atual do SnipeGar: treinamento de precisão, floresta de altitude, rifle fictício e alvos de prática.
