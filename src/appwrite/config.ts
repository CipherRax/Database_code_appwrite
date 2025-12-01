import {Client, Databases} from "appwrite";


const client = new Client()

client
.setEndpoint(import.meta.env.VITE_ENDPOINTID as string)
.setProject(import.meta.env.VITE_PROJECTID as string)


export const databases = new Databases(client)