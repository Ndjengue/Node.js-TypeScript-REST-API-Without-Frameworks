import fs from  "fs"; //Importando o file system nativa do node
import path from "path";

import {PodcastModel} from "../models/Podcast-Model";

const pathData = path.join(__dirname,"../repositories/podcasts.json");

export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> =>{
    const language = "utf-8";

    const data = fs.readFileSync(pathData,language);
    let jsonFile = JSON.parse(data);

    //Aplicando o filtro por parametro opcional em caso de pesquisa por nome podcast
    if(podcastName){
        jsonFile = jsonFile.filter((podcast:PodcastModel)=>podcast.podcastName===podcastName);
    }
    return jsonFile;
}