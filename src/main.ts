import 'tek-ms-ds/dist/style.css';
import { Login } from './Login';
export { Login } from './Login/index';
export type { RenderInterfaceLogin } from './Login/index';

const app = document.querySelector<HTMLDivElement>('#app')!;

const switcher = document.createElement('div');
switcher.style.cssText =
  'position:fixed; top:12px; left:50%; transform:translateX(-50%); z-index:1000; display:flex; gap:8px;';
switcher.innerHTML = `
  <button id="mode-vendeur" class="chip active">Vendeur</button>
  <button id="mode-admin" class="chip">Admin</button>
`;
document.body.appendChild(switcher);

const loginMount = document.createElement('div');
app.appendChild(loginMount);

const login = new Login(loginMount);

let isAdmin = false;
let attempt = 0;

// onLogin simulé : délai réseau (loader visible), puis échec un essai sur deux
// avec une erreur "technique" — pour vérifier qu'elle n'est jamais affichée telle
// quelle (seul le message générique "Identifiants incorrects" doit apparaître).
function fakeOnLogin(username: string, password: string): Promise<void> {
  attempt += 1;
  console.log('login', username, password);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (attempt % 2 === 0) {
        reject(new Error('Request failed with status code 500'));
      } else {
        resolve();
      }
    }, 1200);
  });
}

function renderLogin(): void {
  login.render({ onLogin: fakeOnLogin, isAdmin });
}

document.getElementById('mode-vendeur')?.addEventListener('click', () => {
  isAdmin = false;
  document.getElementById('mode-vendeur')?.classList.add('active');
  document.getElementById('mode-admin')?.classList.remove('active');
  renderLogin();
});

document.getElementById('mode-admin')?.addEventListener('click', () => {
  isAdmin = true;
  document.getElementById('mode-admin')?.classList.add('active');
  document.getElementById('mode-vendeur')?.classList.remove('active');
  renderLogin();
});

renderLogin();
