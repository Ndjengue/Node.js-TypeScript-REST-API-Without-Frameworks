import { PodcastModel } from "./Podcast-Model";

// Usualmente chamado de DTO : É generico usado apenas na transferencia dos dados, no meu caso estou usando nos dois services para enviar o statusCode e o conteudo para o controller
export interface PodCastTransferModel{
    statusCode : number;
    body : PodcastModel[]

}