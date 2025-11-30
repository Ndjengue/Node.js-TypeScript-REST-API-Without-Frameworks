//STATUS CODE para faicilitar a organização evitar numeros flutuantes sem ninguem entender no codigo e evitar erro em vez de 200 colocar 2000 kkk

export enum HttpStatusCode {
    // Sucesso (2xx)
    OK = 200,
    CREATED = 201,
    NO_CONTENT = 204,

    // Erros do cliente (4xx)
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    CONFLICT = 409,
    UNPROCESSABLE_ENTITY = 422,

    // Erros do servidor (5xx)
    INTERNAL_SERVER_ERROR = 500,
    NOT_IMPLEMENTED = 501,
    BAD_GATEWAY = 502,
    SERVICE_UNAVAILABLE = 503
}
