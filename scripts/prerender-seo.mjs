import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  aboutStory,
  aiWorkflowStages,
  earlierRoles,
  education,
  experiences,
  metaCaseStudy,
  profile,
  projects,
  techCategories,
} from '../src/data/portfolioData.js';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const renderSeoSnapshot = () => {
  const aiSections = aiWorkflowStages
    .map(
      (stage) => `
      <article>
        <h3>${escapeHtml(stage.step)} — ${escapeHtml(stage.label)}: ${escapeHtml(stage.headline)}</h3>
        <p>${escapeHtml(stage.summary)}</p>
      </article>`
    )
    .join('');

  const projectSections = projects
    .map(
      (project) => `
      <article>
        <h3>${escapeHtml(project.title)} (${escapeHtml(project.period)})</h3>
        <p>${escapeHtml(project.role)} — ${escapeHtml(project.company)}</p>
        <p>${escapeHtml(project.summary)}</p>
        <ul>${project.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        <p>Technologies: ${escapeHtml(project.stack.join(', '))}</p>
      </article>`
    )
    .join('');

  const stackSections = techCategories
    .map(
      (cat) => `
      <article>
        <h3>${escapeHtml(cat.title)}</h3>
        <p>${escapeHtml(cat.items.join(', '))}</p>
      </article>`
    )
    .join('');

  const experienceSections = experiences
    .map(
      (role) => `
      <article>
        <h3>${escapeHtml(role.title)} — ${escapeHtml(role.company)} (${escapeHtml(role.period)})</h3>
        <p>${escapeHtml(role.summary)}</p>
        <ul>${role.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </article>`
    )
    .join('');

  const earlierList = earlierRoles
    .map(
      (item) =>
        `<li>${escapeHtml(item.period)} — ${escapeHtml(item.title)} at ${escapeHtml(item.company)}: ${escapeHtml(item.focus)}</li>`
    )
    .join('');

  const educationList = education
    .map(
      (item) =>
        `<li>${escapeHtml(item.period)} — ${escapeHtml(item.degree)}, ${escapeHtml(item.institution)}</li>`
    )
    .join('');

  return `
<main class="seo-prerender" aria-label="Kenny Chan Portfolio">
  <header>
    <p>${escapeHtml(profile.role)} · ${escapeHtml(profile.location)}</p>
    <h1>${escapeHtml(profile.name)} — ${escapeHtml(profile.tagline)}</h1>
    <p>${escapeHtml(profile.summary)}</p>
  </header>

  <section id="about">
    <h2>${escapeHtml(aboutStory.heading)}</h2>
    <p>${escapeHtml(aboutStory.lead)}</p>
    ${aboutStory.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
  </section>

  <section id="ai-engineering">
    <h2>AI-Driven Software Engineering Workflow</h2>
    <p>${escapeHtml(metaCaseStudy.description)}</p>
    ${aiSections}
  </section>

  <section id="projects">
    <h2>Selected FinTech, Healthcare &amp; Enterprise Case Studies</h2>
    ${projectSections}
  </section>

  <section id="stack">
    <h2>Technical Stack</h2>
    ${stackSections}
  </section>

  <section id="experience">
    <h2>Work Experience &amp; Education</h2>
    ${experienceSections}
    <h3>Earlier Engineering Foundations</h3>
    <ul>${earlierList}</ul>
    <h3>Education</h3>
    <ul>${educationList}</ul>
  </section>

  <section id="contact">
    <h2>Contact ${escapeHtml(profile.name)}</h2>
    <p>Email: <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></p>
    <p>GitHub: <a href="${escapeHtml(profile.github)}">${escapeHtml(profile.github)}</a></p>
    <p>LinkedIn: <a href="${escapeHtml(profile.linkedin)}">${escapeHtml(profile.linkedin)}</a></p>
    <p>Resume: <a href="${escapeHtml(profile.cvUrl)}">Download CV (PDF)</a></p>
  </section>
</main>`.trim();
};

const distIndexPath = resolve(process.cwd(), 'dist', 'index.html');
const html = readFileSync(distIndexPath, 'utf8');
const marker = '<!--SEO_PRERENDER_SNAPSHOT-->';

if (!html.includes(marker)) {
  throw new Error(`Missing prerender marker ${marker} in dist/index.html`);
}

const updated = html.replace(marker, renderSeoSnapshot());
writeFileSync(distIndexPath, updated, 'utf8');
console.log('✓ Injected static SEO HTML snapshot into dist/index.html');
