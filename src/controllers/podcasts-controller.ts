import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { ContentType } from "../../utils/content-type";
import { PodCastTransferModel } from "../models/podcast-transfer-model";


const DEFAULT_CONTENT_TYPE = { "content-Type": ContentType.JSON};

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) =>{
    const content : PodCastTransferModel = await serviceListEpisodes();
    
    res.writeHead(content.statusCode, DEFAULT_CONTENT_TYPE);
    res.write(JSON.stringify(content.body));
    res.end();
};


export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse)=>{
    
    //http://localhost:3333/api/episode?p=estefania

    //const queryString = req.url?.split("?p=")[1] || ""; // vai divir Foi passado para o Service essa responsabilidade, pois o controler é só entregar a requisição e a resposta nada de tratamento

    const content : PodCastTransferModel= await serviceFilterEpisodes(req.url);

    res.writeHead(content.statusCode, DEFAULT_CONTENT_TYPE);
    res.write(JSON.stringify(content.body));
    res.end();

}