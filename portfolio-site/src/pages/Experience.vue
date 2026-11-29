<template>
  <section class="page editorial-page experience-page">
    <div class="page-container">
      <div class="experience-layout">
        <div class="experience-intro">
          <p class="section-eyebrow">WORK EXPERIENCE</p>
          <h1 class="section-title editorial-title">My Professional Journey</h1>
          <p>Hands-on experience in software testing, development and quality assurance, with a passion for delivering high-quality solutions.</p>
          <RouterLink to="/contact" class="btn-primary">Let’s connect <span>→</span></RouterLink>
        </div>

        <div class="timeline">
          <article class="timeline-item">
            <span class="timeline-dot"></span>
            <p class="timeline-date">2025 – Present</p>
            <h2>Software Engineer &amp; Test Analyst</h2>
            <h3>@ QLink</h3>
            <ul>
              <li>Mandate testing (MMS &amp; DebitCheck)</li>
              <li>API / UI / Regression testing</li>
              <li>Test automation (Selenium, Gauge)</li>
            </ul>
          </article>

          <article class="timeline-item">
            <span class="timeline-dot"></span>
            <p class="timeline-date">2024 – 2024</p>
            <h2>WeThinkCode Internship</h2>
            <ul>
              <li>API Testing</li>
              <li>Quasar &amp; Vue 3 Development</li>
            </ul>
          </article>

          <article class="timeline-item">
            <span class="timeline-dot"></span>
            <p class="timeline-date">EDUCATION</p>
            <h2>Software Development &amp; Testing</h2>
            <p>NQF Level 5</p>
          </article>
        </div>

        <div class="experience-art">
          <img :src="heroImage" alt="Books and laptop representing software development and testing"/>
          <span>Code.<br>Test.<br>Grow. ♡</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import heroImage from '../assets/hero-reference.jpg'
</script>