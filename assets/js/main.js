/* ========================================
   ThaiSann — Main JavaScript (Auth & Shared)
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // -------- Check Session on Load --------
  checkSession();

  // -------- Login Form Handling --------
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-btn');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Signing in...';
      submitBtn.disabled = true;

      const formData = new FormData(loginForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          // Success
          if (result.isAdmin || (result.user && result.user.isAdmin)) {
            window.location.href = 'admin.html';
          } else {
            window.location.href = 'shop.html';
          }
        } else {
          // Error
          alert(result.error || 'Login failed');
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
        }
      } catch (err) {
        console.error(err);
        alert('An error occurred. Please try again.');
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // -------- Register Form Handling --------
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('register-btn');
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Creating Account...';
      submitBtn.disabled = true;

      const formData = new FormData(registerForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
          // Success
          alert('Account created successfully!');
          window.location.href = 'shop.html';
        } else {
          // Error
          alert(result.error || 'Registration failed');
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
        }
      } catch (err) {
        console.error(err);
        alert('An error occurred. Please try again.');
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

});

// -------- Check Session & Update UI --------
async function checkSession() {
  try {
    const res = await fetch('/api/me');
    const data = await res.json();

    if (data.loggedIn) {
      updateHeaderForUser(data.user);
    }
  } catch (err) {
    console.error('Session check failed:', err);
  }
}

function updateHeaderForUser(user) {
  // Find the login link in nav
  const loginLink = document.querySelector('a[href="login.html"]');

  if (loginLink) {
    // Replace "Login" with "Hi, [Name]"
    loginLink.textContent = `Hi, ${user.firstName}`;
    loginLink.href = '#'; // Prevent generic navigation
    loginLink.classList.add('user-menu-trigger');

    // Create Logout Link
    const logoutLink = document.createElement('a');
    logoutLink.textContent = 'Logout';
    logoutLink.href = '#';
    logoutLink.className = 'nav-link';
    logoutLink.style.marginLeft = '1rem';
    logoutLink.addEventListener('click', handleLogout);

    // Append after the user name
    loginLink.parentNode.appendChild(logoutLink);

    // Also remove the login link's active class if present to avoid confusion
    loginLink.classList.remove('active');
  } else {
    // If on a page without the standard nav structure (like login/register might vary),
    // we can try to find where we are.
    // For now, assume if loginLink isn't found, we might be on a page where we want to redirect if logged in?
    // E.g. if on login.html and logged in, redirect to shop?
    if (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html')) {
      window.location.href = 'shop.html';
    }
  }
}

async function handleLogout(e) {
  e.preventDefault();
  try {
    await fetch('/api/logout', { method: 'POST' });
    window.location.href = 'index.html';
  } catch (err) {
    console.error('Logout failed:', err);
    window.location.reload();
  }
}
