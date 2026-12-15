'use client'

import { useEffect } from 'react'

const ACTIVE_CLS = 'journal-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer'
const INACTIVE_CLS = 'journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer'

export function MagazineTabs() {
  useEffect(() => {
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.journal-tab'))
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.journal-card'))
    const countEl = document.querySelector<HTMLElement>('#journal-count')
    const emptyEl = document.querySelector<HTMLElement>('#journal-empty')
    const resetBtn = document.querySelector<HTMLButtonElement>('#journal-reset-btn')
    const searchForm = document.querySelector<HTMLFormElement>('#journal-search-form')
    const searchInput = document.querySelector<HTMLInputElement>('#journal-search-input')
    const topicChips = Array.from(document.querySelectorAll<HTMLButtonElement>('.topic-chip'))

    if (!tabs.length || !cards.length) return

    let activeFilter = 'all'

    const updateCount = () => {
      const visible = cards.filter((c) => c.style.display !== 'none').length
      if (countEl) countEl.textContent = `${visible} مقاله`
      if (emptyEl) emptyEl.hidden = visible > 0
    }

    const setActiveTab = (active: string) => {
      tabs.forEach((tab) => {
        tab.className = tab.dataset.filter === active ? ACTIVE_CLS : INACTIVE_CLS
      })
    }

    const applyFilters = () => {
      const q = (searchInput?.value ?? '').trim().toLowerCase()
      cards.forEach((card) => {
        const category = card.dataset.category ?? ''
        const searchText = (card.dataset.search ?? '').toLowerCase()
        const matchesFilter = activeFilter === 'all' || category === activeFilter
        const matchesSearch = !q || searchText.includes(q)
        card.style.display = matchesFilter && matchesSearch ? '' : 'none'
      })
      updateCount()
    }

    const handleTab = (tab: HTMLButtonElement) => {
      activeFilter = tab.dataset.filter ?? 'all'
      if (searchInput) searchInput.value = ''
      setActiveTab(activeFilter)
      applyFilters()
    }

    const handleTopic = (chip: HTMLButtonElement) => {
      const topic = chip.dataset.topic ?? ''
      activeFilter = topic === 'lifestyle' ? 'lifestyle' : topic
      const tab = tabs.find((t) => t.dataset.filter === activeFilter)
      if (tab) tab.click()
    }

    const handleSearch = () => applyFilters()

    tabs.forEach((tab) => tab.addEventListener('click', () => handleTab(tab)))
    topicChips.forEach((chip) => chip.addEventListener('click', () => handleTopic(chip)))
    searchForm?.addEventListener('submit', (e) => { e.preventDefault(); handleSearch() })
    searchInput?.addEventListener('input', handleSearch)
    resetBtn?.addEventListener('click', () => {
      activeFilter = 'all'
      if (searchInput) searchInput.value = ''
      setActiveTab('all')
      applyFilters()
    })

    updateCount()
  }, [])

  return null
}
