import { PodCastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository";
import { HttpStatusCode } from "../../utils/http-status-code";

export const serviceFilterEpisodes = async (podcastName: string | undefined):Promise<PodCastTransferModel>=>{
      
        //Denine o contrato
        let responseFormat : PodCastTransferModel ={
                statusCode : 0,
                body : []
        };

        //Busca os dados
        const queryString = podcastName?.split("?p=")[1] || ""; // vai divir

        const data = await repositoryPodcast(queryString);
        
        //verifica se tem conteudo
        if(data.length !==0){
                responseFormat.statusCode=HttpStatusCode.OK;
                responseFormat.body = data;

        }else{
                responseFormat.statusCode=HttpStatusCode.NO_CONTENT;
                responseFormat.body = data;
        }
        
         return responseFormat;

         /*OU
          //verifica se tem conteudo
    data.length !==0 ? responseFormat.statusCode=HttpStatusCode.OK : responseFormat.statusCode=HttpStatusCode.NO_CONTENT;
    responseFormat.body = data;
    
    return responseFormat;*/
}