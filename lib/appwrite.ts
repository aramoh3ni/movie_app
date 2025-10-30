import { Account, Client, Databases, ID, TablesDB } from 'react-native-appwrite'

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!

let client: Client
let account: Account

client = new Client()
client
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME!)

account = new Account(client)

const database = new Databases(client)
const table = new TablesDB(client)

const createRow = async (tableId: string, data: object) => {
  return await table.createRow({
    databaseId: DATABASE_ID,
    tableId: tableId,
    rowId: ID.unique(),
    data: data,
  })
}

const updateRow = async (tableId: string, rowId: string, data: object) => {
  return await table.updateRow(DATABASE_ID, tableId, rowId, data)
}

const getRow = async (tableId: string, query?: any) => {
  return await table.listRows({
    databaseId: DATABASE_ID,
    tableId: tableId,
    queries: query,
  })
}

const upsertRow = async (tableId: string, data: object) => {
  return await table.upsertRow(DATABASE_ID, tableId, ID.unique(), data)
}

export {
  account,
  client,
  createRow,
  database,
  getRow,
  table,
  updateRow,
  upsertRow,
}
