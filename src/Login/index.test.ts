// @vitest-environment jsdom
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { Login } from './index'; // À ajuster selon ton arborescence
import type { RenderInterfaceLogin } from './index';

describe('Login Component (ms-login)', () => {
  let loginComponent: Login;
  let container: HTMLElement;
  let mockData: RenderInterfaceLogin;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.innerHTML = '';
    document.body.appendChild(container);

    loginComponent = new Login(container);

    mockData = {
      onLogin: vi.fn(),
    };
  });

  // TEST 1 : Structure initiale et affichage du titre de la marque
  test('Should render login screen with brand identity and default structure', () => {
    loginComponent.render(mockData);

    expect(container.querySelector('h1')?.textContent).toBe('Maman Solution');
    expect(container.querySelector('.tag')?.textContent).toBe(
      'Gestion des ventes simplifiée'
    );

    const screen = container.querySelector('#login-screen') as HTMLElement;
    expect(screen?.style.display).toBe('flex');

    const usernameInput = container.querySelector(
      '#login-username'
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      '#login-password'
    ) as HTMLInputElement;

    expect(usernameInput.value).toBe('');
    expect(passwordInput.value).toBe('');
  });

  // TEST 2 : Effets visuels de Focus et Blur sur les conteneurs de champs
  test('Should toggle "focus" class on parent fields during input focus/blur cycles', () => {
    loginComponent.render(mockData);

    const usernameInput = container.querySelector(
      '#login-username'
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      '#login-password'
    ) as HTMLInputElement;

    const fieldUser = container.querySelector('#field-user') as HTMLElement;
    const fieldPass = container.querySelector('#field-pass') as HTMLElement;

    // Phase 1 : Test sur le champ utilisateur
    expect(fieldUser.classList.contains('focus')).toBe(false);
    usernameInput.dispatchEvent(new Event('focus'));
    expect(fieldUser.classList.contains('focus')).toBe(true);
    usernameInput.dispatchEvent(new Event('blur'));
    expect(fieldUser.classList.contains('focus')).toBe(false);

    // Phase 2 : Test sur le champ mot de passe
    expect(fieldPass.classList.contains('focus')).toBe(false);
    passwordInput.dispatchEvent(new Event('focus'));
    expect(fieldPass.classList.contains('focus')).toBe(true);
    passwordInput.dispatchEvent(new Event('blur'));
    expect(fieldPass.classList.contains('focus')).toBe(false);
  });

  // TEST 3 : Soumission par le bouton de connexion principal
  test('Should call onLogin with username and password values when clicking primary login button', () => {
    loginComponent.render(mockData);

    const usernameInput = container.querySelector(
      '#login-username'
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      '#login-password'
    ) as HTMLInputElement;
    const btnLogin = container.querySelector('#btn-login') as HTMLButtonElement;

    // Simulation de la saisie utilisateur
    usernameInput.value = 'vendeur@maman.com';
    passwordInput.value = 'SecretMaman123!';

    btnLogin.click();

    expect(mockData.onLogin).toHaveBeenCalledWith(
      'vendeur@maman.com',
      'SecretMaman123!'
    );
    expect(mockData.onLogin).toHaveBeenCalledTimes(1);
  });

  // TEST 4 : Variante admin — badge et bouclier
  const findBadgeText = () =>
    Array.from(container.querySelectorAll('span')).find((span) =>
      span.textContent?.startsWith('ESPACE')
    )?.textContent;

  test('Should show the seller badge and default stamp by default', () => {
    loginComponent.render(mockData);

    expect(findBadgeText()).toBe('ESPACE VENDEUR');

    const stamp = container.querySelector('#login-stamp');
    expect(stamp?.querySelectorAll('svg line').length).toBe(0);
  });

  test('Should show the admin badge and sword-and-shield stamp when isAdmin is true', () => {
    loginComponent.render({ ...mockData, isAdmin: true });

    expect(findBadgeText()).toBe('ESPACE ADMIN');

    const stamp = container.querySelector('#login-stamp');
    // Deux "lignes" pour l'épée en travers du bouclier, absentes du stamp par défaut.
    expect(stamp?.querySelectorAll('svg line').length).toBe(2);
  });

  // TEST 5 : Loader pendant la connexion + erreur générique en cas d'échec
  function deferred<T = void>() {
    let resolve!: (value: T) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  }

  test('Should show the loader and disable the form while onLogin is pending', async () => {
    const { promise, resolve } = deferred();
    loginComponent.render({ onLogin: () => promise });

    const btnLogin = container.querySelector('#btn-login') as HTMLButtonElement;
    const usernameInput = container.querySelector(
      '#login-username'
    ) as HTMLInputElement;
    const loader = container.querySelector<HTMLElement>('#btn-login-loader')!;
    const label = container.querySelector<HTMLElement>('#btn-login-label')!;

    btnLogin.click();
    await Promise.resolve(); // laisse le handler async démarrer

    expect(btnLogin.disabled).toBe(true);
    expect(usernameInput.disabled).toBe(true);
    expect(loader.style.display).toBe('flex');
    expect(label.style.display).toBe('none');

    resolve();
    await promise;
    await Promise.resolve();

    expect(btnLogin.disabled).toBe(false);
    expect(usernameInput.disabled).toBe(false);
    expect(loader.style.display).toBe('none');
  });

  test('Should show a generic error, never the raw rejection reason, when onLogin rejects', async () => {
    const { promise, reject } = deferred();
    loginComponent.render({ onLogin: () => promise });

    const btnLogin = container.querySelector('#btn-login') as HTMLButtonElement;
    btnLogin.click();

    reject(new Error('Request failed with status code 500'));
    await promise.catch(() => {});
    await Promise.resolve();
    await Promise.resolve();

    const errorMsg = container.querySelector('#login-error-msg');
    expect(errorMsg?.textContent).toBe('Identifiants incorrects');
    expect(errorMsg?.textContent).not.toContain('500');

    const errorEl = container.querySelector('#login-error');
    expect(errorEl?.classList.contains('show')).toBe(true);

    const loader = container.querySelector<HTMLElement>('#btn-login-loader')!;
    expect(loader.style.display).toBe('none');
  });
});
