export interface RenderInterfaceLogin {
  onLogin: (username: string, password: string) => void;
}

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
  render(interfaceRender: RenderInterfaceLogin): void {
    this.el.innerHTML = `
      <div id="login-screen">
        <div class="login-card">
          <div class="stamp lg" id="login-stamp">
          <svg viewBox="0 0 100 100" width="76" height="76">
                <circle cx="50" cy="50" r="47" fill="none" stroke="#B6481E" stroke-width="2.5"></circle>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#B6481E" stroke-width="1" stroke-dasharray="2 3"></circle>
                <path d="M27 64 L27 37 L41 57 L50 39 L59 57 L73 37 L73 64" stroke="#1E2A42" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
                <circle cx="50" cy="26" r="5" fill="#1E2A42"></circle>
          </svg>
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
              <span style="font-family:var(--font-mono); font-size:8px; color:var(--ink-muted); letter-spacing:.08em; font-weight:600;">ESPACE VENDEUR</span>
              <div style="width:6px; height:6px; border-radius:50%; background:var(--gold);"></div>
            </div>
          </div>
          <button class="btn-primary" id="btn-login">Se connecter</button>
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

    const handleLogin = () => {
      interfaceRender.onLogin(usernameInput.value, passwordInput.value);
    };

    this.el.querySelector('#btn-login')?.addEventListener('click', handleLogin);
    this.el
      .querySelector('#btn-google')
      ?.addEventListener('click', handleLogin);
    this.el.querySelector('#btn-apple')?.addEventListener('click', handleLogin);

    const toggleBtn = this.el.querySelector<HTMLElement>('#toggle-password')!;

    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      toggleBtn.textContent = isPassword ? '🙈' : '👁';
    });
  }
}
