document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabList = group.querySelector('.skill-tabs')
    const tabs = [...tabList.querySelectorAll('[data-panel]')]
    const panels = tabs.map(tab => document.getElementById(tab.dataset.panel))

    function showTab(selectedIndex) {
        tabs.forEach((tab, index) => {
            const selected = index === selectedIndex
            tab.setAttribute('aria-selected', String(selected))
            tab.tabIndex = selected ? 0 : -1
            panels[index].hidden = !selected
        })
    }

    tabList.setAttribute('role', 'tablist')
    tabs.forEach((tab, index) => {
        const panel = panels[index]
        tab.setAttribute('role', 'tab')
        tab.setAttribute('aria-controls', panel.id)
        panel.setAttribute('role', 'tabpanel')
        panel.setAttribute('aria-labelledby', tab.id)
        panel.tabIndex = 0
        tab.addEventListener('click', () => showTab(index))
        tab.addEventListener('keydown', event => {
            const nextByKey = {
                ArrowLeft: (index - 1 + tabs.length) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
            }
            const next = nextByKey[event.key]
            if (!Number.isInteger(next)) return
            event.preventDefault()
            showTab(next)
            tabs[next].focus()
        })
    })
    const requestedPanel = panels.findIndex(panel => location.hash === `#${panel.id}`)
    const defaultPanel = panels.findIndex(panel => group.dataset.defaultPanel === panel.id)
    showTab(requestedPanel >= 0 ? requestedPanel : Math.max(0, defaultPanel))
    tabList.hidden = false
})

const imageDialog = document.querySelector('.image-dialog')
if (imageDialog && typeof imageDialog.showModal === 'function') {
    const dialogImage = imageDialog.querySelector('img')
    const dialogTitle = imageDialog.querySelector('h2')
    const original = imageDialog.querySelector('.dialog-original')
    document.querySelectorAll('[data-enlarge]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            const imageAlt = link.querySelector('img')?.alt ?? link.dataset.imageAlt
            dialogImage.src = link.href
            original.href = link.href
            dialogImage.alt = imageAlt
            dialogTitle.textContent = link.getAttribute('aria-label').replace(/^放大\s*/, '')
            imageDialog.showModal()
        })
    })
}
