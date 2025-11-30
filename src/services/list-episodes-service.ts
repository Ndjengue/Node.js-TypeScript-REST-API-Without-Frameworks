import { HttpStatusCode } from "../../utils/http-status-code";
import { PodCastTransferModel } from "../models/podcast-transfer-model";
import {repositoryPodcast} from "../repositories/podcasts-repository"

export const serviceListEpisodes = async ():Promise<PodCastTransferModel>=> {
   
            
    const data = await repositoryPodcast(); 

   
    //Define o contrato e verifica o conteudo    
            let responseFormat : PodCastTransferModel ={
                    statusCode : data.length !==0 ? HttpStatusCode.OK : HttpStatusCode.NO_CONTENT,

                    body : data
            };

    return responseFormat;
}
