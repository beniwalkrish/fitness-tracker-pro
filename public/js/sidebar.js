/**
 * Sidebar loader script
 * Loads the sidebar HTML into pages
 */

async function loadSidebar() {
  try {
    const response = await fetch('/sidebar.html');
    const html = await response.text();
    const container = document.getElementById('sidebar-container');
    if (container) {
      container.innerHTML = html;
      
      // Set active nav item based on current page
      const currentPage = window.location.pathname.split('/')[1] || 'dashboard';
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === currentPage) {
          link.classList.add('active');
        }
      });

      // Logout button
      document.getElementById('logout-btn')?.addEventListener('click', () => {
        window.location.href = '/auth/logout';
      });

      // Load user info
      loadUserInfo();
    }
  } catch (error) {
    console.error('Error loading sidebar:', error);
  }
}

async function loadUserInfo() {
  try {
    const response = await fetch('/api/users/me');
    if (response.ok) {
      const user = await response.json();
      const userNameEl = document.getElementById('user-name');
      const userEmailEl = document.getElementById('user-email');
      const userAvatarEl = document.getElementById('user-avatar');
      
      if (userNameEl) userNameEl.textContent = user.username;
      if (userEmailEl) userEmailEl.textContent = user.email;
      if (userAvatarEl) userAvatarEl.textContent = user.username.charAt(0).toUpperCase();
    }
  } catch (error) {
    console.error('Error loading user info:', error);
  }
}
