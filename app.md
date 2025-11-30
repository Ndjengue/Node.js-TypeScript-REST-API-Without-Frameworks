### Nome do Aplicativo


PosdCast Manager

### Descrição

Uma app ao estilo neflix, onde possa centralizar diferentes episódio podcasts separados por categora

### Dominio

Podcasts feitos em vídeo

### Features
    -Listar os podcasts em sessões de categorias
        -[Saúde, ftness, mentalidade, humor]
    -Filtrar episódios por nome de podcast


## Como

#### Feature:

 -Listar os podcasts em sessões de categorias

 ### Como vou implementar:
 Vou retornar em uma api rest o nome podcast, nome do episódio, imagem de capa, link

 ```js
 [
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "udududud536",
        cover: "https://media.licdn.com/dms/image/v2/D4D03AQEEKRNcKN2jBw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718266743341?e=1764201600&v=beta&t=v9XdvRh3G9tVnc4ibkQQN6LdLWAH5tozu51bofpvG7A",
        link: "https://www.linkedin.com/in/esteves12junior/",
        categories: ["Saúde", "bodybuilder"]

    },
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
         videoId: "udududud532",
        cover: "https://media.licdn.com/dms/image/v2/D4D03AQEEKRNcKN2jBw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718266743341?e=1764201600&v=beta&t=v9XdvRh3G9tVnc4ibkQQN6LdLWAH5tozu51bofpvG7A",
        link: "https://www.linkedin.com/in/esteves12junior/",
        categories: ["Saúde", "bodybuilder"]

    }
 ]


 ##Filter Episodes:
    GET: retorna a lista de episódios baseado em um parametro (nome) do podcast enviado pelo cliente.

 ### CRIAR ARQUITECTURA DO PROJETO 
 
 ver a imagem da arquitectura na raiz do projecto


 ## Vamos agora botar m-ao na massa, criar uma API na mao

     1- npm init -y      ->Para criar a node package, o arquivo manifesto sem fazer questões
     2-criar uma pasta src
     3- npm i typescript tsx tsup -D  -> (tsx para conseguirmos executar o typescript; tsup para conseguirmos converter o typescript para javascript mais facil; -D ->porque esses pacotes só servem no momento de desenvolvimento, quando tivermos que levar para PRD, não será necessário)
     4-Criar o arquivo .gitignore para não exportar as dependencias para não ficar pesado alguns .env que eu não queira por exemplo.
     5-npx tsc --init    -->Criar o arquivo de configuração do typscript para permitir executar o mesmo  o tsconfig.json
                o tsconfig.json deverá ter o formato abaixo:
                                {
                                
                                    "compilerOptions": {
                                        "target": "ES6",
                                        "module": "commonjs",
                                        "outDir": "./dist",
                                        "strict": true,
                                        "esModuleInterop": true
                                    }
                                }

6- Criar arquivos de scripts
        no package.json da raiz: pode configurar os scripts 
        "scripts": {
            "start:dev":"tsx src/server.ts",                caso tenha .env faça: "start:dev":"tsx --env.file=.env src/server.ts",
            "start:watch":"tsx watch src/server.ts",
            "dist": "tsup src",
            "start:dist": "npm run dist && node/server.js"
        }


                                "scripts": {
                                "start:dev": "tsx --env-file=.env src/server.ts",
                                "start:watch": "tsx --env-file=.env watch src/server.ts",
                                "dist": "tsup src",
                                "start:dist": "npm run dist && --env-file=.env node/server.js"
                                }, actualizado por causa do .env arquivo onde tem as constantes.

7-Na pasta src criar 
        server.ts
8-Podes criar as camadas
    8.1-dentro da src: pasta controllers, data, services de acordo a arquitectura

9-Criando o o codigo do server.ts ja vem no node nativamente esse pacote http
            9.1  import * http from "http"; clique no "http" com o mouse e clique em quick fix para instalar a tipagem node e confirme a instalação da tipagem node
              Poderá ver na pasta package.json da raiz a instalação da depencia:  "@types/node": "^24.10.0",
            9.2 Podes executar o server.ts com o script->>> npm run start:dev

10-Criar o controller poscastcontroller





 