//O Codigo abaixo estava no server mais tivemos que separar as responsabilidades unicas ou seja o servidor iniciar e depois ter que lidar com varias rotas que ira cada vez mais crescer é complicado 
// 

import * as http from "http";


import {getListEpisodes,getFilterEpisodes} from './controllers/podcasts-controller';
import { Routs } from "../routs/routs";
import {HttpMethod} from "../utils/http-methods";

//Servidor criado
export const app = async (request: http.IncomingMessage, response: http.ServerResponse)=>{
        //queryString
        //https://www.youtube.com/watch?v=zLLSP4i76xk

        //const [baseUrl, queryString] = request.url?.split("?") ?? ["", ""]; //Criamos 2 variaveis para receber a rota e o parametro dando uma separação atraves de ?
        //console.log(baseUrl);
        //console.log(queryString);
        const baseUrl = request.url?.split("?")[0];

        if(request.method == HttpMethod.GET && baseUrl === Routs.LIST){
            await getListEpisodes(request,response);
        }

         if(request.method == HttpMethod.GET && baseUrl === Routs.EPISODE){
            await getFilterEpisodes(request,response);
        }
    }