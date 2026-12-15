'use client'

import { useEffect } from 'react'

const ACTIVE_CLS = 'portfolio-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer'
const INACTIVE_CLS = 'portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer'

export function PortfolioTabs() {
  useEffect(() => {
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.portfolio-tab'))
    const items = Array.from(document.querySelectorAll<HTMLElement>('.portfolio-item'))
    const countEl = document.querySelector<HTMLElement>('#portfolio-count')

    if (!tabs.length || !items.length) return

    const setActiveTab = (active: string) => {
      tabs.forEach((tab) => {
        tab.className = tab.dataset.filter === active ? ACTIVE_CLS : INACTIVE_CLS
      })
    }

    const applyFilter = (filter: string) => {
      let visible = 0
      items.forEach((item) => {
        const matches = filter === 'all' || (item.dataset.category ?? '') === filter
        item.style.display = matches ? '' : 'none'
        if (matches) visible++
      })
      if (countEl) countEl.textContent = `نمایش ${visible} پروژه منتخب`
    }

    const handleTab = (tab: HTMLButtonElement) => {
      const filter = tab.dataset.filter ?? 'all'
      setActiveTab(filter)
      applyFilter(filter)
    }

    tabs.forEach((tab) => tab.addEventListener('click', () => handleTab(tab)))

    applyFilter('all')
    return () => tabs.forEach((tab) => tab.removeEventListener('click', () => handleTab(tab)))
  }, [])

  return null
}
