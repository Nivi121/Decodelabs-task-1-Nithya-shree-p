/* ============================================================
   DecodeLabs — Shared Auth Utilities
   Used across: index.html, login.html, profile.html
   ============================================================ */

'use strict';

const Auth = {
  // --- User Storage ---
  getUsers() {
    return JSON.parse(localStorage.getItem('decodelabs_users') || '[]');
  },

  saveUsers(users) {
    localStorage.setItem('decodelabs_users', JSON.stringify(users));
  },

  findUser(email) {
    return this.getUsers().find(u => u.email === email);
  },

  updateUser(email, updates) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.email === email);
    if (idx === -1) return false;
    Object.assign(users[idx], updates);
    this.saveUsers(users);
    // Update session if the logged-in user was updated
    const session = this.getSession();
    if (session && session.email === email) {
      this.setSession({
        name: updates.name || users[idx].name,
        email: updates.email || users[idx].email,
      });
    }
    return true;
  },

  deleteUser(email) {
    const users = this.getUsers().filter(u => u.email !== email);
    this.saveUsers(users);
    this.clearSession();
  },

  // --- Session ---
  setSession(user) {
    localStorage.setItem('decodelabs_session', JSON.stringify(user));
  },

  getSession() {
    const s = localStorage.getItem('decodelabs_session');
    return s ? JSON.parse(s) : null;
  },

  clearSession() {
    localStorage.removeItem('decodelabs_session');
  },

  isLoggedIn() {
    const s = this.getSession();
    return !!(s && s.name && s.email);
  },

  // --- Helpers ---
  getInitials(name) {
    return name
      .split(' ')
      .map(w => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  },

  // ============================================================
  // COURSES CATALOG
  // ============================================================
  COURSES: [
    {
      id: 'foundations',
      title: 'Foundations',
      phase: '01',
      duration: 'Weeks 1–3',
      description: 'Master semantic HTML5, modern CSS (Grid, Flexbox, custom properties), responsive design principles, and accessibility best practices.',
      tags: ['HTML5', 'CSS3', 'Responsive', 'A11y'],
      level: 'Beginner',
      totalLessons: 12,
      lessons: [
        { title: 'Introduction to HTML5', type: 'article', duration: '8 min read' },
        { title: 'Semantic Elements & Document Structure', type: 'video', duration: '14 min', videoId: 'kX3TfdUqpuU' },
        { title: 'Forms & Input Types', type: 'article', duration: '10 min read' },
        { title: 'CSS Fundamentals & Selectors', type: 'video', duration: '12 min', videoId: '1PnVor36_40' },
        { title: 'Box Model & Layout Basics', type: 'article', duration: '9 min read' },
        { title: 'CSS Flexbox Deep Dive', type: 'video', duration: '15 min', videoId: 'JJSoEo8JSnc' },
        { title: 'CSS Grid Mastery', type: 'article', duration: '12 min read' },
        { title: 'Custom Properties & Theming', type: 'video', duration: '10 min', videoId: 'GF8aoDqebsQ' },
        { title: 'Responsive Design Principles', type: 'article', duration: '11 min read' },
        { title: 'Media Queries & Breakpoints', type: 'video', duration: '13 min', videoId: 'yU7jJ3NbPdA' },
        { title: 'Accessibility Best Practices', type: 'article', duration: '10 min read' },
        { title: 'Project: Build a Responsive Portfolio', type: 'article', duration: '15 min read' },
      ],
    },
    {
      id: 'javascript-interactivity',
      title: 'JavaScript & Interactivity',
      phase: '02',
      duration: 'Weeks 4–7',
      description: 'Deep-dive into JavaScript fundamentals, DOM manipulation, async programming, and build interactive UIs with clean, modular code.',
      tags: ['JavaScript', 'ES6+', 'DOM APIs', 'Async'],
      level: 'Intermediate',
      totalLessons: 18,
      lessons: [
        { title: 'JavaScript Fundamentals', type: 'article', duration: '10 min read' },
        { title: 'Variables, Types & Operators', type: 'video', duration: '16 min', videoId: 'edlFjlzxkSI' },
        { title: 'Functions & Scope', type: 'article', duration: '12 min read' },
        { title: 'Arrays & Objects', type: 'video', duration: '14 min', videoId: 'oigfaZ5ApsM' },
        { title: 'DOM Selection & Traversal', type: 'article', duration: '9 min read' },
        { title: 'Event Handling', type: 'video', duration: '11 min', videoId: 'XF1_MlZ5l6M' },
        { title: 'DOM Manipulation', type: 'article', duration: '11 min read' },
        { title: 'ES6+ Features Overview', type: 'video', duration: '18 min', videoId: 'NCwa_xi0Uuc' },
        { title: 'Template Literals & Destructuring', type: 'article', duration: '8 min read' },
        { title: 'Spread, Rest & Default Params', type: 'video', duration: '10 min', videoId: 'iLx4ma8ZqvQ' },
        { title: 'Promises & Async/Await', type: 'article', duration: '14 min read' },
        { title: 'Fetch API & HTTP Requests', type: 'video', duration: '12 min', videoId: 'cuEtnrL9-H0' },
        { title: 'Error Handling Patterns', type: 'article', duration: '9 min read' },
        { title: 'Modules & Code Organization', type: 'video', duration: '13 min', videoId: 'cRHQNNcYf6s' },
        { title: 'Local Storage & State Management', type: 'article', duration: '10 min read' },
        { title: 'Form Validation Techniques', type: 'video', duration: '11 min', videoId: 'In0nB0ABaUk' },
        { title: 'Animation with JavaScript', type: 'article', duration: '12 min read' },
        { title: 'Project: Interactive Web Application', type: 'article', duration: '18 min read' },
      ],
    },
    {
      id: 'backend-apis',
      title: 'Backend & APIs',
      phase: '03',
      duration: 'Weeks 8–10',
      description: 'Build RESTful services with Node.js and Express, connect databases, implement authentication, and learn deployment fundamentals.',
      tags: ['Node.js', 'Express', 'REST', 'MongoDB'],
      level: 'Intermediate',
      totalLessons: 15,
      lessons: [
        { title: 'Introduction to Node.js', type: 'article', duration: '10 min read' },
        { title: 'NPM & Package Management', type: 'video', duration: '12 min', videoId: 'P3aKRdUyr0s' },
        { title: 'Express.js Fundamentals', type: 'article', duration: '11 min read' },
        { title: 'Routing & Middleware', type: 'video', duration: '14 min', videoId: 'lY6icfhap2o' },
        { title: 'Request & Response Handling', type: 'article', duration: '9 min read' },
        { title: 'RESTful API Design Principles', type: 'video', duration: '13 min', videoId: '-MTSQjw5DrM' },
        { title: 'MongoDB Fundamentals', type: 'article', duration: '12 min read' },
        { title: 'Mongoose ODM', type: 'video', duration: '15 min', videoId: 'DZBGEVgL2eE' },
        { title: 'CRUD Operations', type: 'article', duration: '10 min read' },
        { title: 'Authentication with JWT', type: 'video', duration: '16 min', videoId: '7Q17ubqLfaM' },
        { title: 'Input Validation & Sanitization', type: 'article', duration: '9 min read' },
        { title: 'Error Handling & Logging', type: 'video', duration: '11 min', videoId: 'DyqVqaf1KnA' },
        { title: 'API Documentation with Swagger', type: 'article', duration: '10 min read' },
        { title: 'Deployment to Production', type: 'video', duration: '14 min', videoId: 'l134cBAJCuc' },
        { title: 'Project: Build a REST API', type: 'article', duration: '16 min read' },
      ],
    },
    {
      id: 'capstone-launch',
      title: 'Capstone & Launch',
      phase: '04',
      duration: 'Weeks 11–12',
      description: 'Combine everything into a full-stack capstone project. Get code reviews, polish your portfolio, and prepare for your first developer role.',
      tags: ['Full Stack', 'Git', 'Deploy', 'Portfolio'],
      level: 'Advanced',
      totalLessons: 10,
      lessons: [
        { title: 'Project Planning & Architecture', type: 'article', duration: '11 min read' },
        { title: 'Setting Up the Full Stack', type: 'video', duration: '15 min', videoId: 'nu_pCVPKzTk' },
        { title: 'Frontend Development Sprint', type: 'article', duration: '13 min read' },
        { title: 'Backend Integration Sprint', type: 'video', duration: '14 min', videoId: '7CqJlxBYj-M' },
        { title: 'Database Design & Modeling', type: 'article', duration: '10 min read' },
        { title: 'Authentication & Authorization Flow', type: 'video', duration: '16 min', videoId: 'mbsmsi7l3r4' },
        { title: 'Testing Strategies', type: 'article', duration: '12 min read' },
        { title: 'Performance Optimization', type: 'video', duration: '13 min', videoId: '0fONene3OIA' },
        { title: 'Git Workflow & Collaboration', type: 'article', duration: '9 min read' },
        { title: 'Project: Full-Stack Capstone Launch', type: 'article', duration: '18 min read' },
      ],
    },
  ],

  // --- Course Enrollment ---
  _getEnrollmentKey(email) {
    return `decodelabs_enrollments_${email}`;
  },

  getEnrolledCourses(email) {
    if (!email) {
      const s = this.getSession();
      email = s ? s.email : null;
    }
    if (!email) return [];
    return JSON.parse(localStorage.getItem(this._getEnrollmentKey(email)) || '[]');
  },

  _saveEnrollments(email, enrollments) {
    localStorage.setItem(this._getEnrollmentKey(email), JSON.stringify(enrollments));
  },

  isEnrolled(courseId, email) {
    const enrolled = this.getEnrolledCourses(email);
    return enrolled.some(c => c.id === courseId);
  },

  enrollCourse(courseId) {
    const session = this.getSession();
    if (!session) return false;

    const course = this.COURSES.find(c => c.id === courseId);
    if (!course) return false;

    const enrollments = this.getEnrolledCourses(session.email);
    if (enrollments.some(c => c.id === courseId)) return false; // already enrolled

    enrollments.push({
      id: course.id,
      title: course.title,
      phase: course.phase,
      duration: course.duration,
      tags: course.tags,
      level: course.level,
      totalLessons: course.totalLessons,
      completedLessons: 0,
      lessonsCompleted: [], // array of lesson indices
      progress: 0,
      enrolledAt: new Date().toISOString(),
      status: 'enrolled', // enrolled | in-progress | completed
    });

    this._saveEnrollments(session.email, enrollments);
    return true;
  },

  unenrollCourse(courseId) {
    const session = this.getSession();
    if (!session) return false;

    let enrollments = this.getEnrolledCourses(session.email);
    enrollments = enrollments.filter(c => c.id !== courseId);
    this._saveEnrollments(session.email, enrollments);
    return true;
  },

  toggleLesson(courseId, lessonIndex) {
    const session = this.getSession();
    if (!session) return false;

    const enrollments = this.getEnrolledCourses(session.email);
    const course = enrollments.find(c => c.id === courseId);
    if (!course) return false;

    if (!course.lessonsCompleted) course.lessonsCompleted = [];

    const idx = course.lessonsCompleted.indexOf(lessonIndex);
    if (idx === -1) {
      course.lessonsCompleted.push(lessonIndex);
    } else {
      course.lessonsCompleted.splice(idx, 1);
    }

    course.completedLessons = course.lessonsCompleted.length;
    course.progress = Math.round((course.completedLessons / course.totalLessons) * 100);

    if (course.progress === 100) course.status = 'completed';
    else if (course.progress > 0) course.status = 'in-progress';
    else course.status = 'enrolled';

    this._saveEnrollments(session.email, enrollments);
    return true;
  },

  updateCourseProgress(courseId, completedLessons) {
    const session = this.getSession();
    if (!session) return false;

    const enrollments = this.getEnrolledCourses(session.email);
    const course = enrollments.find(c => c.id === courseId);
    if (!course) return false;

    course.completedLessons = Math.min(completedLessons, course.totalLessons);
    course.progress = Math.round((course.completedLessons / course.totalLessons) * 100);

    if (course.progress === 100) course.status = 'completed';
    else if (course.progress > 0) course.status = 'in-progress';
    else course.status = 'enrolled';

    this._saveEnrollments(session.email, enrollments);
    return true;
  },

  // --- Nav Auth State (shared across pages) ---
  renderNavAuthState(navListSelector) {
    const session = this.getSession();
    const navList = document.querySelector(navListSelector);
    if (!navList) return;

    // Find or create the auth <li>
    let authLi = navList.querySelector('[data-auth-item]');
    if (!authLi) {
      authLi = document.createElement('li');
      authLi.setAttribute('data-auth-item', '');
      navList.appendChild(authLi);
    }

    if (session && session.name && session.email) {
      const initials = this.getInitials(session.name);
      authLi.innerHTML = `
        <div class="user-avatar-wrapper" id="user-avatar-wrapper">
          <button class="user-avatar-btn" id="user-avatar-btn" aria-label="User menu" title="${session.name}">
            ${initials}
          </button>
          <div class="user-dropdown" id="user-dropdown">
            <div class="user-dropdown__header">
              <div class="user-dropdown__name">${session.name}</div>
              <div class="user-dropdown__email">${session.email}</div>
            </div>
            <div class="user-dropdown__divider"></div>
            <a href="profile" class="user-dropdown__item">
              <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              My Profile
            </a>
            <a href="profile#settings" class="user-dropdown__item">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
              Settings
            </a>
            <div class="user-dropdown__divider"></div>
            <button class="user-dropdown__item" id="logout-btn">
              <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Log Out
            </button>
          </div>
        </div>
      `;

      const wrapper = authLi.querySelector('#user-avatar-wrapper');
      const avatarBtn = wrapper.querySelector('#user-avatar-btn');
      const dropdown = wrapper.querySelector('#user-dropdown');
      const logoutBtn = authLi.querySelector('#logout-btn');

      avatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('is-visible');
      });

      document.addEventListener('click', () => {
        dropdown.classList.remove('is-visible');
      });

      logoutBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Auth.clearSession();
        window.location.href = '/';
      });
    } else {
      authLi.innerHTML = `<a href="login" class="primary-nav__cta" id="nav-auth-btn">Get Started</a>`;
    }
  }
};
