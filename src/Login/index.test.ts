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

  // TEST 4 : Soumission par les boutons OAuth (Google & Apple)
  test('Should trigger onLogin callback when clicking OAuth entry points', () => {
    loginComponent.render(mockData);

    const usernameInput = container.querySelector(
      '#login-username'
    ) as HTMLInputElement;
    const passwordInput = container.querySelector(
      '#login-password'
    ) as HTMLInputElement;
    const btnGoogle = container.querySelector(
      '#btn-google'
    ) as HTMLButtonElement;
    const btnApple = container.querySelector('#btn-apple') as HTMLButtonElement;

    usernameInput.value = 'oauth-user';
    passwordInput.value = 'oauth-pass';

    // Clic sur l'authentification Google
    btnGoogle.click();
    expect(mockData.onLogin).toHaveBeenLastCalledWith(
      'oauth-user',
      'oauth-pass'
    );

    // Clic sur l'authentification Apple
    btnApple.click();
    expect(mockData.onLogin).toHaveBeenLastCalledWith(
      'oauth-user',
      'oauth-pass'
    );

    expect(mockData.onLogin).toHaveBeenCalledTimes(2);
  });
});
