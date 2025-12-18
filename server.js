
const express = require('express');
const exphbs = require('express-handlebars');
const Servico = require('./models/servico.model');
const Cliente = require('./models/cliente.model');
const Agendamento = require('./models/agendamento.model');
const Funcionario = require('./models/funcionario.model');
const Pagamento = require('./models/pagamento.model');
const Categoria = require('./models/categoria.model');


const app = express();
const port = 3000;


const path = require("path");

const bd = require('./config/database');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("inicio");
});


// SERVIÇOS
app.get("/servicos", async (req, res) => {
  try {
    let servicos = await Servico.findAll({ raw: true });
    res.render('servicos/listar', { servicos });
  } 
  catch (error) {
    console.error('Erro ao listar serviços', error);
    res.status(500).send('Erro ao listar serviços.');
  }
});

// criar
app.post("/servicos/criar", async (req, res) => {
  try {
    await Servico.create({ nome: req.body.nome });
    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao criar serviço:", error);
    res.status(500).send("Erro ao criar serviço.");
  }
});

// detalhar
app.get("/servicos/:id", async (req, res) => {
  try {
    const servicoDetalhar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("servicos/detalhes", { servico: servicoDetalhar });
  } catch (error) {
    console.error("Erro ao detalhar serviço:", error);
    res.status(500).send("Erro ao detalhar serviço.");
  }
});

// editar
app.get("/servicos/editar/:id", async (req, res) => {
  try {
    const servicoEditar = await Servico.findByPk(req.params.id, { raw: true });
    res.render("servicos/editar", { servico: servicoEditar });
  } catch (error) {
    console.error("Erro ao buscar serviço para edição:", error);
    res.status(500).send("Erro ao buscar serviço para edição.");
  }
});

// atualizar
app.post("/servicos/:id", async (req, res) => {
  try {
    let servicoAtualizar = await Servico.findByPk(req.params.id);
    servicoAtualizar.nome = req.body.nome;
    await servicoAtualizar.save();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao atualizar serviço:", error);
    res.status(500).send("Erro ao atualizar serviço.");
  }
});

// remover
app.get("/servicos/remover/:id", async (req, res) => {
  try {
    const servicoExcluir = await Servico.findByPk(req.params.id);
    await servicoExcluir.destroy();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao excluir serviço:", error);
    res.status(500).send("Erro interno ao excluir serviço!");
  }
});



// CLIENTES
app.get("/clientes", async (req, res) => {
  try {
    const clientes = await Cliente.findAll({ raw: true });
    res.render("clientes/listar", { clientes });
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    res.status(500).send("Erro ao listar clientes.");
  }
});


app.post("/clientes/criar", async (req, res) => {
  try {
    await Cliente.create({
      nome: req.body.nome,
      telefone: req.body.telefone
    });
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    res.status(500).send("Erro ao criar cliente.");
  }
});

app.get("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    if (!cliente) return res.status(404).send("Cliente não encontrado.");

    res.render("clientes/detalhes", { cliente });
  } catch (error) {
    console.error("Erro ao detalhar cliente:", error);
    res.status(500).send("Erro ao detalhar cliente.");
  }
});


app.get("/clientes/editar/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    res.render("clientes/editar", { cliente });
  } catch (error) {
    console.error("Erro ao buscar cliente para edição:", error);
    res.status(500).send("Erro ao editar cliente.");
  }
});


app.post("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);

    cliente.nome = req.body.nome;
    cliente.telefone = req.body.telefone;

    await cliente.save();
    res.redirect("/clientes");

  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    res.status(500).send("Erro ao atualizar cliente.");
  }
});


app.get("/clientes/remover/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    await cliente.destroy();
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    res.status(500).send("Erro ao excluir cliente.");
  }
});


// AGENDAMENTOS
app.get("/agendamentos", async (req, res) => {
  try {
    const agendamentos = await Agendamento.findAll({ raw: true });

    res.render("agendamentos/listar", { agendamentos });
  } catch (error) {
    console.error("Erro ao listar agendamentos:", error);
    res.status(500).send("Erro ao listar agendamentos.");
  }
});


app.post("/agendamentos/criar", async (req, res) => {
  try {
    await Agendamento.create({
      horario: req.body.horario,
      clienteNome: req.body.clienteNome,
      servicoNome: req.body.servicoNome
    });

    res.redirect("/agendamentos/listar");
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    res.status(500).send("Erro ao criar agendamento.");
  }
});



app.get("/agendamentos/:id", async (req, res) => {
  try {
    const a = await Agendamento.findByPk(req.params.id, { raw: true });

    res.render("agendamentos/detalhes", { agendamento: a });
  } catch (error) {
    console.error("Erro ao detalhar agendamento:", error);
    res.status(500).send("Erro ao detalhar agendamento.");
  }
});


app.get("/agendamentos/editar/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, { raw: true });

    const clientes = await Cliente.findAll({ raw: true });
    const servicos = await Servico.findAll({ raw: true });

    res.render("agendamentos/editar", { agendamento, clientes, servicos });

  } catch (error) {
    console.error("Erro ao buscar agendamento para edição:", error);
    res.status(500).send("Erro ao editar agendamento.");
  }
});


app.post("/agendamentos/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    agendamento.horario = req.body.horario;
    agendamento.clienteId = req.body.clienteId;
    agendamento.servicoId = req.body.servicoId;

    await agendamento.save();
    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    res.status(500).send("Erro ao atualizar agendamento.");
  }
});

app.get("/agendamentos/remover/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    await agendamento.destroy();

    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao remover agendamento:", error);
    res.status(500).send("Erro ao remover agendamento.");
  }
});

//funcionario

app.get("/funcionarios", async (req, res) => {
    const funcionarios = await Funcionario.findAll();
    res.render("funcionarios/listar", { funcionarios });
});


