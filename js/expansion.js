import { challenges, missions, rifles } from './data.js'
import { accuracyOf, award, levelOf, loadProgress, saveProgress } from './engine.js'

const progress = loadProgress()
const ui = document.querySelector('#ui')
const menu = document.querySelector('.menu')
if (!menu) throw new Error('Menu do SnipeGar não encontrado')
const primary = menu.querySelector('[data-action="start"]')
if (primary) {
  primary.textContent = 'CONTINUAR'
  const campaign = document.createElement('button')
  campaign.dataset.action = 'campaign-panel'; campaign.textContent = 'CAMPANHA'; campaign.className = 'primary'
  menu.insertBefore(campaign, primary)
}
const originalChallenges = menu.querySelectorAll('button')[2]
if (originalChallenges) { originalChallenges.dataset.action = 'challenge-panel'; originalChallenges.textContent = 'DESAFIOS DE PRECISÃO' }

function modal(title, body) {
  const old = document.querySelector('.snipegar-expansion-modal'); old?.remove()
  const el = document.createElement('div'); el.className = 'snipegar-expansion-modal'; el.innerHTML = `<div class="expansion-card"><button class="expansion-close">×</button><p class="kicker">CENTRAL DE OPERAÇÕES</p><h2>${title}</h2><div class="expansion-body">${body}</div></div>`; ui.append(el)
  el.querySelector('.expansion-close').addEventListener('click', () => el.remove())
  return el
}
function missionCards() { return missions.map(m => `<article class="exp-card ${m.unlocked ? '' : 'locked'}"><div><small>${m.chapter}</small><h3>${m.operation}</h3><p>${m.region} • ${m.objective}</p></div><div class="exp-card-footer"><span>RECOMPENSA ${m.reward} CR</span>${m.unlocked ? `<button data-start-mission="${m.id}">SELECIONAR</button>` : '<b>BLOQUEADA</b>'}</div></article>`).join('') }
function challengeCards() { return challenges.map(c => `<article class="exp-card"><div><small>${c.difficulty}</small><h3>${c.title}</h3><p>${c.detail}</p></div><div class="exp-card-footer"><button data-start-challenge="${c.id}">INICIAR</button></div></article>`).join('') }
function operatorBody() { const lvl = levelOf(progress); return `<div class="operator-hero"><div class="rank">${lvl}</div><div><span class="label">OPERADOR</span><h3>G. ARAÚJO</h3><p>Nível ${lvl} • ${progress.xp} XP</p></div></div><div class="exp-stats"><span>MISSÕES<b>${progress.missions}</b></span><span>DISPAROS<b>${progress.shots}</b></span><span>ACERTOS<b>${progress.hits}</b></span><span>PRECISÃO<b>${accuracyOf(progress)}%</b></span><span>CRÉDITOS<b>${progress.credits}</b></span><span>MEDALHAS<b>${progress.achievements.length}</b></span></div><h3 class="section-label">CONQUISTAS</h3><div class="achievement-list"><span class="${progress.missions > 0 ? 'earned' : ''}">◈ Primeira operação</span><span class="${accuracyOf(progress) >= 80 ? 'earned' : ''}">◈ Olho de águia</span><span class="${progress.shots >= 25 ? 'earned' : ''}">◈ Fogo controlado</span></div>` }
function arsenalBody() { const lvl = levelOf(progress); return `<p class="panel-lead">Escolha o equipamento da unidade. Os desbloqueios ficam salvos neste navegador.</p><div class="exp-cards">${rifles.map(r => { const unlocked = r.unlocked || (r.id === 'raposa-9' && lvl >= 3) || (r.id === 'sentinela' && progress.missions >= 3); return `<article class="exp-card ${unlocked ? '' : 'locked'}"><div><small>${unlocked ? 'DISPONÍVEL' : r.requirement}</small><h3>${r.name}</h3><p>${r.detail}</p><em>${r.stats}</em></div><div class="exp-card-footer"><button data-select-rifle="${r.id}" ${unlocked ? '' : 'disabled'}>${progress.selectedRifle === r.id ? 'EQUIPADO' : 'EQUIPAR'}</button></div></article>` }).join('')}</div>` }
ui.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button) return
  if (button.dataset.action === 'campaign-panel') { const el = modal('CAMPANHA', `<p class="panel-lead">Operações desbloqueadas e próximas missões da Linha Verde.</p><div class="exp-cards">${missionCards()}</div>`); el.addEventListener('click', e => { const start = e.target.closest('[data-start-mission]'); if (start) { el.remove(); window.__game?.start?.() } }) }
  if (button.dataset.action === 'challenge-panel') { const el = modal('DESAFIOS', `<p class="panel-lead">Modos independentes para treinar precisão e construir recordes.</p><div class="exp-cards">${challengeCards()}</div>`); el.addEventListener('click', e => { const start = e.target.closest('[data-start-challenge]'); if (start) { localStorage.setItem('snipegar-mode', start.dataset.startChallenge); el.remove(); window.__game?.start?.() } }) }
  if (button.dataset.action === 'arsenal') setTimeout(() => { const current = document.querySelector('.panel-content'); if (current) current.innerHTML = arsenalBody() }, 0)
  if (button.dataset.action === 'operator') setTimeout(() => { const current = document.querySelector('.panel-content'); if (current) current.innerHTML = operatorBody() }, 0)
})
ui.addEventListener('click', event => { const select = event.target.closest('[data-select-rifle]'); if (select && !select.disabled) { progress.selectedRifle = select.dataset.selectRifle; saveProgress(progress); document.querySelectorAll('[data-select-rifle]').forEach(b => b.textContent = b.dataset.selectRifle === progress.selectedRifle ? 'EQUIPADO' : 'EQUIPAR') } })
award(progress, 'primeira-operacao'); saveProgress(progress)
