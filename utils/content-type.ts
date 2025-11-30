/**
 * Standard MIME types used in HTTP requests and responses.
 */
export enum ContentType {
    /** JSON payload */
    JSON = "application/json",

    /** XML payload */
    XML = "application/xml",

    /** Plain text */
    TEXT = "text/plain",

    /** HTML content */
    HTML = "text/html",

    /** Form URL encoded (common for auth flows) */
    FORM_URLENCODED = "application/x-www-form-urlencoded",

    /** Multipart data (files upload) */
    FORM_DATA = "multipart/form-data",

    /** CSV documents */
    CSV = "text/csv",

    /** PDF documents */
    PDF = "application/pdf",

    /** JPEG images */
    JPEG = "image/jpeg",

    /** PNG images */
    PNG = "image/png",
}
