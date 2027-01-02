import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithRedirect,
    getRedirectResult,
    GoogleAuthProvider,
    updateProfile,
    signOut
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

function injectAuthStyles() {
    if (document.getElementById('mh-auth-styles')) return;
    const style = document.createElement('style');
    style.id = 'mh-auth-styles';
    style.textContent = `
        .mh-header-right {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
        }
        .mh-header-auth {
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .mh-header-signin-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 8px 16px;
            border-radius: 999px;
            border: 1px solid #E5E7EB;
            background: #fff;
            color: #111827;
            font-family: 'Poppins', sans-serif;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .mh-header-signin-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        .mh-header-user-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 5px 6px 5px 12px;
            border-radius: 999px;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            font-size: 0.78rem;
            color: #111827;
        }
        .mh-header-user-email {
            max-width: 170px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-weight: 600;
        }
        .mh-header-signout-btn {
            border: none;
            background: #E5E7EB;
            color: #111827;
            padding: 5px 10px;
            border-radius: 999px;
            font-family: 'Poppins', sans-serif;
            font-size: 0.74rem;
            font-weight: 600;
            cursor: pointer;
        }
        .mh-header-signout-btn:hover {
            background: #D1D5DB;
        }
        .mh-modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(17, 24, 39, 0.55);
            backdrop-filter: blur(4px);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 18px;
            z-index: 9500;
        }
        .mh-modal-backdrop.open {
            display: flex;
        }
        .mh-modal-dialog {
            position: relative;
            width: 100%;
            max-width: 420px;
            background: #fff;
            border-radius: 20px;
            padding: 26px 24px 22px;
            box-shadow: 0 24px 50px rgba(0, 0, 0, 0.18);
            text-align: left;
        }
        .mh-btn-google {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 11px 16px;
            border-radius: 12px;
            border: 1px solid #D1D5DB;
            background: #fff;
            color: #111827;
            font-family: 'Poppins', sans-serif;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .mh-btn-google:hover {
            background: #F9FAFB;
        }
        .mh-btn-google:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
        .mh-auth-divider {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 14px 0;
            font-size: 0.72rem;
            font-weight: 700;
            color: #9CA3AF;
            letter-spacing: 0.04em;
        }
        .mh-auth-divider::before,
        .mh-auth-divider::after {
            content: '';
            flex: 1;
            height: 1px;
            background: #E5E7EB;
        }
        .mh-auth-tabs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 6px;
            background: #F3F4F6;
            padding: 4px;
            border-radius: 12px;
            margin-bottom: 14px;
        }
        .mh-auth-tab-btn {
            border: none;
            background: transparent;
            padding: 8px 10px;
            border-radius: 9px;
            font-family: 'Poppins', sans-serif;
            font-size: 0.82rem;
            font-weight: 600;
            color: #6B7280;
            cursor: pointer;
        }
        .mh-auth-tab-btn.active {
            background: #fff;
            color: #111827;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
        }
        .mh-field-label {
            display: block;
            font-size: 0.78rem;
            font-weight: 600;
            color: #374151;
            margin-bottom: 5px;
        }
        .mh-input {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #D1D5DB;
            border-radius: 10px;
            font-family: 'Poppins', sans-serif;
            font-size: 0.88rem;
            margin-bottom: 12px;
            box-sizing: border-box;
        }
        .mh-error-banner {
            display: none;
            background: #FEF2F2;
            border: 1px solid #FECACA;
            color: #B91C1C;
            border-radius: 10px;
            padding: 9px 12px;
            font-size: 0.8rem;
            margin-bottom: 12px;
        }
        .mh-submit-btn {
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 12px;
            background: linear-gradient(135deg, #448AFF 0%, #2979FF 55%, #1565C0 100%);
            color: #fff;
            font-family: 'Poppins', sans-serif;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
        }
        .mh-submit-btn:disabled {
            opacity: 0.65;
            cursor: not-allowed;
        }
        @media (max-width: 640px) {
            .mh-header-user-email { max-width: 105px; }
            .mh-input { font-size: 16px !important; }
        }
    `;
    document.head.appendChild(style);
}

