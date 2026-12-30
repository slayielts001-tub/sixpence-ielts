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
            if (tabList.getAttribute('aria-orientation') === 'vertical') {
                nextByKey.ArrowDown = nextByKey.ArrowRight
                nextByKey.ArrowUp = nextByKey.ArrowLeft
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
    if (group.classList.contains('route-book')) {
        const narrow = matchMedia('(max-width: 740px)')
        const orient = () => tabList.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical')
        narrow.addEventListener('change', orient)
        orient()
    }
    window.addEventListener('hashchange', () => {
        const index = panels.findIndex(panel => location.hash === '#' + panel.id)
        if (index < 0) return
        showTab(index)
        tabList.scrollIntoView({block: 'start'})
    })
})

const timeline = document.querySelector('[data-plan-timeline]')
if (timeline) {
    const buttons = [...timeline.querySelectorAll('button')]
    const summary = document.getElementById('plan-stage-summary')

    function selectStage(selectedIndex) {
        timeline.style.setProperty('--progress', selectedIndex / (buttons.length - 1))
        buttons.forEach((button, index) => {
            const selected = index === selectedIndex
            const cardId = button.getAttribute('aria-controls').split(' ')[0]
            button.setAttribute('aria-pressed', String(selected))
            const card = document.getElementById(cardId)
            card.classList.toggle('plan-card-active', selected)
            card.hidden = !selected
        })
        summary.textContent = buttons[selectedIndex].dataset.stageSummary
    }

    buttons.forEach((button, index) => {
        button.addEventListener('click', () => selectStage(index))
    })
    const deepLink = () => buttons.findIndex(b => b.getAttribute('aria-controls').split(' ')[0] === location.hash.slice(1))
    selectStage(Math.max(deepLink(), 0))
    window.addEventListener('hashchange', () => {
        const index = deepLink()
        if (index === -1) return
        selectStage(index)
        timeline.scrollIntoView({block: 'start'})
    })
    timeline.hidden = false
}

// The full navigation remains available if scripting is disabled.
const nav = document.querySelector('.site-nav')
const toggle = nav.querySelector('.menu-toggle')
const mobileNav = matchMedia('(max-width: 990px)')
function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? '收起导航' : '展开导航')
}
toggle.hidden = false
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
mobileNav.addEventListener('change', () => setMenu(false))
document.addEventListener('click', event => {
    if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false)
})
nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false)
})
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false)
        toggle.focus()
    }
})

const sections = [...nav.querySelectorAll('.nav-links a[href^="#"]:not([aria-current="page"])')]
    .map(link => ({link, section:document.getElementById(link.hash.slice(1))}))
if (sections.length) {
    let scheduled = false
    function highlightSection() {
        const boundary = nav.offsetHeight + 80
        for (const {link,section} of sections) {
            const {top,bottom} = section.getBoundingClientRect()
            if (top <= boundary && bottom > boundary) link.setAttribute('aria-current','location')
            else link.removeAttribute('aria-current')
        }
        scheduled = false
    }
    function schedule() {
        if (scheduled) return
        scheduled = true
        requestAnimationFrame(highlightSection)
    }
    window.addEventListener('scroll', schedule, {passive:true})
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)
    highlightSection()
}

// Each lesson, progress section and results section has its own image sequence.
const dialog = document.querySelector('.image-dialog')
if (dialog && typeof dialog.showModal === 'function') {
    const viewer = dialog.querySelector('.dialog-canvas')
    const img = viewer.querySelector('img')
    const original = dialog.querySelector('.dialog-original')
    const title = dialog.querySelector('h2')
    const count = dialog.querySelector('.dialog-count')
    const zoom = dialog.querySelector('[data-zoom]')
    const next = dialog.querySelector('[data-next]')
    const prev = dialog.querySelector('[data-previous]')
    const zoomFactor = 2
    const maxDetailWidth = 1440
    let gallery = []
    let index = 0

    function setZoom(active, position) {
        zoom.setAttribute('aria-pressed', String(active))
        zoom.textContent = active ? '适应窗口' : '放大'
        viewer.classList.toggle('is-zoomed', active)
        if (active && img.naturalWidth) {
            const fit = Math.min(viewer.clientWidth, viewer.clientHeight * img.naturalWidth / img.naturalHeight)
            const width = gallery[index].closest('#writing')
                ? img.naturalWidth
                : Math.max(viewer.clientWidth, fit * zoomFactor, Math.min(maxDetailWidth, img.naturalWidth))
            viewer.style.setProperty('--zoom-width', width + 'px')
        }
        viewer.scrollLeft = position ? img.clientWidth * position.x - viewer.clientWidth / 2 : 0
        viewer.scrollTop = position ? img.clientHeight * position.y - viewer.clientHeight / 2 : 0
    }

    function showImage(target) {
        index = (target + gallery.length) % gallery.length
        const link = gallery[index]
        setZoom(false)
        img.alt = link.querySelector('img')?.alt ?? link.dataset.imageAlt
        img.src = link.href
        original.href = link.href
        title.textContent = link.getAttribute('aria-label').replace(/^放大\s*/, '')
        count.textContent = (index + 1) + ' / ' + gallery.length
        prev.disabled = next.disabled = gallery.length < 2
    }

    document.querySelectorAll('[data-enlarge]').forEach(link => {
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return
            event.preventDefault()
            gallery = [...link.closest('.skill-panel, section').querySelectorAll('[data-enlarge]')]
            showImage(gallery.indexOf(link))
            dialog.showModal()
        })
    })
    prev.addEventListener('click', () => showImage(index - 1))
    next.addEventListener('click', () => showImage(index + 1))
    dialog.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || (event.target === viewer && viewer.classList.contains('is-zoomed'))) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            showImage(index + (event.key === 'ArrowRight' ? 1 : -1))
        }
    })
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close()
    })
    zoom.addEventListener('click', () => setZoom(!viewer.classList.contains('is-zoomed')))
    img.addEventListener('click', event => {
        if (viewer.classList.contains('is-zoomed')) return setZoom(false)
        const scale = Math.min(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight)
        setZoom(true, {
            x: .5 + (event.offsetX - img.clientWidth / 2) / (img.naturalWidth * scale),
            y: .5 + (event.offsetY - img.clientHeight / 2) / (img.naturalHeight * scale),
        })
    })
}