app.post("/funcionarios/criar", async (req, res) => {
    await Funcionario.create({
        nome: req.body.nome,
        especialidade: req.body.especialidade
    });

    res.redirect("/funcionarios");
});


app.get("/funcionarios/editar/:id", async (req, res) => {
    const funcionario = await Funcionario.findByPk(req.params.id);
    res.render("funcionarios/editar", { funcionario });
});



app.post("/funcionarios/atualizar/:id", async (req, res) => {
    const funcionario = await Funcionario.findByPk(req.params.id);

    funcionario.nome = req.body.nome;
    funcionario.especialidade = req.body.especialidade;

    await funcionario.save();
    res.redirect("/funcionarios");
});




app.get("/funcionarios/remover/:id", async (req, res) => {
    await Funcionario.destroy({ where: { id: req.params.id } });
    res.redirect("/funcionarios");
});

//produtos
const Produto = require("./models/produto.model");

// LISTAR
app.get("/produtos", async (req, res) => {
    const produtos = await Produto.findAll();
    res.render("produtos/listar", { produtos });
});

// CRIAR
app.post("/produtos/criar", async (req, res) => {
    await Produto.create({
        nome: req.body.nome,
        preco: req.body.preco,
        descricao: req.body.descricao
    });
    res.redirect("/produtos");
});

// DETALHAR
app.get("/produtos/detalhes/:id", async (req, res) => {
    const produto = await Produto.findByPk(req.params.id);
    res.render("produtos/detalhes", { produto });
});

// CARREGAR FORM DE EDIÇÃO
app.get("/produtos/editar/:id", async (req, res) => {
    const produto = await Produto.findByPk(req.params.id);
    res.render("produtos/editar", { produto });
});

// ATUALIZAR
app.post("/produtos/atualizar/:id", async (req, res) => {
    const produto = await Produto.findByPk(req.params.id);

    produto.nome = req.body.nome;
    produto.preco = req.body.preco;
    produto.descricao = req.body.descricao;

    await produto.save();
    res.redirect("/produtos");
});

// REMOVER
app.get("/produtos/remover/:id", async (req, res) => {
    await Produto.destroy({ where: { id: req.params.id } });

    res.redirect("/produtos");
});

app.get("/agendamentos", async (req, res) => {
  try {
    const agendamentos = await Agendamento.findAll({ raw: true });

    res.render("agendamentos/listar", { agendamentos });
  } catch (error) {
    console.error("Erro ao listar agendamentos:", error);
    res.status(500).send("Erro ao listar agendamentos.");
  }
});

//pagamentos
app.get("/pagamentos", async (req, res) => {
  try {
    const pagamento = await Pagamento.findAll({ raw: true });
    res.render("pagamentos/listar", { pagamento});
  } catch (error) {
    console.error("Erro ao listar pagamentos:", error);
    res.status(500).send("Erro ao listar pagamentos.");
  }
});


app.post("/pagamentos/criar", async (req, res) => {
  try {
    await Pagamentos.create({
      forma: req.body.forma,
    
    });
    res.redirect("/pagamentos");
  } catch (error) {
    console.error("Erro ao criar pagamentos:", error);
    res.status(500).send("Erro ao criar pagamentos.");
  }
});

app.get("/pagamentos/:id", async (req, res) => {
  try {
    const pagamento = await Pagamentos.findByPk(req.params.id, { raw: true });

    if (!pagamento) return res.status(404).send("pagamento não encontrado.");

    res.render("pagamentos/detalhes", { pagamento });
  } catch (error) {
    console.error("Erro ao detalhar pagamentos:", error);
    res.status(500).send("Erro ao detalhar pagamento.");
  }
});


app.get("/pagamentos/editar/:id", async (req, res) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id, { raw: true });

    res.render("pagamentos/editar", { pagamento });
  } catch (error) {
    console.error("Erro ao buscar pagamentos para edição:", error);
    res.status(500).send("Erro ao editar pagamento.");
  }
});


app.post("/pagamentos/:id", async (req, res) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id);

    pagamento.forma = req.body.forma;

    await pagamento.save();
    res.redirect("/pagamentos");

  } catch (error) {
    console.error("Erro ao atualizar pagamentos:", error);
    res.status(500).send("Erro ao atualizar pagamentos.");
  }
});


app.get("/pagamentos/remover/:id", async (req, res) => {
  try {
    const pagamento = await Pagamento.findByPk(req.params.id);
    await pagamento.destroy();
    res.redirect("/pagamentos");
  } catch (error) {
    console.error("Erro ao excluir pag:", error);
    res.status(500).send("Erro ao excluir pag.");
  }
});



//categorias
app.get('/categorias', async (req, res) => {
  const categorias = await Categoria.findAll();
  res.render('categorias/listar', { categorias });
});


app.post('/categorias/criar', async (req, res) => {
  await Categoria.create({
    nome: req.body.nome
  });
  res.redirect('/categorias');
});


app.get('/categorias/editar/:id', async (req, res) => {
  const categoria = await Categoria.findByPk(req.params.id);
  res.render('categorias/editar', { categoria });
});


app.post('/categorias/atualizar/:id', async (req, res) => {
  await Categoria.update(
    { nome: req.body.nome },
    { where: { id: req.params.id } }
  );
  res.redirect('/categorias');
});


app.get('/categorias/remover/:id', async (req, res) => {
  await Categoria.destroy({
    where: { id: req.params.id }
  });
  res.redirect('/categorias');
});





bd.sync({ force: false })
  .then(() => {
    console.log("Banco sincronizado com sucesso!");
    app.listen(port, () => console.log(`Servidor rodando na porta http://localhost:${port}`));
  })
  .catch(err => console.error("Erro ao sincronizar banco:", err));