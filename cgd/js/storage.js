const STORAGE_KEY = "nyoka_clientes";

function formatarData() {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, "0");
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const ano = agora.getFullYear();
  const hora = String(agora.getHours()).padStart(2, "0");
  const minuto = String(agora.getMinutes()).padStart(2, "0");

  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

function listarClientes() {
  const dados = localStorage.getItem(STORAGE_KEY);

  if (!dados) {
    return [];
  }

  try {
    const clientes = JSON.parse(dados);
    return Array.isArray(clientes) ? clientes.slice().reverse() : [];
  } catch (e) {
    return [];
  }
}

function salvarCliente(cliente) {
  const dados = localStorage.getItem(STORAGE_KEY);
  let clientes = [];

  if (dados) {
    try {
      const parsed = JSON.parse(dados);
      if (Array.isArray(parsed)) {
        clientes = parsed;
      }
    } catch (e) {
      clientes = [];
    }
  }

  clientes.push({
    nome: cliente.nome || "",
    apelido: cliente.apelido || "",
    nif: cliente.nif || "",
    email: cliente.email || "",
    telemovel: cliente.telemovel || "",
    data: formatarData()
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

function limparClientes() {
  localStorage.removeItem(STORAGE_KEY);
}

function exportarCSV(clientes) {
  const linhas = [
    ["Nome", "Apelido", "NIF", "Email", "Telemovel", "Data"]
  ];

  clientes.slice().reverse().forEach(function (cliente) {
    linhas.push([
      cliente.nome,
      cliente.apelido,
      cliente.nif,
      cliente.email,
      cliente.telemovel,
      cliente.data
    ]);
  });

  const csv = linhas.map(function (linha) {
    return linha.map(function (valor) {
      return `"${String(valor || "").replace(/"/g, '""')}"`;
    }).join(",");
  }).join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "clientes_nyoka.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
