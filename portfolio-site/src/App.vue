<template>
  <div class="min-h-screen">
    <header class="navbar">
      <RouterLink to="/" class="brand" aria-label="Larrayne, home" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M24 34C19 27 9 23 10 14c.5-5 5-6 9-2 2 2 4 5 5 9 1-4 3-7 5-9 4-4 8.5-3 9 2 1 9-9 13-14 20Z" stroke="currentColor" stroke-width="1.3"/><path d="M20 14v21h10M17 38h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>
        <span class="brand-copy">
          <span class="brand-title">Larrayne<span class="brand-accent">.dev</span></span>
          <span class="brand-subtitle">SOFTWARE ENGINEER &amp; TEST ANALYST</span>
        </span>
      </RouterLink>
      <button class="nav-toggle" type="button" :aria-expanded="menuOpen" aria-controls="primary-navigation" :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'" @click="menuOpen = !menuOpen">
        <span aria-hidden="true">{{ menuOpen ? 'Close' : 'Menu' }}</span>
      </button>
      <nav id="primary-navigation" class="nav-menu" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
        <RouterLink to="/" class="nav-link" @click="closeMenu">Home</RouterLink>
        <RouterLink to="/about" class="nav-link" @click="closeMenu">About</RouterLink>
        <RouterLink to="/skills" class="nav-link" @click="closeMenu">Skills</RouterLink>
        <RouterLink to="/projects" class="nav-link" @click="closeMenu">Projects</RouterLink>
        <RouterLink to="/experience" class="nav-link" @click="closeMenu">Experience</RouterLink>
        <RouterLink to="/contact" class="nav-link" @click="closeMenu">Contact</RouterLink>
      </nav>
      <a class="nav-cta" href="mailto:lorrainerangolo@gmail.com?subject=CV%20request" aria-label="Request Larrayne's resume">Resume <span aria-hidden="true">↓</span></a>
    </header>
    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in"><component :is="Component" /></Transition>
      </RouterView>
    </main>
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-brand-lockup">
          <span class="footer-mark" aria-hidden="true">♡</span>
          <div><p class="footer-brand">Larrayne<span>.dev</span></p><p class="footer-note">Software Engineer &amp; Test Analyst</p></div>
        </div>
        <p class="footer-mantra">Build · Test · Innovate <span>♡</span></p>
        <div class="footer-links">
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a href="https://github.com/Larrayne" target="_blank" rel="noopener noreferrer" aria-label="GitHub">⌘</a>
          <a href="mailto:lorrainerangolo@gmail.com" aria-label="Email">✉</a>
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 Larrayne.dev. All rights reserved.</span><span>Code&nbsp; · &nbsp;Test&nbsp; · &nbsp;Innovate&nbsp; ♥</span></div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const menuOpen = ref(false)
const closeMenu = () => { menuOpen.value = false }
</script>
