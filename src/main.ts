import 'tek-ms-ds/dist/style.css';
import { Login } from './Login';
export { Login } from './Login/index';
export type { RenderInterfaceLogin } from './Login/index';

const app = document.querySelector<HTMLDivElement>('#app')!;

const login = new Login(app);

login.render({
  onLogin: (username, password) => console.log('login', username, password),
});
