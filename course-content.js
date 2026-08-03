/* ============================================================
   DecodeLabs — Lesson Content Database
   Rich HTML content for every lesson across all courses
   ============================================================ */

'use strict';

const LESSON_CONTENT = {

  // ============================================================
  // FOUNDATIONS — 12 Lessons
  // ============================================================
  foundations: [

    // Lesson 1: Introduction to HTML5
    `<h2>What is HTML5?</h2>
<p>HTML5 is the fifth and current major version of the HyperText Markup Language — the standard language used to structure content on the web. Released as a stable recommendation by the W3C in 2014, HTML5 introduced a wealth of new elements, attributes, and APIs that transformed how we build web pages.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Key Insight</strong>
  <p>HTML5 is not just about new tags — it's a complete platform for building modern web applications, including APIs for audio, video, canvas drawing, offline storage, and more.</p>
</div>

<h3>The Evolution of HTML</h3>
<p>HTML has come a long way since Tim Berners-Lee created the first version in 1991. The journey from HTML 1.0 to HTML5 reflects the web's evolution from simple text documents to rich, interactive applications:</p>
<ul>
  <li><strong>HTML 1.0 (1991)</strong> — Basic text formatting and hyperlinks</li>
  <li><strong>HTML 2.0 (1995)</strong> — Forms and tables added</li>
  <li><strong>HTML 3.2 (1997)</strong> — Scripts, applets, and text flow around images</li>
  <li><strong>HTML 4.01 (1999)</strong> — Stylesheets, scripting, and frames</li>
  <li><strong>HTML5 (2014)</strong> — Semantic elements, multimedia, Canvas, APIs</li>
</ul>

<h3>Core Structure of an HTML5 Document</h3>
<p>Every HTML5 document follows a standard skeleton structure. Understanding this structure is fundamental to building any web page:</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello, World!&lt;/h1&gt;
  &lt;p&gt;This is my first HTML5 page.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Note</strong>
  <p>The <code>&lt;!DOCTYPE html&gt;</code> declaration tells the browser to render the page in standards mode. Unlike previous versions, HTML5's doctype is remarkably simple.</p>
</div>

<h3>What's New in HTML5?</h3>
<p>HTML5 introduced several game-changing features that form the foundation of modern web development:</p>
<ul>
  <li><strong>Semantic Elements</strong> — <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code></li>
  <li><strong>Multimedia</strong> — Native <code>&lt;audio&gt;</code> and <code>&lt;video&gt;</code> without plugins</li>
  <li><strong>Graphics</strong> — <code>&lt;canvas&gt;</code> for 2D drawing, SVG support</li>
  <li><strong>Form Controls</strong> — Date pickers, sliders, color pickers, validation</li>
  <li><strong>APIs</strong> — Geolocation, Drag & Drop, Web Storage, Web Workers</li>
</ul>

<h3>Summary</h3>
<p>HTML5 is the backbone of modern web development. As you progress through this course, you'll learn to leverage its semantic elements for accessibility, its multimedia capabilities for rich content, and its APIs for interactive experiences. Every website you visit is built on HTML — mastering it is your first step to becoming a web developer.</p>`,

    // Lesson 2: Semantic Elements & Document Structure (VIDEO)
    `<h2>Understanding Semantic HTML</h2>
<p>Semantic HTML means using HTML elements that clearly describe their meaning to both the browser and the developer. Instead of using generic <code>&lt;div&gt;</code> tags for everything, semantic elements like <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, and <code>&lt;article&gt;</code> convey the purpose of the content they contain.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Why Semantics Matter</strong>
  <p>Semantic HTML improves accessibility for screen readers, boosts SEO rankings, makes code more maintainable, and helps browsers understand your content structure.</p>
</div>

<h3>Key Semantic Elements</h3>
<ul>
  <li><code>&lt;header&gt;</code> — Introductory content or navigation links</li>
  <li><code>&lt;nav&gt;</code> — Navigation links section</li>
  <li><code>&lt;main&gt;</code> — The dominant content of the document (only one per page)</li>
  <li><code>&lt;article&gt;</code> — Self-contained, independently distributable content</li>
  <li><code>&lt;section&gt;</code> — Thematic grouping of content</li>
  <li><code>&lt;aside&gt;</code> — Tangentially related content (sidebars)</li>
  <li><code>&lt;footer&gt;</code> — Footer information for its nearest ancestor</li>
</ul>

<h3>Summary</h3>
<p>Watch the video above to see semantic HTML in action. You'll learn how to properly structure a complete web page using semantic elements, improving both accessibility and code readability.</p>`,

    // Lesson 3: Forms & Input Types
    `<h2>Building Interactive Forms</h2>
<p>Forms are the primary way users interact with web applications — from login screens to search bars to checkout pages. HTML5 dramatically improved forms with new input types, built-in validation, and better user experience on mobile devices.</p>

<h3>The Form Element</h3>
<p>Every form starts with the <code>&lt;form&gt;</code> element, which wraps all your input fields and controls:</p>
<pre><code>&lt;form action="/submit" method="POST"&gt;
  &lt;label for="name"&gt;Full Name&lt;/label&gt;
  &lt;input type="text" id="name" name="name" required&gt;

  &lt;label for="email"&gt;Email Address&lt;/label&gt;
  &lt;input type="email" id="email" name="email" required&gt;

  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Always Use Labels</strong>
  <p>Every input should have an associated <code>&lt;label&gt;</code> element. This is critical for accessibility — screen readers use labels to describe form fields to users.</p>
</div>

<h3>HTML5 Input Types</h3>
<p>HTML5 introduced many specialized input types that provide better validation and mobile keyboard experiences:</p>
<ul>
  <li><code>type="email"</code> — Validates email format, shows @ keyboard on mobile</li>
  <li><code>type="url"</code> — Validates URL format</li>
  <li><code>type="number"</code> — Numeric input with increment/decrement arrows</li>
  <li><code>type="range"</code> — Slider control for numeric ranges</li>
  <li><code>type="date"</code> — Native date picker in supported browsers</li>
  <li><code>type="color"</code> — Color picker widget</li>
  <li><code>type="tel"</code> — Telephone keyboard on mobile</li>
  <li><code>type="search"</code> — Search-optimized input with clear button</li>
</ul>

<h3>Built-in Validation</h3>
<p>HTML5 provides powerful validation attributes that work without JavaScript:</p>
<pre><code>&lt;input type="text" required minlength="3" maxlength="50"
       pattern="[A-Za-z]+" title="Letters only"&gt;

&lt;input type="number" min="1" max="100" step="5"&gt;

&lt;input type="email" required placeholder="you@example.com"&gt;</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Note</strong>
  <p>While HTML5 validation is great for UX, always validate on the server side too. Client-side validation can be bypassed by tech-savvy users.</p>
</div>

<h3>Summary</h3>
<p>HTML5 forms are powerful out of the box. By choosing the right input types and validation attributes, you can create user-friendly forms that work beautifully on both desktop and mobile — often without writing a single line of JavaScript.</p>`,

    // Lesson 4: CSS Fundamentals & Selectors (VIDEO)
    `<h2>CSS: Styling the Web</h2>
<p>Cascading Style Sheets (CSS) is the language that controls how HTML elements look on screen. From colors and fonts to layouts and animations, CSS transforms raw HTML structure into beautiful, engaging interfaces.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 The Cascade</strong>
  <p>CSS stands for "Cascading" Style Sheets because styles cascade down through the document — later rules override earlier ones, and more specific selectors take priority over general ones.</p>
</div>

<h3>CSS Selectors Overview</h3>
<p>Selectors are how you target HTML elements for styling. Understanding selectors is crucial for writing efficient CSS:</p>
<ul>
  <li><strong>Element selectors</strong> — <code>p { }</code>, <code>h1 { }</code></li>
  <li><strong>Class selectors</strong> — <code>.card { }</code>, <code>.btn--primary { }</code></li>
  <li><strong>ID selectors</strong> — <code>#main-nav { }</code></li>
  <li><strong>Attribute selectors</strong> — <code>input[type="email"] { }</code></li>
  <li><strong>Pseudo-classes</strong> — <code>:hover</code>, <code>:focus</code>, <code>:nth-child()</code></li>
  <li><strong>Pseudo-elements</strong> — <code>::before</code>, <code>::after</code>, <code>::placeholder</code></li>
  <li><strong>Combinators</strong> — Descendant (<code>div p</code>), child (<code>div > p</code>), sibling (<code>h2 + p</code>)</li>
</ul>

<h3>Summary</h3>
<p>Watch the video above for a comprehensive walkthrough of CSS fundamentals. You'll see how to link stylesheets, use selectors effectively, understand specificity, and apply common styling properties.</p>`,

    // Lesson 5: Box Model & Layout Basics
    `<h2>The CSS Box Model</h2>
<p>Every element on a web page is a rectangular box. The CSS Box Model describes how these boxes are sized and spaced. Understanding the box model is essential for creating precise, predictable layouts.</p>

<h3>The Four Layers</h3>
<p>Each box consists of four layers, from inside out:</p>
<ol>
  <li><strong>Content</strong> — The actual text, image, or child elements</li>
  <li><strong>Padding</strong> — Space between the content and the border</li>
  <li><strong>Border</strong> — A line surrounding the padding</li>
  <li><strong>Margin</strong> — Space outside the border, separating elements</li>
</ol>

<pre><code>.box {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px;
  /* Total width = 300 + 40 + 4 + 32 = 376px (content-box) */
}</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Use border-box</strong>
  <p>By default, <code>width</code> only sets the content width. Add <code>box-sizing: border-box</code> to include padding and border in the width calculation. Most modern CSS resets use this globally:</p>
</div>

<pre><code>*, *::before, *::after {
  box-sizing: border-box;
}</code></pre>

<h3>Display Property</h3>
<p>The <code>display</code> property determines how an element participates in layout:</p>
<ul>
  <li><code>display: block</code> — Takes full width, stacks vertically (div, p, h1)</li>
  <li><code>display: inline</code> — Flows with text, no width/height (span, a, strong)</li>
  <li><code>display: inline-block</code> — Inline flow but accepts width/height</li>
  <li><code>display: none</code> — Completely hidden from the page</li>
  <li><code>display: flex</code> — Enables flexbox layout</li>
  <li><code>display: grid</code> — Enables grid layout</li>
</ul>

<h3>Margin Collapse</h3>
<p>A common gotcha: vertical margins between adjacent block elements collapse — only the larger margin is used. For example, if an element has <code>margin-bottom: 20px</code> and the next element has <code>margin-top: 30px</code>, the gap between them is 30px, not 50px.</p>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Note</strong>
  <p>Horizontal margins never collapse. Margin collapse only affects top and bottom margins of block-level elements in normal flow.</p>
</div>

<h3>Summary</h3>
<p>The box model is the foundation of CSS layout. Master <code>box-sizing: border-box</code>, understand margin collapse, and learn the display property to gain full control over element sizing and spacing.</p>`,

    // Lesson 6: CSS Flexbox Deep Dive (VIDEO)
    `<h2>Flexbox: One-Dimensional Layouts</h2>
<p>Flexbox (Flexible Box Layout) is a CSS layout model designed for distributing space and aligning items in a single dimension — either a row or a column. It revolutionized CSS layout by making previously complex tasks like centering, equal-height columns, and responsive reordering straightforward.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 When to Use Flexbox</strong>
  <p>Use Flexbox for one-dimensional layouts (either a row OR a column). For two-dimensional layouts (rows AND columns), use CSS Grid. They work beautifully together!</p>
</div>

<h3>Key Flexbox Properties</h3>
<p><strong>Container properties</strong> (applied to the parent):</p>
<ul>
  <li><code>display: flex</code> — Activates flexbox</li>
  <li><code>flex-direction</code> — row | column | row-reverse | column-reverse</li>
  <li><code>justify-content</code> — Main axis alignment</li>
  <li><code>align-items</code> — Cross axis alignment</li>
  <li><code>flex-wrap</code> — Allow items to wrap to new lines</li>
  <li><code>gap</code> — Space between flex items</li>
</ul>
<p><strong>Item properties</strong> (applied to children):</p>
<ul>
  <li><code>flex-grow</code> — How much an item should grow</li>
  <li><code>flex-shrink</code> — How much an item should shrink</li>
  <li><code>flex-basis</code> — The initial size before growing/shrinking</li>
  <li><code>align-self</code> — Override the container's alignment for this item</li>
</ul>

<h3>Summary</h3>
<p>Watch the video above for a visual, hands-on Flexbox tutorial. You'll build real layouts and see how flex properties interact with each other to create responsive, flexible designs.</p>`,

    // Lesson 7: CSS Grid Mastery
    `<h2>CSS Grid: Two-Dimensional Layouts</h2>
<p>CSS Grid Layout is the most powerful layout system in CSS. Unlike Flexbox which handles one dimension at a time, Grid gives you control over both rows and columns simultaneously, making it perfect for full page layouts and complex component designs.</p>

<h3>Creating a Grid</h3>
<pre><code>.grid-container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 20px;
}</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 The fr Unit</strong>
  <p>The <code>fr</code> (fraction) unit distributes available space proportionally. <code>1fr 2fr 1fr</code> creates three columns where the middle is twice as wide as the sides.</p>
</div>

<h3>Placing Items on the Grid</h3>
<p>You can explicitly place items using line numbers or named areas:</p>
<pre><code>/* Using line numbers */
.header {
  grid-column: 1 / -1;  /* Span all columns */
  grid-row: 1;
}

/* Using named areas */
.grid-container {
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }</code></pre>

<h3>Useful Grid Functions</h3>
<ul>
  <li><code>repeat(3, 1fr)</code> — Shorthand for repeating track sizes</li>
  <li><code>minmax(200px, 1fr)</code> — Set min and max track sizes</li>
  <li><code>auto-fit / auto-fill</code> — Responsive grids without media queries</li>
</ul>

<pre><code>/* Responsive grid that auto-wraps cards */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Grid vs Flexbox</strong>
  <p>Grid and Flexbox are complementary. Use Grid for the overall page layout and major sections. Use Flexbox for component-level alignment within those sections (nav bars, card contents, button groups).</p>
</div>

<h3>Summary</h3>
<p>CSS Grid is essential for modern web layouts. With named areas, the <code>fr</code> unit, and auto-fit/minmax, you can create complex responsive layouts with remarkably little code.</p>`,

    // Lesson 8: Custom Properties & Theming (VIDEO)
    `<h2>CSS Custom Properties (Variables)</h2>
<p>CSS Custom Properties — commonly called CSS variables — let you define reusable values in your stylesheets. They're defined with a <code>--</code> prefix and accessed with the <code>var()</code> function. Unlike preprocessor variables, custom properties are live in the browser and can be updated dynamically with JavaScript.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Design Tokens</strong>
  <p>Custom properties are perfect for creating a design token system — a single source of truth for colors, fonts, spacing, and other design values used across your entire site.</p>
</div>

<h3>Defining and Using Variables</h3>
<pre><code>:root {
  --color-primary: #A8856F;
  --color-background: #F2F0EA;
  --font-heading: 'Inter', sans-serif;
  --space-md: 1rem;
  --radius-lg: 1rem;
}

.card {
  background: var(--color-background);
  font-family: var(--font-heading);
  padding: var(--space-md);
  border-radius: var(--radius-lg);
}</code></pre>

<h3>Summary</h3>
<p>Watch the video above to learn how to build a complete theming system with custom properties, including dark mode toggling and dynamic theme switching with JavaScript.</p>`,

    // Lesson 9: Responsive Design Principles
    `<h2>Designing for Every Screen</h2>
<p>Responsive web design is an approach where your website adapts its layout and content to work on any screen size — from a 4-inch phone to a 32-inch desktop monitor. In a world where over 60% of web traffic comes from mobile devices, responsive design isn't optional — it's essential.</p>

<h3>The Three Pillars</h3>
<ol>
  <li><strong>Fluid Grids</strong> — Use relative units (%, fr, vw) instead of fixed pixels</li>
  <li><strong>Flexible Images</strong> — Images scale within their containers using <code>max-width: 100%</code></li>
  <li><strong>Media Queries</strong> — Apply different styles based on screen characteristics</li>
</ol>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Mobile-First Approach</strong>
  <p>Start by designing for the smallest screen, then add complexity with <code>min-width</code> media queries as the viewport grows. This ensures your base styles are lean and mobile-friendly.</p>
</div>

<h3>The Viewport Meta Tag</h3>
<p>Without this tag, mobile browsers render pages at a desktop width and zoom out. This single line is critical for responsive design:</p>
<pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>

<h3>Fluid Typography</h3>
<p>Use CSS <code>clamp()</code> for font sizes that smoothly scale between a minimum and maximum:</p>
<pre><code>h1 {
  /* Minimum 1.75rem, scales with viewport, max 3.5rem */
  font-size: clamp(1.75rem, 5vw, 3.5rem);
}</code></pre>

<h3>Common Responsive Patterns</h3>
<ul>
  <li><strong>Column Drop</strong> — Multi-column layout stacks into single column on mobile</li>
  <li><strong>Layout Shifter</strong> — Content rearranges completely at breakpoints</li>
  <li><strong>Off-Canvas</strong> — Navigation slides in from the side on mobile</li>
  <li><strong>Mostly Fluid</strong> — Fixed max-width container with fluid margins</li>
</ul>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Note</strong>
  <p>Modern CSS features like <code>auto-fit</code>, <code>minmax()</code>, and container queries are reducing the need for media queries. However, understanding breakpoints is still fundamental.</p>
</div>

<h3>Summary</h3>
<p>Responsive design ensures your website works for everyone, regardless of device. Combine fluid grids, flexible images, and thoughtful breakpoints to create experiences that adapt gracefully to any screen size.</p>`,

    // Lesson 10: Media Queries & Breakpoints (VIDEO)
    `<h2>Media Queries in Practice</h2>
<p>Media queries are CSS rules that apply styles conditionally based on device characteristics — most commonly the viewport width. They are the primary tool for creating responsive layouts that adapt at specific breakpoints.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Content-Based Breakpoints</strong>
  <p>Don't choose breakpoints based on specific devices (iPhone, iPad). Instead, add breakpoints where your content starts to look broken or awkward. Let the design tell you where breakpoints are needed.</p>
</div>

<h3>Media Query Syntax</h3>
<pre><code>/* Mobile-first: base styles are for small screens */
.container {
  padding: 1rem;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
  }
}</code></pre>

<h3>Summary</h3>
<p>Watch the video for a deep dive into media query strategies, including responsive navigation patterns, image optimization per breakpoint, and how to test responsive designs in browser DevTools.</p>`,

    // Lesson 11: Accessibility Best Practices
    `<h2>Building an Accessible Web</h2>
<p>Web accessibility (a11y) means designing and building websites that can be used by everyone, including people with visual, auditory, motor, or cognitive disabilities. Accessibility isn't just a nice-to-have — it's a legal requirement in many jurisdictions and a fundamental aspect of good web development.</p>

<h3>The POUR Principles</h3>
<p>The Web Content Accessibility Guidelines (WCAG) are organized around four principles:</p>
<ol>
  <li><strong>Perceivable</strong> — Content must be presentable in ways users can perceive (alt text, captions, contrast)</li>
  <li><strong>Operable</strong> — Interface must be operable by keyboard, with enough time, no seizure risks</li>
  <li><strong>Understandable</strong> — Content and interface must be understandable (clear language, predictable behavior)</li>
  <li><strong>Robust</strong> — Content must work with current and future assistive technologies</li>
</ol>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Quick Wins</strong>
  <p>You can dramatically improve accessibility with a few simple practices: always add <code>alt</code> text to images, use semantic HTML, ensure 4.5:1 color contrast ratios, and make everything keyboard-navigable.</p>
</div>

<h3>Essential Accessibility Practices</h3>
<pre><code>&lt;!-- Always provide alt text --&gt;
&lt;img src="hero.jpg" alt="Student coding on a laptop"&gt;

&lt;!-- Use ARIA labels when semantic HTML isn't enough --&gt;
&lt;button aria-label="Close menu"&gt;✕&lt;/button&gt;

&lt;!-- Associate labels with inputs --&gt;
&lt;label for="search"&gt;Search courses&lt;/label&gt;
&lt;input type="search" id="search"&gt;

&lt;!-- Use landmark roles --&gt;
&lt;nav role="navigation" aria-label="Main"&gt;...&lt;/nav&gt;
&lt;main role="main"&gt;...&lt;/main&gt;</code></pre>

<h3>Keyboard Navigation</h3>
<p>Many users navigate with keyboards alone. Ensure all interactive elements are focusable and that focus order is logical. Never use <code>outline: none</code> without providing an alternative focus indicator.</p>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Testing Tip</strong>
  <p>Try navigating your website using only the Tab key. If you can't reach or activate every interactive element, you have an accessibility problem.</p>
</div>

<h3>Summary</h3>
<p>Accessibility is not an afterthought — it's a core skill. By using semantic HTML, providing text alternatives, ensuring sufficient contrast, and testing with assistive technologies, you make the web better for everyone.</p>`,

    // Lesson 12: Project: Build a Responsive Portfolio
    `<h2>Capstone Project: Your Responsive Portfolio</h2>
<p>It's time to combine everything you've learned in this phase into a real project — your very own responsive portfolio website. This project will showcase your HTML5 and CSS skills while creating something you can actually use to present your work.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>🚀 Project Goals</strong>
  <p>By the end of this project, you'll have a fully responsive, accessible portfolio website that works beautifully on mobile, tablet, and desktop screens.</p>
</div>

<h3>Project Requirements</h3>
<ol>
  <li><strong>Semantic HTML Structure</strong>
    <ul>
      <li>Use <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code></li>
      <li>Proper heading hierarchy (h1 → h2 → h3)</li>
      <li>Accessible forms with labels</li>
    </ul>
  </li>
  <li><strong>Responsive Layout</strong>
    <ul>
      <li>Mobile-first CSS approach</li>
      <li>CSS Grid for the overall page layout</li>
      <li>Flexbox for component alignment</li>
      <li>At least two meaningful breakpoints</li>
    </ul>
  </li>
  <li><strong>Design System</strong>
    <ul>
      <li>CSS custom properties for colors, fonts, and spacing</li>
      <li>Consistent visual language throughout</li>
    </ul>
  </li>
  <li><strong>Sections to Build</strong>
    <ul>
      <li>Hero/intro section with your name and tagline</li>
      <li>About section with a brief bio</li>
      <li>Projects grid showcasing 3-4 projects (placeholders OK)</li>
      <li>Skills section with a visual skill representation</li>
      <li>Contact form with proper validation attributes</li>
    </ul>
  </li>
</ol>

<h3>Starter Template</h3>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Your Name — Portfolio&lt;/title&gt;
  &lt;link rel="stylesheet" href="portfolio.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;
    &lt;nav aria-label="Main navigation"&gt;
      &lt;!-- Your nav links --&gt;
    &lt;/nav&gt;
  &lt;/header&gt;
  &lt;main&gt;
    &lt;section id="hero"&gt;...&lt;/section&gt;
    &lt;section id="about"&gt;...&lt;/section&gt;
    &lt;section id="projects"&gt;...&lt;/section&gt;
    &lt;section id="contact"&gt;...&lt;/section&gt;
  &lt;/main&gt;
  &lt;footer&gt;...&lt;/footer&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Tip</strong>
  <p>Don't worry about perfection. The goal is to practice what you've learned. You can always iterate and improve your portfolio as you learn more throughout this course.</p>
</div>

<h3>Evaluation Criteria</h3>
<ul>
  <li>✅ Valid, semantic HTML5 structure</li>
  <li>✅ Responsive across mobile, tablet, and desktop</li>
  <li>✅ CSS custom properties for theming</li>
  <li>✅ Accessible — keyboard navigable, proper alt text, good contrast</li>
  <li>✅ Clean, organized code with comments</li>
</ul>

<h3>Summary</h3>
<p>This project is your chance to put everything together. Take your time, experiment with different layouts, and build something you're proud of. You've learned the foundations — now create!</p>`,

  ],


  // ============================================================
  // JAVASCRIPT & INTERACTIVITY — 18 Lessons
  // ============================================================
  'javascript-interactivity': [

    // Lesson 1: JavaScript Fundamentals
    `<h2>Welcome to JavaScript</h2>
<p>JavaScript is the programming language of the web. It runs in every browser and allows you to create dynamic, interactive experiences — from form validation to complex web applications. JavaScript is also used on the server with Node.js, making it one of the most versatile languages in the world.</p>

<h3>Adding JavaScript to HTML</h3>
<p>There are three ways to include JavaScript in your pages:</p>
<pre><code>&lt;!-- 1. Inline (avoid this) --&gt;
&lt;button onclick="alert('Hi!')"&gt;Click Me&lt;/button&gt;

&lt;!-- 2. Internal script --&gt;
&lt;script&gt;
  console.log('Hello from an internal script!');
&lt;/script&gt;

&lt;!-- 3. External file (recommended) --&gt;
&lt;script src="app.js"&gt;&lt;/script&gt;</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Best Practice</strong>
  <p>Always use external JavaScript files. Place <code>&lt;script&gt;</code> tags at the end of <code>&lt;body&gt;</code>, or use the <code>defer</code> attribute to ensure the HTML is parsed before your script runs.</p>
</div>

<h3>The Console</h3>
<p>The browser's developer console is your best friend for learning JavaScript. Open it with <code>F12</code> and use <code>console.log()</code> to output values for debugging:</p>
<pre><code>console.log('Hello, World!');
console.warn('This is a warning');
console.error('Something went wrong');
console.table([{name: 'Alice', age: 25}, {name: 'Bob', age: 30}]);</code></pre>

<h3>Basic Syntax</h3>
<pre><code>// Variables
let message = 'Hello';
const PI = 3.14159;

// Data types
let name = 'Alice';        // String
let age = 25;               // Number
let isStudent = true;       // Boolean
let nothing = null;         // Null
let notDefined;             // Undefined

// Basic operations
let sum = 10 + 5;           // 15
let greeting = 'Hi, ' + name;  // 'Hi, Alice'</code></pre>

<h3>Summary</h3>
<p>JavaScript is essential for modern web development. Start with the fundamentals — variables, data types, and the console — and you'll be building interactive features in no time.</p>`,

    // Lesson 2: Variables, Types & Operators (VIDEO)
    `<h2>Variables, Types & Operators</h2>
<p>Understanding how JavaScript stores and manipulates data is fundamental. This lesson covers the three ways to declare variables, JavaScript's type system, and the operators used to work with values.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 let vs const</strong>
  <p>Use <code>const</code> by default. Only use <code>let</code> when you know the value will change. Never use <code>var</code> in modern code — it has confusing scoping behavior.</p>
</div>

<h3>Key Concepts Covered</h3>
<ul>
  <li><code>let</code>, <code>const</code>, and <code>var</code> — declaration and scoping differences</li>
  <li>Primitive types: String, Number, Boolean, Null, Undefined, Symbol, BigInt</li>
  <li>Type coercion and <code>===</code> vs <code>==</code></li>
  <li>Arithmetic, comparison, and logical operators</li>
  <li>Template literals for string interpolation</li>
</ul>

<h3>Summary</h3>
<p>Watch the video above for an in-depth look at JavaScript's type system, including common pitfalls with type coercion and how to avoid them.</p>`,

    // Lesson 3: Functions & Scope
    `<h2>Functions: Reusable Code Blocks</h2>
<p>Functions are one of the most important concepts in JavaScript. They let you encapsulate a piece of logic, give it a name, and reuse it throughout your program. Understanding functions and scope is key to writing clean, maintainable code.</p>

<h3>Declaring Functions</h3>
<pre><code>// Function declaration
function greet(name) {
  return 'Hello, ' + name + '!';
}

// Function expression
const add = function(a, b) {
  return a + b;
};

// Arrow function (ES6+)
const multiply = (a, b) => a * b;

// Arrow with body
const calculateTax = (price, rate) => {
  const tax = price * rate;
  return price + tax;
};</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Arrow Functions</strong>
  <p>Arrow functions are concise and don't have their own <code>this</code> context. Use them for callbacks and short functions. Use regular functions for methods and constructors.</p>
</div>

<h3>Scope</h3>
<p>Scope determines where variables are accessible in your code:</p>
<ul>
  <li><strong>Global scope</strong> — Variables declared outside any function</li>
  <li><strong>Function scope</strong> — Variables declared with <code>var</code> inside a function</li>
  <li><strong>Block scope</strong> — Variables declared with <code>let</code>/<code>const</code> inside a block <code>{ }</code></li>
</ul>

<pre><code>const globalVar = 'I am global';

function example() {
  const localVar = 'I am local';

  if (true) {
    let blockVar = 'I am block-scoped';
    console.log(blockVar); // ✅ Works
  }
  // console.log(blockVar); // ❌ ReferenceError
}
// console.log(localVar); // ❌ ReferenceError</code></pre>

<h3>Closures</h3>
<p>A closure is a function that remembers the variables from its outer scope even after the outer function has finished:</p>
<pre><code>function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.getCount();  // 2</code></pre>

<h3>Summary</h3>
<p>Functions and scope are the building blocks of JavaScript programs. Master function declarations, understand scope rules, and leverage closures to write powerful, modular code.</p>`,

    // Lesson 4: Arrays & Objects (VIDEO)
    `<h2>Working with Data Structures</h2>
<p>Arrays and objects are the two fundamental data structures in JavaScript. Arrays store ordered lists of values, while objects store key-value pairs. Almost every JavaScript program uses these structures extensively.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Immutable Patterns</strong>
  <p>Prefer methods that return new arrays (<code>map</code>, <code>filter</code>, <code>reduce</code>) over methods that mutate the original (<code>push</code>, <code>splice</code>, <code>sort</code>). This makes your code more predictable.</p>
</div>

<h3>Topics Covered in the Video</h3>
<ul>
  <li>Array creation, indexing, and common methods</li>
  <li><code>map()</code>, <code>filter()</code>, <code>reduce()</code>, <code>find()</code>, <code>some()</code>, <code>every()</code></li>
  <li>Object creation, property access, and computed properties</li>
  <li>Destructuring arrays and objects</li>
  <li>Spread operator for copying and merging</li>
  <li>JSON — serializing and parsing data</li>
</ul>

<h3>Summary</h3>
<p>Watch the video above for hands-on examples of array methods and object patterns that you'll use daily as a JavaScript developer.</p>`,

    // Lesson 5: DOM Selection & Traversal
    `<h2>Accessing the DOM</h2>
<p>The Document Object Model (DOM) is a programming interface that represents your HTML as a tree of objects. JavaScript uses the DOM to read, modify, add, and delete HTML elements dynamically — this is how web pages become interactive.</p>

<h3>Selecting Elements</h3>
<pre><code>// By ID (returns single element)
const header = document.getElementById('main-header');

// By CSS selector (returns first match)
const btn = document.querySelector('.btn--primary');

// By CSS selector (returns all matches as NodeList)
const cards = document.querySelectorAll('.card');

// Iterate over results
cards.forEach(card => {
  console.log(card.textContent);
});</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Use querySelector</strong>
  <p>Prefer <code>querySelector()</code> and <code>querySelectorAll()</code> over older methods like <code>getElementsByClassName()</code>. They accept any CSS selector and return consistent results.</p>
</div>

<h3>Traversing the DOM</h3>
<pre><code>const item = document.querySelector('.list-item');

// Navigate relatives
item.parentElement;       // Parent
item.children;            // Direct children (HTMLCollection)
item.firstElementChild;   // First child element
item.lastElementChild;    // Last child element
item.nextElementSibling;  // Next sibling
item.previousElementSibling; // Previous sibling

// Find within a subtree
item.querySelector('.icon'); // Search only within item</code></pre>

<h3>Reading Element Properties</h3>
<pre><code>const el = document.querySelector('.card');

el.textContent;    // Text only (no HTML)
el.innerHTML;      // HTML string content
el.className;      // Class attribute string
el.classList;       // DOMTokenList of classes
el.id;             // ID attribute
el.getAttribute('data-id'); // Any attribute
el.dataset.id;     // data-* attributes</code></pre>

<h3>Summary</h3>
<p>DOM selection is the gateway to making your pages interactive. Learn to select elements efficiently and traverse the DOM tree to access any element you need.</p>`,

    // Lesson 6: Event Handling (VIDEO)
    `<h2>Responding to User Actions</h2>
<p>Events are actions that happen in the browser — clicks, key presses, form submissions, scroll, and more. Event handling is how you make your web pages respond to what users do, creating truly interactive experiences.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Event Delegation</strong>
  <p>Instead of attaching event listeners to many child elements, attach one listener to the parent and use <code>event.target</code> to determine which child was clicked. This is more performant and works for dynamically added elements.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li><code>addEventListener()</code> — The modern way to handle events</li>
  <li>Common events: click, submit, keydown, input, focus, blur, scroll</li>
  <li>The event object and its properties</li>
  <li><code>event.preventDefault()</code> — Stop default browser behavior</li>
  <li><code>event.stopPropagation()</code> — Stop event bubbling</li>
  <li>Event delegation pattern for efficient handling</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for practical examples of event handling patterns that you'll use in every interactive web application you build.</p>`,

    // Lesson 7: DOM Manipulation
    `<h2>Modifying the Page Dynamically</h2>
<p>DOM manipulation is where JavaScript truly shines — you can create, modify, and remove HTML elements on the fly, transforming static pages into dynamic applications without reloading.</p>

<h3>Creating Elements</h3>
<pre><code>// Create a new element
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = '&lt;h3&gt;New Card&lt;/h3&gt;&lt;p&gt;Card content&lt;/p&gt;';

// Add to the DOM
document.querySelector('.container').appendChild(card);

// Insert at a specific position
container.insertBefore(card, container.firstChild); // At the start
container.insertAdjacentElement('afterbegin', card); // Same thing</code></pre>

<h3>Modifying Elements</h3>
<pre><code>const el = document.querySelector('.title');

// Change content
el.textContent = 'New Title';
el.innerHTML = '&lt;em&gt;Styled&lt;/em&gt; Title';

// Change styles
el.style.color = '#A8856F';
el.style.fontSize = '2rem';

// Toggle classes (preferred over inline styles)
el.classList.add('is-active');
el.classList.remove('is-hidden');
el.classList.toggle('is-expanded');
el.classList.contains('is-active'); // true

// Change attributes
el.setAttribute('data-id', '42');
el.removeAttribute('hidden');</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Prefer classList Over Inline Styles</strong>
  <p>Instead of setting styles directly with <code>el.style</code>, toggle CSS classes. This keeps your styling in CSS and your logic in JavaScript — a cleaner separation of concerns.</p>
</div>

<h3>Removing Elements</h3>
<pre><code>const item = document.querySelector('.to-remove');
item.remove(); // Modern way

// Or from parent
item.parentElement.removeChild(item); // Legacy way</code></pre>

<h3>Performance Tips</h3>
<ul>
  <li>Batch DOM updates using <code>DocumentFragment</code> or build HTML strings</li>
  <li>Minimize reflows by reading layout properties before writing</li>
  <li>Use <code>requestAnimationFrame()</code> for visual updates</li>
</ul>

<h3>Summary</h3>
<p>DOM manipulation is the core of interactive web development. Create, modify, and remove elements dynamically to build responsive UIs that update in real-time based on user actions and data changes.</p>`,

    // Lesson 8: ES6+ Features Overview (VIDEO)
    `<h2>Modern JavaScript Features</h2>
<p>ES6 (ECMAScript 2015) and later versions introduced transformative features that make JavaScript more powerful, readable, and expressive. Understanding these features is essential for writing modern JavaScript.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Browser Support</strong>
  <p>All modern browsers support ES6+ features. For older browsers, use a transpiler like Babel. Most development workflows include this automatically.</p>
</div>

<h3>Key Features Covered</h3>
<ul>
  <li><code>let</code> and <code>const</code> — Block-scoped variable declarations</li>
  <li>Arrow functions — Concise syntax and lexical <code>this</code></li>
  <li>Template literals — String interpolation with backticks</li>
  <li>Destructuring — Extract values from arrays and objects</li>
  <li>Spread/rest operators — <code>...</code> for expanding and collecting</li>
  <li>Default parameters — Function parameter defaults</li>
  <li>Enhanced object literals — Shorthand properties and methods</li>
  <li>Modules — <code>import</code> / <code>export</code> for code organization</li>
  <li>Promises and async/await — Modern async patterns</li>
  <li>Optional chaining (<code>?.</code>) and nullish coalescing (<code>??</code>)</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a rapid tour of ES6+ features with practical examples showing how each one improves your code.</p>`,

    // Lesson 9: Template Literals & Destructuring
    `<h2>Cleaner Syntax for Common Tasks</h2>
<p>Template literals and destructuring are two ES6 features that dramatically reduce boilerplate code. Once you learn them, you'll use them everywhere.</p>

<h3>Template Literals</h3>
<pre><code>const name = 'Alice';
const age = 25;

// Old way
const msg1 = 'Hello, ' + name + '! You are ' + age + ' years old.';

// Template literal
const msg2 = \`Hello, \${name}! You are \${age} years old.\`;

// Multi-line strings
const html = \`
  &lt;div class="card"&gt;
    &lt;h3&gt;\${name}&lt;/h3&gt;
    &lt;p&gt;Age: \${age}&lt;/p&gt;
  &lt;/div&gt;
\`;

// Expressions inside \${}
const message = \`Total: \$\{(price * quantity).toFixed(2)}\`;</code></pre>

<h3>Destructuring</h3>
<pre><code>// Object destructuring
const user = { name: 'Alice', email: 'alice@mail.com', age: 25 };
const { name, email, age } = user;

// With renaming
const { name: userName, email: userEmail } = user;

// With defaults
const { role = 'student' } = user;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second, third] = colors;

// Skipping values
const [, , last] = colors; // 'blue'

// Swap variables
let a = 1, b = 2;
[a, b] = [b, a]; // a=2, b=1</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Function Parameters</strong>
  <p>Destructuring in function parameters is incredibly useful for handling options objects cleanly:</p>
</div>

<pre><code>function createUser({ name, email, role = 'student' }) {
  return { name, email, role, createdAt: new Date() };
}
createUser({ name: 'Bob', email: 'bob@mail.com' });</code></pre>

<h3>Summary</h3>
<p>Template literals and destructuring make your code more readable and concise. They eliminate string concatenation headaches and simplify extracting values from complex data structures.</p>`,

    // Lesson 10: Spread, Rest & Default Params (VIDEO)
    `<h2>Flexible Function Signatures</h2>
<p>The spread and rest operators (both use <code>...</code>) along with default parameters give you powerful tools for writing flexible, expressive functions.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Spread vs Rest</strong>
  <p><strong>Spread</strong> expands an array/object into individual elements. <strong>Rest</strong> collects individual elements into an array. Same syntax (<code>...</code>), opposite directions!</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Spread operator for arrays — copying, merging, and inserting</li>
  <li>Spread operator for objects — shallow cloning, merging with overrides</li>
  <li>Rest parameters — collecting remaining function arguments</li>
  <li>Default parameter values and expressions</li>
  <li>Practical patterns combining spread, rest, and destructuring</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for live coding examples showing how these operators simplify common patterns like copying data, merging options objects, and writing variadic functions.</p>`,

    // Lesson 11: Promises & Async/Await
    `<h2>Asynchronous JavaScript</h2>
<p>JavaScript is single-threaded, meaning it can only do one thing at a time. But web apps need to fetch data, wait for user input, and handle timers without freezing the UI. Promises and async/await are the modern solution to this challenge.</p>

<h3>Promises</h3>
<pre><code>// Creating a promise
const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    const data = { id: 1, name: 'Course Data' };
    resolve(data);   // Success
    // reject(new Error('Failed!')); // Failure
  }, 1000);
});

// Consuming a promise
fetchData
  .then(data => console.log(data))
  .catch(err => console.error(err))
  .finally(() => console.log('Done'));</code></pre>

<h3>Async/Await</h3>
<p>Async/await is syntactic sugar over promises that makes asynchronous code look synchronous:</p>
<pre><code>async function loadUserData() {
  try {
    const response = await fetch('/api/user');
    const user = await response.json();
    console.log(user.name);
    return user;
  } catch (error) {
    console.error('Failed to load:', error);
  }
}</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Error Handling</strong>
  <p>Always wrap <code>await</code> calls in try/catch blocks. Without error handling, a rejected promise will cause an unhandled rejection warning.</p>
</div>

<h3>Parallel Execution</h3>
<pre><code>// Run multiple async operations simultaneously
const [users, posts, comments] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
  fetch('/api/comments').then(r => r.json()),
]);</code></pre>

<h3>Summary</h3>
<p>Promises and async/await are essential for handling asynchronous operations in JavaScript — from API calls to file reading to timers. Master these patterns and you'll handle any async scenario with confidence.</p>`,

    // Lesson 12: Fetch API & HTTP Requests (VIDEO)
    `<h2>Communicating with Servers</h2>
<p>The Fetch API is the modern way to make HTTP requests in JavaScript. It replaced the older XMLHttpRequest with a cleaner, promise-based interface for sending and receiving data.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 JSON is King</strong>
  <p>Most APIs communicate using JSON (JavaScript Object Notation). Always check the response status and parse JSON with <code>response.json()</code> — it returns a promise!</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>GET requests — Fetching data from APIs</li>
  <li>POST requests — Sending data to servers</li>
  <li>PUT/PATCH/DELETE — Updating and removing resources</li>
  <li>Request headers and authentication</li>
  <li>Handling errors and HTTP status codes</li>
  <li>Working with real public APIs</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for hands-on examples using the Fetch API with real public APIs, including proper error handling and common patterns for loading states.</p>`,

    // Lesson 13: Error Handling Patterns
    `<h2>Graceful Error Handling</h2>
<p>Errors are inevitable in software development. What separates good code from great code is how gracefully it handles errors. JavaScript provides several mechanisms for catching, handling, and recovering from errors.</p>

<h3>Try/Catch/Finally</h3>
<pre><code>try {
  const data = JSON.parse(userInput);
  processData(data);
} catch (error) {
  if (error instanceof SyntaxError) {
    console.error('Invalid JSON:', error.message);
    showUserError('Please enter valid JSON');
  } else {
    throw error; // Re-throw unexpected errors
  }
} finally {
  // Always runs — cleanup code
  hideLoadingSpinner();
}</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Don't Swallow Errors</strong>
  <p>An empty <code>catch</code> block silently hides bugs. Always log errors or handle them meaningfully. If you can't handle an error, re-throw it for a higher-level handler.</p>
</div>

<h3>Custom Error Classes</h3>
<pre><code>class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function validateAge(age) {
  if (typeof age !== 'number') {
    throw new ValidationError('age', 'Age must be a number');
  }
  if (age < 0 || age > 150) {
    throw new ValidationError('age', 'Age must be between 0 and 150');
  }
  return true;
}</code></pre>

<h3>Error Handling in Async Code</h3>
<pre><code>// With async/await
async function fetchUser(id) {
  try {
    const res = await fetch(\'/api/users/\' + id);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error('Fetch failed:', err);
    return null; // Graceful fallback
  }
}</code></pre>

<h3>Summary</h3>
<p>Error handling is a skill that improves the reliability and user experience of your applications. Use try/catch strategically, create custom error types for clarity, and always provide graceful fallbacks.</p>`,

    // Lesson 14: Modules & Code Organization (VIDEO)
    `<h2>Organizing Your Codebase</h2>
<p>As applications grow, keeping all code in a single file becomes unmanageable. JavaScript modules let you split code into separate files, each with its own scope, and explicitly share functionality between them.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 ES Modules</strong>
  <p>ES Modules (<code>import</code>/<code>export</code>) are the standard module system in JavaScript. Use <code>type="module"</code> on your script tag to enable them in the browser.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Named exports and imports</li>
  <li>Default exports</li>
  <li>Re-exporting from barrel files</li>
  <li>Dynamic imports with <code>import()</code></li>
  <li>Module patterns and file structure conventions</li>
  <li>Organizing code by feature vs. by type</li>
</ul>

<h3>Summary</h3>
<p>Watch the video to learn practical patterns for organizing JavaScript projects into clean, maintainable module structures.</p>`,

    // Lesson 15: Local Storage & State Management
    `<h2>Persisting Data in the Browser</h2>
<p>Web Storage APIs let you store data locally in the user's browser that persists between page reloads. This is essential for features like saving user preferences, caching data, and maintaining application state.</p>

<h3>localStorage vs sessionStorage</h3>
<pre><code>// localStorage — persists even after browser is closed
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme'); // 'dark'
localStorage.removeItem('theme');
localStorage.clear(); // Remove everything

// sessionStorage — cleared when tab is closed
sessionStorage.setItem('searchQuery', 'javascript');
const query = sessionStorage.getItem('searchQuery');</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 JSON Serialization</strong>
  <p>Web Storage only stores strings. Always <code>JSON.stringify()</code> when saving objects/arrays and <code>JSON.parse()</code> when reading them back.</p>
</div>

<h3>Storing Complex Data</h3>
<pre><code>// Save an object
const user = { name: 'Alice', courses: ['HTML', 'CSS'] };
localStorage.setItem('user', JSON.stringify(user));

// Retrieve and parse
const stored = JSON.parse(localStorage.getItem('user'));
console.log(stored.name); // 'Alice'

// Safe parsing with fallback
function getStoredData(key, fallback = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}</code></pre>

<h3>Summary</h3>
<p>Local storage is a powerful tool for enhancing user experience by remembering preferences and caching data. Use it wisely — it has a ~5MB limit and shouldn't store sensitive information.</p>`,

    // Lesson 16: Form Validation Techniques (VIDEO)
    `<h2>Client-Side Form Validation</h2>
<p>Form validation ensures users enter correct, properly formatted data before submission. Good validation provides instant feedback, prevents server errors, and significantly improves the user experience.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Validate Both Sides</strong>
  <p>Client-side validation improves UX, but server-side validation is required for security. Never trust client-side validation alone — it can be bypassed.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>HTML5 validation attributes (required, pattern, min, max)</li>
  <li>The Constraint Validation API</li>
  <li>Custom validation with <code>setCustomValidity()</code></li>
  <li>Real-time validation on input events</li>
  <li>Styling valid/invalid states with CSS pseudo-classes</li>
  <li>Accessible error messages</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a comprehensive walkthrough of building a validated form from scratch, including real-time feedback, custom error messages, and accessible error announcements.</p>`,

    // Lesson 17: Animation with JavaScript
    `<h2>Bringing Interfaces to Life</h2>
<p>Animations make interfaces feel responsive, guide user attention, and provide visual feedback. While CSS handles many animations, JavaScript gives you fine-grained control for complex, interactive animations.</p>

<h3>requestAnimationFrame</h3>
<pre><code>function animate(timestamp) {
  // Update animation state
  const progress = (timestamp - startTime) / duration;

  if (progress < 1) {
    element.style.transform = \`translateX(\${progress * 300}px)\`;
    requestAnimationFrame(animate);
  } else {
    element.style.transform = 'translateX(300px)';
  }
}

const startTime = performance.now();
const duration = 1000; // 1 second
requestAnimationFrame(animate);</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 CSS vs JavaScript Animations</strong>
  <p>Use CSS for simple transitions (hover effects, fades, slides). Use JavaScript for complex animations that require logic, user interaction, or dynamic values.</p>
</div>

<h3>Web Animations API</h3>
<pre><code>const animation = element.animate([
  { transform: 'scale(1)', opacity: 1 },
  { transform: 'scale(1.2)', opacity: 0.8 },
  { transform: 'scale(1)', opacity: 1 },
], {
  duration: 600,
  easing: 'ease-in-out',
  iterations: 1,
});

animation.onfinish = () => console.log('Animation done!');</code></pre>

<h3>Intersection Observer for Scroll Animations</h3>
<pre><code>const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});</code></pre>

<h3>Summary</h3>
<p>JavaScript animations bring depth and personality to your interfaces. Use <code>requestAnimationFrame</code> for smooth custom animations, the Web Animations API for declarative control, and Intersection Observer for scroll-triggered effects.</p>`,

    // Lesson 18: Project: Interactive Web Application
    `<h2>Capstone Project: Interactive Web App</h2>
<p>Time to put your JavaScript skills to the test! In this project, you'll build a fully functional interactive web application that demonstrates DOM manipulation, event handling, state management, and async operations.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>🚀 Project: Task Manager App</strong>
  <p>Build a task management application with full CRUD operations, local storage persistence, filtering, and smooth animations.</p>
</div>

<h3>Features to Implement</h3>
<ol>
  <li><strong>Add Tasks</strong> — Form with validation to create new tasks</li>
  <li><strong>Display Tasks</strong> — Dynamic list rendering from an array</li>
  <li><strong>Toggle Complete</strong> — Click to mark tasks done/undone</li>
  <li><strong>Delete Tasks</strong> — Remove tasks with confirmation</li>
  <li><strong>Filter Tasks</strong> — All / Active / Completed views</li>
  <li><strong>Persist Data</strong> — Save and load from localStorage</li>
  <li><strong>Search</strong> — Real-time search filtering</li>
  <li><strong>Animations</strong> — Smooth add/remove transitions</li>
</ol>

<h3>Architecture Suggestions</h3>
<pre><code>// State management pattern
const state = {
  tasks: [],
  filter: 'all', // 'all' | 'active' | 'completed'
  searchQuery: '',
};

function render() {
  const filtered = getFilteredTasks();
  renderTaskList(filtered);
  updateStats();
}

function addTask(title) {
  state.tasks.push({
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  });
  saveToStorage();
  render();
}</code></pre>

<h3>Evaluation Criteria</h3>
<ul>
  <li>✅ All CRUD operations working correctly</li>
  <li>✅ Data persists across page refreshes</li>
  <li>✅ Clean, modular JavaScript code</li>
  <li>✅ Proper event handling and delegation</li>
  <li>✅ Smooth animations and transitions</li>
  <li>✅ Responsive design</li>
</ul>

<h3>Summary</h3>
<p>This project combines everything from Phase 2 into a real application. Focus on clean code organization, proper state management, and polished user experience. This is the kind of project that belongs in your portfolio!</p>`,

  ],


  // ============================================================
  // BACKEND & APIs — 15 Lessons
  // ============================================================
  'backend-apis': [

    // Lesson 1
    `<h2>What is Node.js?</h2>
<p>Node.js is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript outside the browser — on servers, command-line tools, and more. It uses an event-driven, non-blocking I/O model that makes it lightweight and efficient for building scalable network applications.</p>

<h3>Why Node.js?</h3>
<ul>
  <li><strong>Same language</strong> — Use JavaScript on both frontend and backend</li>
  <li><strong>Non-blocking I/O</strong> — Handle thousands of concurrent connections efficiently</li>
  <li><strong>Rich ecosystem</strong> — Over 1 million packages on npm</li>
  <li><strong>Fast execution</strong> — V8 engine compiles JS to machine code</li>
</ul>

<h3>Your First Node.js Script</h3>
<pre><code>// hello.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('&lt;h1&gt;Hello from Node.js!&lt;/h1&gt;');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Event Loop</strong>
  <p>Node.js is single-threaded but uses an event loop to handle async operations. Long-running tasks are offloaded to the system kernel or thread pool, so the main thread stays free to handle new requests.</p>
</div>

<h3>Summary</h3>
<p>Node.js extends JavaScript beyond the browser. Understanding its event-driven architecture is key to building fast, scalable backend services.</p>`,

    // Lesson 2 (VIDEO)
    `<h2>NPM: The Package Ecosystem</h2>
<p>npm (Node Package Manager) is the world's largest software registry with over 1 million packages. It comes bundled with Node.js and is your primary tool for managing dependencies, scripts, and project metadata.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 package.json</strong>
  <p>Every Node.js project starts with <code>package.json</code>. It records your project's metadata, dependencies, and scripts. Run <code>npm init -y</code> to create one instantly.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Initializing projects with <code>npm init</code></li>
  <li>Installing and managing dependencies</li>
  <li><code>dependencies</code> vs <code>devDependencies</code></li>
  <li>Semantic versioning (semver)</li>
  <li><code>package-lock.json</code> and deterministic installs</li>
  <li>npm scripts for automation</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a hands-on walkthrough of npm workflows, from project setup to dependency management and custom scripts.</p>`,

    // Lesson 3
    `<h2>Express.js: The Web Framework</h2>
<p>Express.js is the most popular web framework for Node.js. It provides a minimal, flexible foundation for building web applications and APIs with routing, middleware, and template engines.</p>

<h3>Basic Express Server</h3>
<pre><code>const express = require('express');
const app = express();

// Parse JSON bodies
app.use(express.json());

// Define routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ]);
});

// Start server
app.listen(3000, () => {
  console.log('API running on port 3000');
});</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Express is Minimal</strong>
  <p>Express is unopinionated — it gives you building blocks but doesn't force a specific project structure. This flexibility is its greatest strength and why it's been the #1 Node.js framework for over a decade.</p>
</div>

<h3>Summary</h3>
<p>Express simplifies building web servers in Node.js. Master its routing and middleware system and you can build anything from simple APIs to complex web applications.</p>`,

    // Lesson 4 (VIDEO)
    `<h2>Routing & Middleware</h2>
<p>Routing determines how your application responds to client requests at specific endpoints. Middleware functions are the backbone of Express — they process requests in a pipeline before the final response is sent.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Middleware Order Matters</strong>
  <p>Middleware executes in the order it's registered with <code>app.use()</code>. A logging middleware should come before your routes, while an error handler should come after.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Route parameters and query strings</li>
  <li>Route grouping with <code>express.Router()</code></li>
  <li>Built-in middleware: <code>express.json()</code>, <code>express.static()</code></li>
  <li>Custom middleware for logging, auth, and validation</li>
  <li>Error-handling middleware</li>
  <li>Third-party middleware (cors, helmet, morgan)</li>
</ul>

<h3>Summary</h3>
<p>Watch the video to see how to build a clean routing architecture with Express Router and leverage middleware for cross-cutting concerns like authentication and logging.</p>`,

    // Lesson 5
    `<h2>Handling Requests & Responses</h2>
<p>Understanding the request and response objects in Express is fundamental to building APIs. The request contains data from the client, and the response is how your server communicates back.</p>

<h3>The Request Object</h3>
<pre><code>app.post('/api/users', (req, res) => {
  // Request body (parsed JSON)
  const { name, email } = req.body;

  // URL parameters — /api/users/:id
  const userId = req.params.id;

  // Query strings — /api/users?role=admin&page=2
  const { role, page } = req.query;

  // Headers
  const authToken = req.headers.authorization;
  const contentType = req.headers['content-type'];
});</code></pre>

<h3>The Response Object</h3>
<pre><code>// JSON response (most common for APIs)
res.status(200).json({ success: true, data: users });

// Status codes
res.status(201).json({ message: 'Created' }); // Created
res.status(400).json({ error: 'Bad request' }); // Client error
res.status(404).json({ error: 'Not found' });   // Not found
res.status(500).json({ error: 'Server error' }); // Server error

// Redirect
res.redirect('/login');

// Send a file
res.sendFile(path.join(__dirname, 'public', 'index.html'));</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 HTTP Status Codes</strong>
  <p>Use correct status codes: 2xx for success, 3xx for redirects, 4xx for client errors, 5xx for server errors. This helps API consumers handle responses correctly.</p>
</div>

<h3>Summary</h3>
<p>Mastering request parsing and response formatting is essential for building reliable APIs. Use correct status codes and consistent response structures.</p>`,

    // Lesson 6 (VIDEO)
    `<h2>RESTful API Design</h2>
<p>REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use standard HTTP methods and follow conventions that make them intuitive and predictable.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 REST Principles</strong>
  <p>Good REST APIs are resource-oriented (nouns, not verbs), stateless, and use standard HTTP methods: GET (read), POST (create), PUT (replace), PATCH (update), DELETE (remove).</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Resource naming conventions</li>
  <li>CRUD operations mapped to HTTP methods</li>
  <li>Pagination, filtering, and sorting</li>
  <li>API versioning strategies</li>
  <li>HATEOAS and hypermedia</li>
  <li>Common API design mistakes to avoid</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a comprehensive guide to designing clean, intuitive REST APIs that other developers love to use.</p>`,

    // Lesson 7
    `<h2>MongoDB: Document Database</h2>
<p>MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents. Unlike relational databases with rigid table schemas, MongoDB lets you store varied data structures that can evolve over time.</p>

<h3>Documents and Collections</h3>
<pre><code>// A MongoDB document (stored in a "users" collection)
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 28,
  "courses": ["JavaScript", "Node.js"],
  "address": {
    "city": "San Francisco",
    "state": "CA"
  },
  "createdAt": ISODate("2024-01-15T10:30:00Z")
}</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 When to Use MongoDB</strong>
  <p>MongoDB excels with flexible schemas, rapid prototyping, and data with nested structures. Use relational databases (PostgreSQL, MySQL) when you need complex joins, transactions, or strict data integrity.</p>
</div>

<h3>Summary</h3>
<p>MongoDB provides flexibility and scalability for modern applications. Understanding documents, collections, and query patterns is your foundation for building data-driven backends.</p>`,

    // Lesson 8 (VIDEO)
    `<h2>Mongoose: Elegant MongoDB Modeling</h2>
<p>Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution for modeling application data, with built-in validation, query building, and middleware hooks.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Schemas Add Structure</strong>
  <p>While MongoDB is schema-less, Mongoose schemas bring the benefits of defined structure — validation, type casting, and default values — while keeping MongoDB's flexibility.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Connecting to MongoDB with Mongoose</li>
  <li>Defining schemas and models</li>
  <li>Schema types, validation, and defaults</li>
  <li>Virtuals and instance methods</li>
  <li>Middleware (pre/post hooks)</li>
  <li>Population (referencing other documents)</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a complete Mongoose tutorial, from connection setup to advanced features like population and middleware hooks.</p>`,

    // Lesson 9
    `<h2>CRUD Operations in Practice</h2>
<p>CRUD — Create, Read, Update, Delete — represents the four fundamental operations for persistent data. Every data-driven application implements these operations, and building them correctly is essential for a reliable backend.</p>

<h3>Complete CRUD with Express & Mongoose</h3>
<pre><code>const express = require('express');
const router = express.Router();
const User = require('../models/User');

// CREATE
router.post('/', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ (all, with pagination)
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const users = await User.find()
    .skip((page - 1) * limit)
    .limit(limit);
  res.json(users);
});

// READ (single)
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// UPDATE
router.patch('/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id, req.body, { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// DELETE
router.delete('/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});</code></pre>

<h3>Summary</h3>
<p>CRUD operations are the bread and butter of backend development. Master these patterns with Express and Mongoose, and you can build the data layer for any application.</p>`,

    // Lesson 10 (VIDEO)
    `<h2>Securing APIs with JWT</h2>
<p>JSON Web Tokens (JWT) are the standard for implementing stateless authentication in modern APIs. A JWT is a signed token that contains user identity information, eliminating the need for server-side sessions.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Stateless Auth</strong>
  <p>JWTs are self-contained — the server doesn't need to store session data. The token itself contains everything needed to verify the user's identity, making it ideal for scalable, distributed systems.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>JWT structure: header, payload, signature</li>
  <li>Signing and verifying tokens with jsonwebtoken</li>
  <li>Login flow: authenticate → generate token → send to client</li>
  <li>Auth middleware for protecting routes</li>
  <li>Token refresh strategies</li>
  <li>Security best practices (httpOnly cookies, expiration)</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a complete JWT authentication implementation, from login to protected routes to token refresh.</p>`,

    // Lesson 11
    `<h2>Validating & Sanitizing Input</h2>
<p>Never trust user input. Input validation and sanitization are critical security practices that prevent data corruption, injection attacks, and application crashes. Every API endpoint that accepts user data must validate it before processing.</p>

<h3>Validation with Joi</h3>
<pre><code>const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(13).max(120),
  role: Joi.string().valid('student', 'instructor', 'admin')
    .default('student'),
});

// Validation middleware
function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: error.details[0].message
      });
    }
    req.body = value; // Use sanitized values
    next();
  };
}

app.post('/api/users', validate(userSchema), createUser);</code></pre>

<div class="lesson-callout lesson-callout--note">
  <strong>📝 Common Attack Vectors</strong>
  <p>Without validation, your API is vulnerable to SQL/NoSQL injection, XSS attacks, buffer overflows, and type confusion. Validation is your first line of defense.</p>
</div>

<h3>Summary</h3>
<p>Input validation isn't optional — it's a security requirement. Use validation libraries like Joi or express-validator to define clear schemas and catch malformed data before it reaches your business logic.</p>`,

    // Lesson 12 (VIDEO)
    `<h2>Error Handling & Logging</h2>
<p>Production applications need robust error handling and comprehensive logging. When things go wrong (and they will), good error handling prevents crashes, and good logging helps you diagnose and fix issues quickly.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Centralized Error Handling</strong>
  <p>Instead of try/catch in every route, use Express's error-handling middleware to catch all errors in one place. This keeps your routes clean and ensures consistent error responses.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Express error-handling middleware</li>
  <li>Operational vs programming errors</li>
  <li>Custom error classes for API errors</li>
  <li>Structured logging with Winston</li>
  <li>Request logging with Morgan</li>
  <li>Error monitoring in production</li>
</ul>

<h3>Summary</h3>
<p>Watch the video to learn how to build a robust error handling and logging system that makes debugging production issues straightforward.</p>`,

    // Lesson 13
    `<h2>Documenting Your API</h2>
<p>Great documentation is what makes the difference between an API that people love and one they avoid. Swagger (OpenAPI) is the industry standard for describing and documenting REST APIs.</p>

<h3>Swagger/OpenAPI Setup</h3>
<pre><code>const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'DecodeLabs API',
      version: '1.0.0',
      description: 'API documentation for DecodeLabs',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./routes/*.js'], // Path to route files
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Document as You Build</strong>
  <p>Don't wait until the end to write documentation. Add JSDoc comments with Swagger annotations to your route files as you build them — this keeps docs in sync with code.</p>
</div>

<h3>Summary</h3>
<p>Good API documentation saves time for everyone — your team, your API consumers, and your future self. Swagger's interactive UI lets developers test endpoints directly from the docs.</p>`,

    // Lesson 14 (VIDEO)
    `<h2>Deploying to Production</h2>
<p>Deployment is the process of making your application available on the internet. Modern deployment platforms have made this remarkably simple, but understanding the fundamentals helps you debug issues and optimize performance.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Environment Variables</strong>
  <p>Never hardcode secrets (API keys, database URLs, JWT secrets). Use environment variables (<code>process.env</code>) and a <code>.env</code> file for local development. Services like Heroku, Railway, and Vercel provide secure ways to set production environment variables.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Preparing your app for production</li>
  <li>Environment variables and configuration</li>
  <li>Deploying to cloud platforms (Heroku, Railway, Render)</li>
  <li>MongoDB Atlas for cloud databases</li>
  <li>CI/CD basics — automatic deployments from Git</li>
  <li>Health checks and monitoring</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a step-by-step deployment walkthrough, from configuring environment variables to deploying a live API with a cloud database.</p>`,

    // Lesson 15
    `<h2>Capstone Project: Build a REST API</h2>
<p>In this project, you'll build a complete RESTful API for a course management system — applying everything you've learned about Node.js, Express, MongoDB, authentication, and deployment.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>🚀 Project: Course Management API</strong>
  <p>Build a fully functional REST API with user authentication, course CRUD, enrollment management, and progress tracking.</p>
</div>

<h3>API Endpoints to Build</h3>
<pre><code>POST   /api/auth/register  — Create a new user
POST   /api/auth/login     — Authenticate and get JWT

GET    /api/courses        — List all courses
GET    /api/courses/:id    — Get course details
POST   /api/courses        — Create a course (admin)
PATCH  /api/courses/:id    — Update a course (admin)
DELETE /api/courses/:id    — Delete a course (admin)

POST   /api/enrollments    — Enroll in a course
GET    /api/enrollments    — Get user's enrollments
PATCH  /api/enrollments/:id/progress — Update progress</code></pre>

<h3>Evaluation Criteria</h3>
<ul>
  <li>✅ Clean Express project structure (routes, controllers, models, middleware)</li>
  <li>✅ MongoDB with Mongoose schemas and validation</li>
  <li>✅ JWT authentication with protected routes</li>
  <li>✅ Input validation on all endpoints</li>
  <li>✅ Proper error handling and status codes</li>
  <li>✅ API documentation with Swagger</li>
</ul>

<h3>Summary</h3>
<p>This project brings together all backend concepts into a production-quality API. Focus on clean architecture, security, and proper documentation.</p>`,

  ],


  // ============================================================
  // CAPSTONE & LAUNCH — 10 Lessons
  // ============================================================
  'capstone-launch': [

    // Lesson 1
    `<h2>Planning Your Capstone Project</h2>
<p>Great software starts with great planning. Before writing a single line of code, you need to define your project's scope, architecture, and timeline. This lesson walks you through the planning process that professional developers use.</p>

<h3>Define Your Project</h3>
<ol>
  <li><strong>Problem Statement</strong> — What problem does your app solve?</li>
  <li><strong>Target Users</strong> — Who will use it?</li>
  <li><strong>Core Features</strong> — What are the must-have features for v1?</li>
  <li><strong>Nice-to-Haves</strong> — Features to add later if time permits</li>
</ol>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Start Small</strong>
  <p>The biggest mistake in capstone projects is scope creep. Define your MVP (Minimum Viable Product) with 3-5 core features and build that first. You can always add more later.</p>
</div>

<h3>Architecture Planning</h3>
<pre><code>Project Architecture:
├── Frontend (HTML/CSS/JS or React)
│   ├── Pages/Views
│   ├── Components
│   ├── State Management
│   └── API Integration
├── Backend (Node.js/Express)
│   ├── Routes & Controllers
│   ├── Models & Database
│   ├── Authentication
│   └── Middleware
└── Database (MongoDB)
    ├── Collections & Schemas
    └── Relationships</code></pre>

<h3>Summary</h3>
<p>Planning prevents chaos. Invest time upfront to define scope, sketch architecture, and create a realistic timeline — your future self will thank you.</p>`,

    // Lesson 2 (VIDEO)
    `<h2>Setting Up the Full Stack</h2>
<p>A full-stack project requires setting up both a frontend and backend development environment that work together seamlessly. This lesson covers project structure, tool configuration, and the development workflow.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Monorepo vs Separate Repos</strong>
  <p>For capstone projects, a monorepo (single repository with /client and /server folders) is usually simpler. Separate repositories make sense for larger teams and microservices.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Monorepo project structure setup</li>
  <li>Concurrent frontend and backend development</li>
  <li>Proxy configuration for API calls</li>
  <li>Environment variable management</li>
  <li>Development vs production configurations</li>
  <li>Essential tooling: ESLint, Prettier, nodemon</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a step-by-step guide to setting up a complete full-stack development environment from scratch.</p>`,

    // Lesson 3
    `<h2>Frontend Development Sprint</h2>
<p>With your architecture planned and environment set up, it's time to build the frontend. This lesson guides you through a structured sprint to create all the user-facing pages and components of your capstone project.</p>

<h3>Sprint Plan</h3>
<ol>
  <li><strong>Design System</strong> — Define colors, typography, spacing, and components</li>
  <li><strong>Layout Shell</strong> — Build the header, navigation, footer, and page container</li>
  <li><strong>Core Pages</strong> — Home, dashboard, detail views, forms</li>
  <li><strong>Interactivity</strong> — Event handlers, state management, DOM updates</li>
  <li><strong>API Integration</strong> — Connect frontend to backend endpoints</li>
</ol>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Component-Based Thinking</strong>
  <p>Even without a framework, think in components. Build reusable functions for creating cards, lists, modals, and forms. This reduces code duplication and makes your codebase maintainable.</p>
</div>

<h3>API Integration Pattern</h3>
<pre><code>// api.js — Centralized API module
const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(API_BASE + endpoint, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: 'Bearer ' + token }),
    },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const api = {
  getCourses: () => request('/courses'),
  getCourse: (id) => request('/courses/' + id),
  enroll: (courseId) => request('/enrollments', {
    method: 'POST',
    body: JSON.stringify({ courseId }),
  }),
};</code></pre>

<h3>Summary</h3>
<p>A structured frontend sprint keeps you focused and productive. Build the design system first, then the layout, then pages, and finally integrate with the API.</p>`,

    // Lesson 4 (VIDEO)
    `<h2>Backend Integration Sprint</h2>
<p>With the frontend taking shape, it's time to build and connect the backend. This sprint focuses on implementing your API endpoints, setting up the database, and ensuring frontend-backend communication works correctly.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 API-First Development</strong>
  <p>Define your API contract first (endpoints, request/response formats), then build the backend to match. This lets frontend and backend developers work in parallel, or helps you stay organized when doing both.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Implementing API endpoints from your design</li>
  <li>Database setup and seeding with sample data</li>
  <li>CORS configuration for frontend-backend communication</li>
  <li>File upload handling</li>
  <li>Connecting frontend to live API endpoints</li>
  <li>Debugging common integration issues</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a guided backend integration sprint, including common pitfalls and debugging strategies for full-stack applications.</p>`,

    // Lesson 5
    `<h2>Database Design & Modeling</h2>
<p>Good database design is the foundation of a reliable application. This lesson covers how to model your data effectively, design relationships between entities, and optimize for the queries your application will make.</p>

<h3>Schema Design Principles</h3>
<pre><code>// User Schema
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['student', 'instructor'], default: 'student' },
  enrollments: [{ type: Schema.Types.ObjectId, ref: 'Enrollment' }],
  createdAt: { type: Date, default: Date.now },
});

// Enrollment Schema (join table pattern)
const enrollmentSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  progress: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'completed'], default: 'active' },
});</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Embed vs Reference</strong>
  <p>In MongoDB, embed data that's always accessed together (user + address). Reference data that's shared or accessed independently (user → courses). When in doubt, start with references — they're easier to change later.</p>
</div>

<h3>Summary</h3>
<p>Database design decisions affect everything downstream. Take time to model your data correctly, and your application will be faster, more reliable, and easier to extend.</p>`,

    // Lesson 6 (VIDEO)
    `<h2>Authentication & Authorization Flow</h2>
<p>Implementing secure authentication and authorization is one of the most critical aspects of any full-stack application. This lesson covers the complete auth flow from user registration to role-based access control.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Auth vs Authz</strong>
  <p><strong>Authentication</strong> verifies identity ("who are you?"). <strong>Authorization</strong> controls access ("what can you do?"). Both are essential, and they're implemented differently.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Registration with password hashing (bcrypt)</li>
  <li>Login flow with JWT generation</li>
  <li>Token storage strategies (httpOnly cookies vs localStorage)</li>
  <li>Auth middleware for protecting routes</li>
  <li>Role-based access control (RBAC)</li>
  <li>Handling token expiration and refresh</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for a complete implementation of a secure auth system, including common security pitfalls and best practices.</p>`,

    // Lesson 7
    `<h2>Testing Your Application</h2>
<p>Testing ensures your application works correctly and continues to work as you make changes. A solid testing strategy catches bugs before they reach users and gives you confidence to refactor and add features.</p>

<h3>Types of Tests</h3>
<ul>
  <li><strong>Unit Tests</strong> — Test individual functions in isolation</li>
  <li><strong>Integration Tests</strong> — Test how components work together</li>
  <li><strong>End-to-End Tests</strong> — Test complete user workflows</li>
</ul>

<h3>API Testing with Jest</h3>
<pre><code>const request = require('supertest');
const app = require('../app');

describe('GET /api/courses', () => {
  it('should return a list of courses', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should return 401 for protected routes without token', async () => {
    const res = await request(app).post('/api/courses');
    expect(res.status).toBe(401);
  });
});</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Test the Important Stuff</strong>
  <p>100% test coverage is rarely worth the effort. Focus on testing business logic, API endpoints, and edge cases. Don't waste time testing framework functionality.</p>
</div>

<h3>Summary</h3>
<p>Testing is a professional skill. Start with the testing patterns that give you the most confidence, and expand your test suite as your application grows.</p>`,

    // Lesson 8 (VIDEO)
    `<h2>Optimizing Performance</h2>
<p>Performance directly impacts user experience and business metrics. Slow applications lose users. This lesson covers practical optimization techniques for both frontend and backend performance.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Measure First</strong>
  <p>Don't optimize blindly. Use tools like Lighthouse, Chrome DevTools, and server-side profiling to identify actual bottlenecks before spending time on optimizations.</p>
</div>

<h3>Topics Covered</h3>
<ul>
  <li>Frontend: Image optimization, lazy loading, code splitting</li>
  <li>Frontend: Minimizing repaints and reflows</li>
  <li>Backend: Database query optimization and indexing</li>
  <li>Backend: Caching strategies (Redis, in-memory)</li>
  <li>Network: Compression, CDN, HTTP/2</li>
  <li>Measuring performance with Lighthouse</li>
</ul>

<h3>Summary</h3>
<p>Watch the video for practical performance optimization techniques with before-and-after measurements showing the impact of each optimization.</p>`,

    // Lesson 9
    `<h2>Git Workflow & Collaboration</h2>
<p>Git is the version control system used by virtually every software team. Understanding Git workflows is essential for collaborating with other developers and managing your codebase professionally.</p>

<h3>Essential Git Commands</h3>
<pre><code># Daily workflow
git status                    # Check what's changed
git add .                     # Stage all changes
git commit -m "feat: add login page"  # Commit with message
git push origin main          # Push to remote

# Branching
git checkout -b feature/auth  # Create and switch to new branch
git merge feature/auth        # Merge branch into current
git branch -d feature/auth    # Delete branch after merge

# Collaboration
git pull origin main          # Fetch and merge remote changes
git fetch                     # Download remote changes without merging
git stash                     # Temporarily save uncommitted changes</code></pre>

<div class="lesson-callout lesson-callout--tip">
  <strong>💡 Commit Messages</strong>
  <p>Use conventional commit messages: <code>feat:</code> for features, <code>fix:</code> for bugs, <code>docs:</code> for documentation, <code>refactor:</code> for refactoring. This makes your git history readable and enables automated changelogs.</p>
</div>

<h3>Feature Branch Workflow</h3>
<ol>
  <li>Create a branch from <code>main</code> for each feature or fix</li>
  <li>Make commits on your branch as you work</li>
  <li>Open a Pull Request for code review</li>
  <li>Address feedback and make changes</li>
  <li>Merge into <code>main</code> after approval</li>
</ol>

<h3>Summary</h3>
<p>Git mastery is a non-negotiable skill for professional developers. Learn the branching workflow, write clear commit messages, and practice resolving merge conflicts.</p>`,

    // Lesson 10
    `<h2>Capstone Launch: Your Full-Stack Project</h2>
<p>This is it — the final project that brings together everything you've learned across all four phases of DecodeLabs. You'll build, test, deploy, and present a complete full-stack web application.</p>

<div class="lesson-callout lesson-callout--tip">
  <strong>🚀 Your Portfolio Centerpiece</strong>
  <p>This project will be the centerpiece of your developer portfolio. Build something you're genuinely proud of — something that demonstrates your technical skills and problem-solving ability.</p>
</div>

<h3>Project Requirements</h3>
<ol>
  <li><strong>Frontend</strong>
    <ul>
      <li>Responsive, accessible design</li>
      <li>Multiple pages/views</li>
      <li>Dynamic content from API</li>
      <li>Form handling with validation</li>
    </ul>
  </li>
  <li><strong>Backend</strong>
    <ul>
      <li>RESTful API with Express</li>
      <li>MongoDB database with Mongoose</li>
      <li>JWT authentication</li>
      <li>Input validation and error handling</li>
    </ul>
  </li>
  <li><strong>DevOps</strong>
    <ul>
      <li>Git version control with clean history</li>
      <li>Deployed to a cloud platform</li>
      <li>Environment variable management</li>
      <li>README with setup instructions</li>
    </ul>
  </li>
</ol>

<h3>Presentation Checklist</h3>
<ul>
  <li>✅ Live demo of all features</li>
  <li>✅ Code walkthrough of key architectural decisions</li>
  <li>✅ Discussion of challenges faced and how you solved them</li>
  <li>✅ Future improvements and next steps</li>
</ul>

<h3>Congratulations!</h3>
<p>Completing this capstone means you've built a real full-stack application from the ground up. You've learned HTML, CSS, JavaScript, Node.js, Express, MongoDB, and professional development practices. You're ready to take on real-world development challenges. Welcome to the developer community! 🎓</p>`,

  ],

};
