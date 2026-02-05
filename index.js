const express = require ("express");
const app = express();

// Habilitar o processamento de JSON
app.use(express.json());

// Endpoint inicial
app.get("/", function (req, res){
    res.send("Hello World!");
});

// Endpoint /oi
app.get("/oi", function(req, res) {
    res.send("Olá Mundo");
});

// Lista
const lista =  ["Mulher Maravilha", "Capitã Marvel", "Homem de Ferro"];

// Read All -> [GET] /herois

app.get("/herois", function(req, res){
    res.send(lista.filter(Boolean))
})

// Create -> [POST] /herois
app.post("/herois", function(req, res){
    // Debug apenas para verificar se está recebendo  a requisição corretamente
    console.log (req.body);
    // Extrai o nome do corpo da requisição
    const item = req.body.nome;
    // Inserir o item na lista 
    lista.push(item);
    // Envia uma resposta de sucesso para o frontend
    res.send ("Item adicionado com sucesso")
})

// Ready by ID -> [GET] /herois/:id

app.get("/herois/:id", function (req, res){
    // Pegamos inicialmente o parametro de rota (id)
    const id = req.params.id - 1;

    // Buscamos a informação na lista pelo id
    const item = lista[id];

    // Exibimos o item na resposta
    res.send(item);
})

// Update -> [PUT] /herois/:id
app.put("/herois/:id", function(req, res){
    // Pegamos inicialmente o parametro de rota (id)
    const id = req.params.id - 1;

    // Extrair o nome do corpo de requisição 
    const item = req.body.nome;

    // Atualizamos a lista
    lista[id] = item;

    // Exibimos o item na resposta 
    res.send("Item atualizado com sucesso");
})

// Delete -> [Delete] /herois/:id
app.delete("/herois/:id", function(req, res){
    // Pegamos inicialmente o parametro da rota (id) que queremos remover 
    const id = req.params.id -1;

    // Removemos da lista
    delete lista[id];

    res.send("Item removido com sucesso");
})
app.listen(3000);
