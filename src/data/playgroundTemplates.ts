import type { SchemaFieldItem, StrawberryTypeName } from '../types/docs';

export type OperationKey =
  | 'connectSandBox'
  | 'createSchema'
  | 'createRelation'
  | 'insertRecord'
  | 'selectRecord'
  | 'updateRecord'
  | 'deleteRecord';

export interface OperationMeta {
  key: OperationKey;
  label: string;
  badge: string;
  description: string;
  supportsReturnValue?: boolean;
  supportsOptionalCondition?: boolean;
}

export const PLAYGROUND_OPERATIONS: OperationMeta[] = [
  {
    key: 'connectSandBox',
    label: 'connectSandBox()',
    badge: 'INIT',
    description: 'Initialize PostgreSQL or MongoDB connection by URI prefix.',
  },
  {
    key: 'createSchema',
    label: 'createSchema()',
    badge: 'DDL',
    description: 'Create table/model with automatic _id primary key.',
    supportsReturnValue: true,
  },
  {
    key: 'createRelation',
    label: 'createRelation()',
    badge: 'REL',
    description: 'Add foreign key / ObjectId ref with cascade delete.',
    supportsReturnValue: true,
  },
  {
    key: 'insertRecord',
    label: 'insertRecord()',
    badge: 'CREATE',
    description: 'Insert a document/row and return it with generated _id.',
  },
  {
    key: 'selectRecord',
    label: 'selectRecord()',
    badge: 'READ',
    description: 'Fetch all records or filter with a SQL-like WHERE clause.',
    supportsOptionalCondition: true,
  },
  {
    key: 'updateRecord',
    label: 'updateRecord()',
    badge: 'UPDATE',
    description: 'Bulk update matching records across SQL and NoSQL.',
  },
  {
    key: 'deleteRecord',
    label: 'deleteRecord()',
    badge: 'DELETE',
    description: 'Cascade delete matching records (no leading WHERE keyword!).',
    supportsOptionalCondition: true,
  },
];

export const INITIAL_SCHEMA_FIELDS: SchemaFieldItem[] = [
  {
    id: 'f-1',
    name: 'name',
    type: 'string',
    required: true,
    unique: false,
    defaultValue: '',
    minLength: '2',
    maxLength: '50',
    min: '',
    max: '',
    uppercase: false,
    lowercase: false,
  },
  {
    id: 'f-2',
    name: 'email',
    type: 'string',
    required: true,
    unique: true,
    defaultValue: '',
    minLength: '',
    maxLength: '',
    min: '',
    max: '',
    uppercase: false,
    lowercase: true,
  },
  {
    id: 'f-3',
    name: 'age',
    type: 'int',
    required: false,
    unique: false,
    defaultValue: '18',
    minLength: '',
    maxLength: '',
    min: '13',
    max: '120',
    uppercase: false,
    lowercase: false,
  },
  {
    id: 'f-4',
    name: 'tags',
    type: 'array',
    required: false,
    unique: false,
    defaultValue: '[]',
    minLength: '',
    maxLength: '',
    min: '',
    max: '',
    uppercase: false,
    lowercase: false,
  },
];

export function mapTypeToPostgres(type: StrawberryTypeName, maxLength?: string): string {
  switch (type) {
    case 'string':
      return maxLength && Number(maxLength) > 0 ? `VARCHAR(${Number(maxLength)})` : 'TEXT';
    case 'int':
      return 'INTEGER';
    case 'float':
      return 'DOUBLE PRECISION';
    case 'boolean':
      return 'BOOLEAN';
    case 'date':
      return 'TIMESTAMP';
    case 'array':
    case 'object':
      return 'JSONB';
  }
}

export function mapTypeToMongoose(type: StrawberryTypeName): string {
  switch (type) {
    case 'string':
      return 'String';
    case 'int':
    case 'float':
      return 'Number';
    case 'boolean':
      return 'Boolean';
    case 'date':
      return 'Date';
    case 'array':
      return 'Array';
    case 'object':
      return 'Object';
  }
}

