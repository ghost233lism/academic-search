import { defineStore } from 'pinia'

const LS_KEY = 'lit_platform_user'

function load(){
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') } catch { return {} }
}

export const useUserStore = defineStore('user', {
  state: () => ({
    displayName: 'W',
    avatarSeed: 42,
    searchHistory: [],
    favorites: [],
    reports: [],
    ...load()
  }),
  actions: {
    persist(){
      localStorage.setItem(LS_KEY, JSON.stringify({
        displayName: this.displayName,
        avatarSeed: this.avatarSeed,
        searchHistory: this.searchHistory,
        favorites: this.favorites,
        reports: this.reports,
      }))
    },
    addHistory(item){
      const s = String(item || '').trim()
      if (!s) return
      this.searchHistory = [s, ...this.searchHistory.filter(x => x !== s)].slice(0, 20)
      this.persist()
    },
    toggleFavorite(title){
      const idx = this.favorites.indexOf(title)
      if (idx >= 0) this.favorites.splice(idx, 1)
      else this.favorites.unshift(title)
      this.persist()
    },
    addReport(name){
      const id = Date.now()
      this.reports.unshift({ id, name, createdAt: new Date().toISOString() })
      this.reports = this.reports.slice(0, 30)
      this.persist()
      return id
    }
  }
})
