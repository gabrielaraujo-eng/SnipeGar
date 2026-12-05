import { SAVE_KEY } from './data.js'
export function defaultProgress() { return { xp: 0, credits: 1200, shots: 0, hits: 0, missions: 0, sensitivity: 1, selectedRifle: 'vigilante', completed: [], achievements: [] } }
export function loadProgress() { try { return { ...defaultProgress(), ...JSON.parse(localStorage.getItem(SAVE_KEY) || '{}') } } catch { return defaultProgress() } }
export function saveProgress(progress) { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)) }
export function levelOf(progress) { return Math.floor(progress.xp / 500) + 1 }
export function accuracyOf(progress) { return progress.shots ? Math.round(progress.hits / progress.shots * 100) : 100 }
export function formatScore(value) { return String(value).padStart(6, '0') }
export function formatTimer(value) { return `00:${Math.max(0, Math.ceil(value)).toString().padStart(2, '0')}` }
export function hasAchievement(progress, id) { return progress.achievements.includes(id) }
export function award(progress, id) { if (!progress.achievements.includes(id)) progress.achievements.push(id) }