export function buildOperationSnippets(
  op: OperationKey,
  entityName: string,
  useReturnTrue: boolean,
  withCondition: boolean
): { unified: string; postgres: string; mongo: string } {
  const table = entityName.trim().replace(/[^a-zA-Z0-9_]/g, '') || 'users';
  const modelName = table.charAt(0).toUpperCase() + table.slice(1) + 'Model';

  switch (op) {
    case 'connectSandBox':
      return {
        unified: `const { strawberry, connectSandBox } = require("strawberrydb");

// Connect to PostgreSQL OR MongoDB (detected by URI prefix)
await connectSandBox("postgresql://user:password@host/dbname?sslmode=require");
// Or:
await strawberry.connectSandBox("mongodb+srv://user:password@cluster.mongodb.net/dbname");`,
        postgres: `// Detected "postgresql://" prefix
import { Pool } from "pg";
const pool = new Pool({
  connectionString: "postgresql://user:password@host/dbname?sslmode=require"
});
await pool.query("SELECT 1");`,
        mongo: `// Detected "mongodb+srv://" prefix
import mongoose from "mongoose";
await mongoose.connect(
  "mongodb+srv://user:password@cluster.mongodb.net/dbname"
);`,
      };
    case 'createSchema':
      return {
        unified: `${useReturnTrue ? 'const modelOrResult = ' : ''}await strawberry.${table}.createSchema({
  name: { type: "string", required: true, minLength: 2, maxLength: 50 },
  email: { type: "string", required: true, unique: true },
  age: { type: "int", default: 18 }
}${useReturnTrue ? ', true' : ''});`,
        postgres: `CREATE TABLE IF NOT EXISTS "${table}" (
  "_id" UUID PRIMARY KEY,
  "name" VARCHAR(50) NOT NULL CHECK (length("name") >= 2),
  "email" TEXT NOT NULL UNIQUE,
  "age" INTEGER DEFAULT 18
);
-- Returns: ${useReturnTrue ? 'pg.QueryResult object' : 'undefined'}`,
        mongo: `const ${table}Schema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 50 },
  email: { type: String, required: true, unique: true },
  age: { type: Number, default: 18 }
});
const ${modelName} = mongoose.model("${table}", ${table}Schema);
// Returns: ${useReturnTrue ? modelName : 'undefined'}`,
      };
    case 'createRelation':
      return {
        unified: `${useReturnTrue ? 'const msg = ' : ''}await strawberry.account.createRelation("${table}", "${table}Id"${useReturnTrue ? ', true' : ''});${
          useReturnTrue ? `
// => "${table}Id from ${table} successfully added to account"` : ''
        }`,
        postgres: `ALTER TABLE "account"
ADD COLUMN "${table}Id" UUID,
ADD CONSTRAINT "fk_account_${table}Id"
  FOREIGN KEY ("${table}Id") REFERENCES "${table}"("_id")
  ON DELETE CASCADE;
-- Returns: ${useReturnTrue ? `"${table}Id from ${table} successfully added to account"` : 'undefined'}`,
        mongo: `accountSchema.add({
  ${table}Id: { type: mongoose.Schema.Types.ObjectId, ref: "${table}" }
});
// Returns: ${useReturnTrue ? `"${table}Id from ${table} successfully added to account"` : 'undefined'}`,
      };
    case 'insertRecord':
      return {
        unified: `const created = await strawberry.${table}.insertRecord({
  name: "strawberry",
  email: "strawberry@gmail.com",
  age: 20
});`,
        postgres: `INSERT INTO "${table}" ("_id", "name", "email", "age")
VALUES (gen_random_uuid(), 'Strawberry', 'strawberry@gmail.com', 20)
RETURNING *;`,
        mongo: `const doc = await ${modelName}.create({
  name: "Strawberry",
  email: "strawberry@gmail.com",
  age: 20
});
// Returns plain record with auto-generated _id (ObjectId)`,
      };
    case 'selectRecord':
      return {
        unified: withCondition
          ? `const rows = await strawberry.${table}.selectRecord(\`WHERE age <= 20 AND name = "Strawberry"\`);`
          : `const rows = await strawberry.${table}.selectRecord();`,
        postgres: withCondition
          ? `SELECT * FROM "${table}"
WHERE age <= 20 AND name = 'Strawberry';
-- Returns: result.rows`
          : `SELECT * FROM "${table}";
-- Returns: result.rows`,
        mongo: withCondition
          ? `await ${modelName}.find({
  age: { $lte: 20 },
  name: "Strawberry"
}).lean();`
          : `await ${modelName}.find({}).lean();`,
      };
    case 'updateRecord':
      return {
        unified: `const res = await strawberry.${table}.updateRecord(
  \`WHERE age <= 20 AND name = "Kashyap Jyoti Das"\`,
  { email: "updated@example.com" }
);`,
        postgres: `UPDATE "${table}"
SET "email" = 'updated@example.com'
WHERE age <= 20 AND name = 'Kashyap Jyoti Das';
-- Returns: pg.QueryResult`,
        mongo: `await ${modelName}.updateMany(
  { age: { $lte: 20 }, name: "Kashyap Jyoti Das" },
  { $set: { email: "updated@example.com" } }
);
// Returns: Mongoose updateMany result`,
      };
    case 'deleteRecord':
      return {
        unified: withCondition
          ? `// Omit leading WHERE keyword for deleteRecord()
const deleted = await strawberry.${table}.deleteRecord(\`name = "Strawberry"\`);`
          : `// Deletes all records (+ dependent children)
const deleted = await strawberry.${table}.deleteRecord();`,
        postgres: withCondition
          ? `-- PostgreSQL implementation prepends WHERE automatically
DELETE FROM "${table}"
WHERE name = 'Strawberry';
-- ON DELETE CASCADE removes child rows`
          : `DELETE FROM "${table}";
-- Returns: { acknowledged: true, deletedCount: n }`,
        mongo: withCondition
          ? `// Traverses child references recursively first
await ${modelName}.deleteMany({ name: "Strawberry" });
// Returns: { acknowledged: true, deletedCount: n }`
          : `await ${modelName}.deleteMany({});
// Returns: { acknowledged: true, deletedCount: n }`,
      };
  }
}
