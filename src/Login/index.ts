export interface RenderInterfaceLogin {
  onLogin: (username: string, password: string) => void;
}

export class Login {
  private el: HTMLElement;

  constructor(mountPoint: HTMLElement) {
    this.el = mountPoint;
  }

  render(interfaceRender: RenderInterfaceLogin): void {
    this.el.innerHTML = `
      <div id="login-screen">
        <div class="login-card">
          <div class="stamp lg" id="login-stamp"></div>
          <h1>Maman Solution</h1>
          <div class="tag">Gestion des ventes simplifiée</div>
          <div class="field" id="field-user">
            <label>Nom d'utilisateur</label>
            <input type="text" id="login-username" placeholder="vendeur@maman.com">
          </div>
          <div class="field" id="field-pass">
            <label>Mot de passe</label>
            <input type="password" id="login-password" placeholder="•••••••••">
          </div>
          <div class="forgot">Mot de passe oublié ?</div>
          <button class="btn-primary" id="btn-login">Se connecter</button>
          <div class="or-row"><div class="line"></div><span>OU CONTINUER AVEC</span><div class="line"></div></div>
          <div class="oauth-row">
            <button class="oauth-btn" id="btn-google">Google</button>
            <button class="oauth-btn" id="btn-apple">Apple</button>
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
  }
}
