const ADMIN_USUARIO = "admin";
const ADMIN_SENHA = "nyoka123";
const SESSION_KEY = "nyoka_admin";

function estaLogado() {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

function fazerLogin(usuario, senha) {
  if (usuario === ADMIN_USUARIO && senha === ADMIN_SENHA) {
    sessionStorage.setItem(SESSION_KEY, "true");
    return true;
  }

  return false;
}

function fazerLogout() {
  sessionStorage.removeItem(SESSION_KEY);
}
