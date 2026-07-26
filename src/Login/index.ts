export interface RenderInterfaceLogin {
  onLogin: (username: string, password: string) => void | Promise<void>;
  isAdmin?: boolean;
}

// Même glyphe de marque (vague/M) que la version standard, repris dans un
// bouclier avec une épée en travers — pour l'écran de connexion admin.
const ADMIN_SHIELD_SVG = `
  <svg viewBox="0 0 100 100" width="76" height="76">
    <path d="M50 4 L90 18 L90 50 C90 74 72 92 50 98 C28 92 10 74 10 50 L10 18 Z"
          fill="none" stroke="#B6481E" stroke-width="2.5"></path>
    <path d="M27 64 L27 37 L41 57 L50 39 L59 57 L73 37 L73 64"
          stroke="#1E2A42" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
    <circle cx="50" cy="26" r="5" fill="#1E2A42"></circle>
    <g stroke="#C68A1F" stroke-width="4" stroke-linecap="round">
      <line x1="18" y1="88" x2="80" y2="18"></line>
      <line x1="65" y1="25" x2="76" y2="14"></line>
    </g>
    <circle cx="18" cy="88" r="4" fill="#C68A1F"></circle>
  </svg>
`;

const DEFAULT_STAMP_SVG = `
  <svg viewBox="0 0 100 100" width="76" height="76">
        <circle cx="50" cy="50" r="47" fill="none" stroke="#B6481E" stroke-width="2.5"></circle>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#B6481E" stroke-width="1" stroke-dasharray="2 3"></circle>
        <path d="M27 64 L27 37 L41 57 L50 39 L59 57 L73 37 L73 64" stroke="#1E2A42" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
        <circle cx="50" cy="26" r="5" fill="#1E2A42"></circle>
  </svg>
`;

export class Login {
  private el: HTMLElement;

  constructor(mountPoint: HTMLElement) {
    this.el = mountPoint;
  }
  showError(message: string = 'Identifiants incorrects'): void {
    const errorEl = this.el.querySelector<HTMLElement>('#login-error');
    const msgEl = this.el.querySelector<HTMLElement>('#login-error-msg');
    if (errorEl && msgEl) {
      msgEl.textContent = message;
      errorEl.classList.add('show');
    }
  }

  removeError(): void {
    this.el
      .querySelector<HTMLElement>('#login-error')
      ?.classList.remove('show');
  }

  private setLoading(loading: boolean): void {
    const btn = this.el.querySelector<HTMLButtonElement>('#btn-login');
    const label = this.el.querySelector<HTMLElement>('#btn-login-label');
    const loader = this.el.querySelector<HTMLElement>('#btn-login-loader');
    const usernameInput =
      this.el.querySelector<HTMLInputElement>('#login-username');
    const passwordInput =
      this.el.querySelector<HTMLInputElement>('#login-password');
    if (!btn || !label || !loader) return;

    btn.disabled = loading;
    if (usernameInput) usernameInput.disabled = loading;
    if (passwordInput) passwordInput.disabled = loading;
    label.style.display = loading ? 'none' : '';
    loader.style.display = loading ? 'flex' : 'none';
  }

