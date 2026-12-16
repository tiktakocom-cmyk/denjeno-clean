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

    if (!tabs.length || !cards.length) return
    let activeFilter = 'all'

    const updateCount = () => {
      const visible = cards.filter((card) => card.style.display !== 'none').length
      if (countEl) countEl.textContent = visible === cards.length ? '۱۵ مقاله' : `${visible} مقاله`
      if (emptyEl) emptyEl.hidden = visible > 0
    }

    const setActiveTab = (active: string) => {
      tabs.forEach((tab) => {
        const selected = tab.dataset.filter === active
        tab.className = selected ? ACTIVE_CLS : INACTIVE_CLS
        tab.setAttribute('aria-pressed', String(selected))
      })
    }

    const applyFilters = () => {
      const q = (searchInput?.value ?? '').trim().toLocaleLowerCase('fa')
      cards.forEach((card) => {
        const category = card.dataset.category ?? ''
        const searchText = (card.dataset.search ?? '').toLocaleLowerCase('fa')
        const matchesFilter = activeFilter === 'all' || category === activeFilter
        const matchesSearch = !q || searchText.includes(q)
        card.style.display = matchesFilter && matchesSearch ? '' : 'none'
      })
      updateCount()
    }

    tabs.forEach((tab) => tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter ?? 'all'
      if (searchInput) searchInput.value = ''
      setActiveTab(activeFilter)
      applyFilters()
    }))

    searchForm?.addEventListener('submit', (event) => {
      event.preventDefault()
      applyFilters()
    })
    searchInput?.addEventListener('input', applyFilters)
    resetBtn?.addEventListener('click', () => {
      activeFilter = 'all'
      if (searchInput) searchInput.value = ''
      setActiveTab('all')
      applyFilters()
    })

    updateCount()
    return () => {
      tabs.forEach((tab) => tab.replaceWith(tab.cloneNode(true)))
      searchForm?.removeEventListener('submit', applyFilters)
      searchInput?.removeEventListener('input', applyFilters)
    }
  }, [])

  return null
}
