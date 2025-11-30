import * as http from "http";
import { app } from "./app";


//Servidor criado, agora só é responsavel em iniciar o servidor e a app separada com a responsabilidade das rotas...
const server = http.createServer(app);


//criar a porta, passando a função de callback a ser executada
//vamos criar as variaveis de ambientes em vez de passar directamente

const port = process.env.PORT;

server.listen(port,()=>{
    console.log(`Servidor Iniciado na porta ${port}`);
})