  render(interfaceRender: RenderInterfaceLogin): void {
    const isAdmin = interfaceRender.isAdmin ?? false;

    this.el.innerHTML = `
      <div id="login-screen">
        <div class="login-card">
          <div class="stamp lg" id="login-stamp">
          ${isAdmin ? ADMIN_SHIELD_SVG : DEFAULT_STAMP_SVG}
          </div>
          <h1>Maman Solution</h1>
          <div class="tag">Gestion des ventes simplifiée</div>
          <div id="login-error">
            <span class="ic">⚠</span>
            <span class="msg" id="login-error-msg">Identifiants incorrects</span>
          </div>
          <div class="field" id="field-user">
            <label>Nom d'utilisateur</label>
            <input type="text" id="login-username" placeholder="vendeur@maman.com">
          </div>
          <div class="field" id="field-pass">
            <label>Mot de passe</label>
            <div style="display:flex; align-items:center;">
              <input type="password" id="login-password" placeholder="•••••••••" style="flex:1;">
              <button type="button" id="toggle-password" style="background:none; border:none; cursor:pointer; color:var(--ink-muted); padding:0 4px;">👁</button>
            </div>
          </div>
          <div style="display:flex; justify-content:center; margin-bottom:18px;">
            <div style="background:var(--paper-deep); border:1px solid var(--paper-line); border-radius:20px; padding:6px 14px; display:flex; align-items:center; gap:6px;">
              <div style="width:6px; height:6px; border-radius:50%; background:var(--clay);"></div>
              <span style="font-family:var(--font-mono); font-size:8px; color:var(--ink-muted); letter-spacing:.08em; font-weight:600;">${isAdmin ? 'ESPACE ADMIN' : 'ESPACE VENDEUR'}</span>
              <div style="width:6px; height:6px; border-radius:50%; background:var(--gold);"></div>
            </div>
          </div>
          <button class="btn-primary" id="btn-login">
            <span id="btn-login-label">Se connecter</span>
            <span id="btn-login-loader" style="display:none; align-items:center; justify-content:center; gap:5px;">
              <span style="width:6px; height:6px; border-radius:50%; background:var(--cream); animation:aiPulse 1s ease-in-out infinite;"></span>
              <span style="width:6px; height:6px; border-radius:50%; background:var(--cream); animation:aiPulse 1s ease-in-out infinite; animation-delay:.15s;"></span>
              <span style="width:6px; height:6px; border-radius:50%; background:var(--cream); animation:aiPulse 1s ease-in-out infinite; animation-delay:.3s;"></span>
            </span>
          </button>
          <div style="margin-top:20px; border-top:1px dashed var(--paper-line); padding-top:16px; display:flex; align-items:center; justify-content:center; gap:8px;">
            <div style="height:1px; flex:1; background:repeating-linear-gradient(90deg, var(--clay) 0 6px, transparent 6px 12px);"></div>
            <span style="font-family:var(--font-mono); font-size:8px; color:var(--ink-muted); letter-spacing:.08em; white-space:nowrap;">MAMAN SOLUTION</span>
            <div style="height:1px; flex:1; background:repeating-linear-gradient(90deg, var(--gold) 0 6px, transparent 6px 12px);"></div>
          </div>
        </div>
      </div>
    `;

    const screen = this.el.querySelector<HTMLElement>('#login-screen')!;
    screen.style.display = 'flex';

    const usernameInput =
      this.el.querySelector<HTMLInputElement>('#login-username')!;
    const passwordInput =
      this.el.querySelector<HTMLInputElement>('#login-password')!;

    const fieldUser = this.el.querySelector<HTMLElement>('#field-user')!;
    const fieldPass = this.el.querySelector<HTMLElement>('#field-pass')!;

    usernameInput.addEventListener('focus', () =>
      fieldUser.classList.add('focus')
    );
    usernameInput.addEventListener('blur', () =>
      fieldUser.classList.remove('focus')
    );
    passwordInput.addEventListener('focus', () =>
      fieldPass.classList.add('focus')
    );
    passwordInput.addEventListener('blur', () =>
      fieldPass.classList.remove('focus')
    );

    const handleLogin = async () => {
      this.removeError();
      this.setLoading(true);

      try {
        await interfaceRender.onLogin(usernameInput.value, passwordInput.value);
      } catch {
        // On n'affiche jamais la raison brute de l'échec (message technique,
        // erreur réseau...) : uniquement le message générique par défaut.
        this.showError();
      } finally {
        this.setLoading(false);
      }
    };

    this.el.querySelector('#btn-login')?.addEventListener('click', handleLogin);

    const toggleBtn = this.el.querySelector<HTMLElement>('#toggle-password')!;

    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      toggleBtn.textContent = isPassword ? '🙈' : '👁';
    });
  }
}