export function initHeaderAuth({
    auth,
    forceLogin = false,
    allowSignup = true,
    signInLabel = 'Sign In',
    loginHint = '',
    title = 'MajlisHub Account',
    subtitle = '',
    allowedEmail = '',
    onBeforeSignup = null,
    onSignedIn = null,
    onAuthChange = null
}) {
    injectAuthStyles();

    // 1. Mount top-right auth container in <header>
    const header = document.querySelector('header');
    let authSlot = document.getElementById('mh-header-auth');
    if (header && !authSlot) {
        const nav = header.querySelector('.nav-links');
        const rightWrap = document.createElement('div');
        rightWrap.className = 'mh-header-right';
        if (nav && nav.parentElement === header) {
            header.insertBefore(rightWrap, nav);
            rightWrap.appendChild(nav);
        } else {
            header.appendChild(rightWrap);
        }
        authSlot = document.createElement('div');
        authSlot.id = 'mh-header-auth';
        authSlot.className = 'mh-header-auth';
        rightWrap.appendChild(authSlot);
    }

    // 2. Mount unified Sign-In Modal
    let modal = document.getElementById('mh-auth-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'mh-auth-modal';
        modal.className = 'mh-modal-backdrop';
        modal.innerHTML = `
            <div class="mh-modal-dialog">
                <button type="button" id="mh-btn-close-auth" style="position: absolute; top: 14px; right: 16px; border: none; background: transparent; font-size: 1.25rem; cursor: pointer; color: #6B7280;">✕</button>
                <div style="text-align: center; margin-bottom: 16px;">
                    <img src="assets/app_logo.png" alt="MajlisHub" style="width: 44px; height: 44px; border-radius: 12px; margin-bottom: 6px;">
                    <h2 style="font-size: 1.22rem; margin: 0;">${title}</h2>
                    ${subtitle ? `<p style="font-size: 0.8rem; color: #6B7280; margin: 4px 0 0;">${subtitle}</p>` : ''}
                </div>

                <button type="button" class="mh-btn-google" id="mh-btn-google-signin">
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style="width: 18px; height: 18px;">
                    Continue with Google
                </button>

                <div class="mh-auth-divider">OR WITH EMAIL</div>

                ${allowSignup ? `
                    <div class="mh-auth-tabs">
                        <button type="button" class="mh-auth-tab-btn active" id="mh-tab-signin">Log In</button>
                        <button type="button" class="mh-auth-tab-btn" id="mh-tab-signup">Create Account</button>
                    </div>
                ` : ''}

                <form id="mh-vendor-auth-form">
                    <div id="mh-auth-name-wrap" style="display: none;">
                        <label class="mh-field-label" for="mh-auth-name">Your Name / Business Name</label>
                        <input type="text" id="mh-auth-name" class="mh-input" placeholder="e.g. Fa Kitchen">
                    </div>
                    <label class="mh-field-label" for="mh-auth-email">Email Address</label>
                    <input type="email" id="mh-auth-email" class="mh-input" placeholder="${loginHint || 'you@business.com'}" required>

                    <label class="mh-field-label" for="mh-auth-password">Password</label>
                    <input type="password" id="mh-auth-password" class="mh-input" placeholder="Enter your password" required minlength="6">

                    <div id="mh-auth-error" class="mh-error-banner"></div>

                    <button type="submit" class="mh-submit-btn" id="mh-btn-auth-submit">Log In</button>

                    <div style="text-align: center; margin-top: 10px;">
                        <button type="button" id="mh-btn-forgot-pw" style="border: none; background: transparent; color: #2979FF; font-size: 0.78rem; font-weight: 600; cursor: pointer;">Forgot password?</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }

    let authMode = 'signin';
    let currentUser = null;

    const closeBtn = document.getElementById('mh-btn-close-auth');
    const errBanner = document.getElementById('mh-auth-error');

    function showError(msg) {
        errBanner.innerText = msg;
        errBanner.style.display = 'block';
    }

    function setAuthMode(mode) {
        authMode = allowSignup ? mode : 'signin';
        const tIn = document.getElementById('mh-tab-signin');
        const tUp = document.getElementById('mh-tab-signup');
        if (tIn) tIn.classList.toggle('active', authMode === 'signin');
        if (tUp) tUp.classList.toggle('active', authMode === 'signup');
        document.getElementById('mh-auth-name-wrap').style.display = authMode === 'signup' ? 'block' : 'none';
        document.getElementById('mh-btn-auth-submit').innerText = authMode === 'signup'
            ? 'Create Account'
            : 'Log In';
    }

    function openAuthModal(mode = 'signin') {
        setAuthMode(mode);
        errBanner.style.display = 'none';
        closeBtn.style.display = (forceLogin && !currentUser) ? 'none' : 'block';
        modal.classList.add('open');
    }

    function closeAuthModal() {
        if (forceLogin && !currentUser) return;
        modal.classList.remove('open');
    }

    function renderHeaderSlot(user) {
        if (!authSlot) return;
        if (user) {
            authSlot.innerHTML = `
                <div class="mh-header-user-pill">
                    <span class="mh-header-user-email" title="${user.email || ''}">${user.email || 'Signed In'}</span>
                    <button type="button" class="mh-header-signout-btn" id="mh-header-signout-btn">Sign Out</button>
                </div>
            `;
            document.getElementById('mh-header-signout-btn').addEventListener('click', () => signOut(auth));
        } else {
            authSlot.innerHTML = `
                <button type="button" class="mh-header-signin-btn" id="mh-header-signin-btn">
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="" style="width: 15px; height: 15px;">
                    ${signInLabel}
                </button>
            `;
            document.getElementById('mh-header-signin-btn').addEventListener('click', () => openAuthModal('signin'));
        }
    }

    closeBtn.addEventListener('click', closeAuthModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAuthModal();
    });

    const tabIn = document.getElementById('mh-tab-signin');
    const tabUp = document.getElementById('mh-tab-signup');
    if (tabIn) tabIn.addEventListener('click', () => setAuthMode('signin'));
    if (tabUp) tabUp.addEventListener('click', () => setAuthMode('signup'));

    document.getElementById('mh-btn-google-signin').addEventListener('click', async () => {
        const btn = document.getElementById('mh-btn-google-signin');
        errBanner.style.display = 'none';
        btn.disabled = true;
        try {
            const provider = new GoogleAuthProvider();
            const custom = { prompt: 'select_account' };
            if (loginHint) custom.login_hint = loginHint;
            provider.setCustomParameters(custom);
            await signInWithRedirect(auth, provider);
        } catch (err) {
            showError(err.message || 'Google sign-in failed.');
            btn.disabled = false;
        }
    });

    document.getElementById('mh-vendor-auth-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        errBanner.style.display = 'none';
        const email = document.getElementById('mh-auth-email').value.trim();
        const password = document.getElementById('mh-auth-password').value;
        const name = document.getElementById('mh-auth-name').value.trim();
        const submitBtn = document.getElementById('mh-btn-auth-submit');
        submitBtn.disabled = true;

        try {
            if (allowedEmail && email.toLowerCase() !== allowedEmail.toLowerCase()) {
                throw new Error(`Only ${allowedEmail} is authorized.`);
            }
            if (authMode === 'signup') {
                const cred = await createUserWithEmailAndPassword(auth, email, password);
                if (name) await updateProfile(cred.user, { displayName: name });
                try { await sendEmailVerification(cred.user); } catch (_) {}
                if (onBeforeSignup) await onBeforeSignup(cred.user, name);
            } else {
                const cred = await signInWithEmailAndPassword(auth, email, password);
                if (onSignedIn) await onSignedIn(cred.user);
            }
        } catch (err) {
            let msg = err.message || 'Authentication failed.';
            if (err.code === 'auth/email-already-in-use') msg = 'An account with this email already exists. Switch to Log In instead.';
            else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') msg = 'Invalid email or password.';
            else if (err.code === 'auth/weak-password') msg = 'Password must be at least 6 characters.';
            showError(msg);
        } finally {
            submitBtn.disabled = false;
        }
    });

    document.getElementById('mh-btn-forgot-pw').addEventListener('click', async () => {
        const email = document.getElementById('mh-auth-email').value.trim();
        if (!email) {
            showError('Enter your email address above first to reset your password.');
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            alert('Password reset email sent. Check your inbox.');
        } catch (err) {
            showError(err.message);
        }
    });

    getRedirectResult(auth).catch((err) => {
        if (err?.message) {
            openAuthModal('signin');
            showError(err.message);
        }
    });

    onAuthStateChanged(auth, async (user) => {
        if (user && allowedEmail && (user.email || '').toLowerCase() !== allowedEmail.toLowerCase()) {
            const badEmail = user.email || 'this account';
            await signOut(auth);
            currentUser = null;
            renderHeaderSlot(null);
            openAuthModal('signin');
            showError(`Access denied for ${badEmail}. Only ${allowedEmail} is authorized.`);
            if (onAuthChange) await onAuthChange(null);
            return;
        }
        currentUser = user;
        renderHeaderSlot(user);
        if (user) {
            closeBtn.style.display = 'block';
            closeAuthModal();
        } else if (forceLogin) {
            openAuthModal(authMode);
        }
        if (onAuthChange) await onAuthChange(user);
    });

    renderHeaderSlot(null);
    if (forceLogin) openAuthModal('signin');

    return { openAuthModal, closeAuthModal, getCurrentUser: () => currentUser, signOutUser: () => signOut(auth) };
}
