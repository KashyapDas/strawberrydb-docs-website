import type {
  ApiMethodDoc,
  ConnectorMethodDoc,
  DataTypeRow,
  FieldConfigRow,
  SummaryRow,
} from '../types/docs';

export const CONNECTION_EXAMPLES = {
  postgres: `const { connectSandBox } = require("strawberrydb");

// PostgreSQL connection
await connectSandBox("postgresql://user:password@host/dbname?sslmode=require");`,
  mongo: `const { connectSandBox } = require("strawberrydb");

// MongoDB connection
await connectSandBox("mongodb+srv://user:password@cluster.mongodb.net/dbname");`,
  proxy: `const { strawberry } = require("strawberrydb");

// connectSandBox can also be invoked through the strawberry Proxy
await strawberry.connectSandBox("postgresql://user:password@host/dbname?sslmode=require");`,
};

export const DATA_TYPES: DataTypeRow[] = [
  {
    type: 'string',
    mongoose: 'String',
    postgres: 'TEXT (or VARCHAR(maxLength) if maxLength is provided)',
    note: 'Supports minLength, maxLength, uppercase, and lowercase options.',
  },
  {
    type: 'int',
    mongoose: 'Number',
    postgres: 'INTEGER',
    note: 'Default values are strictly validated to be integers.',
  },
  {
    type: 'float',
    mongoose: 'Number',
    postgres: 'DOUBLE PRECISION',
    note: 'Stores floating-point numbers cleanly across both engines.',
  },
  {
    type: 'boolean',
    mongoose: 'Boolean',
    postgres: 'BOOLEAN',
    note: 'Strict true/false values in Mongoose and PostgreSQL.',
  },
  {
    type: 'date',
    mongoose: 'Date',
    postgres: 'TIMESTAMP',
    note: 'Default values must be Date instances.',
  },
  {
    type: 'array',
    mongoose: 'Array',
    postgres: 'JSONB',
    note: 'Arrays are serialized to JSONB and appended with ::jsonb defaults in PG.',
  },
  {
    type: 'object',
    mongoose: 'Object',
    postgres: 'JSONB',
    note: 'Objects are stored as structured JSONB columns in PostgreSQL.',
  },
];

export const FIELD_CONFIG_ROWS: FieldConfigRow[] = [
  {
    property: 'type',
    type: 'Strawberry Type',
    required: 'Required',
    effect: 'Defines the field data type. Must be one of the 7 supported types above.',
  },
  {
    property: 'required',
    type: 'boolean',
    required: 'Optional (default: false)',
    effect:
      'If true, enforces presence (Mongoose required: true; PostgreSQL NOT NULL). If false or omitted, the field is nullable/optional.',
  },
  {
    property: 'default',
    type: 'Matches type',
    required: 'Optional',
    effect:
      'Sets a default value. Strictly validated against type (e.g., Date instance for "date", integer for "int"). Appends DEFAULT in PostgreSQL (with ::jsonb for arrays/objects).',
  },
  {
    property: 'unique',
    type: 'boolean',
    required: 'Optional (default: false)',
    effect: 'If true, enforces uniqueness (Mongoose unique: true; PostgreSQL UNIQUE).',
  },
  {
    property: 'minLength',
    type: 'number',
    required: 'Optional',
    effect:
      'Sets minimum string length. Mongoose minlength; PostgreSQL adds CHECK (length("col") >= minLength) on "string" fields.',
  },
  {
    property: 'maxLength',
    type: 'number',
    required: 'Optional',
    effect:
      'Sets maximum string length. Mongoose maxlength; PostgreSQL changes TEXT to VARCHAR(maxLength).',
  },
  {
    property: 'min / max',
    type: 'number',
    required: 'Optional',
    effect:
      'Sets numeric lower/upper bounds in Mongoose (min / max). Ignored in PostgreSQL DDL.',
    pgIgnored: true,
  },
  {
    property: 'uppercase / lowercase',
    type: 'boolean',
    required: 'Optional (default: false)',
    effect:
      'Automatically transforms string casing in Mongoose. Ignored in PostgreSQL DDL.',
    pgIgnored: true,
  },
];

export const API_METHODS: ApiMethodDoc[] = [
  {
    id: 'createSchema',
    section: '4.1',
    name: 'createSchema()',
    signature: 'await strawberry.<schemaName>.createSchema(schemaDefination, returnValue?)',
    summary:
      'Creates a new Mongoose model (MongoDB) or executes CREATE TABLE IF NOT EXISTS (PostgreSQL) with an automatic _id primary key.',
    parameters: [
      {
        name: 'schemaDefination',
        type: 'Record<string, strawberryField>',
        required: 'Required',
        details:
          'Object mapping each column/field name to its strawberryField configuration. Throws an error if _id or id is included.',
      },
      {
        name: 'returnValue',
        type: 'boolean',
        required: 'Optional (default: false)',
        details:
          'false or omitted: Creates the schema/table silently and returns undefined. true: Returns the registered Mongoose Model (MongoDB) or the pg.QueryResult object (PostgreSQL). Non-boolean: Throws a validation error.',
      },
    ],
    supportsReturnValueToggle: true,
    exampleBasic: `// Without returnValue (defaults to false - returns undefined)
await strawberry.users.createSchema({
  name: { type: "string", required: true, minLength: 2, maxLength: 50 },
  email: { type: "string", required: true, unique: true },
  age: { type: "int", default: 18 }
});`,
    exampleReturnTrue: `// With returnValue = true (returns Mongoose Model or PostgreSQL QueryResult)
const accountModel = await strawberry.account.createSchema({
  accountNumber: { type: "string", unique: true },
  balance: { type: "float", default: 0.0 }
}, true);`,
    postgresPreview: `CREATE TABLE IF NOT EXISTS "users" (
  "_id" UUID PRIMARY KEY,
  "name" VARCHAR(50) NOT NULL CHECK (length("name") >= 2),
  "email" TEXT NOT NULL UNIQUE,
  "age" INTEGER DEFAULT 18
);`,
    mongoPreview: `const usersSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2, maxlength: 50 },
  email: { type: String, required: true, unique: true },
  age: { type: Number, default: 18 }
});
mongoose.model("users", usersSchema);`,
    returnSummary: 'undefined (or Model / pg.QueryResult when returnValue is true)',
  },
  {
    id: 'createRelation',
    section: '4.2',
    name: 'createRelation()',
    signature: 'await strawberry.<table1>.createRelation(table2, addedProperties, returnValue?)',
    summary:
      'Links table1 (child) to table2 (parent) by adding a reference field named addedProperties to table1. In MongoDB, it adds an ObjectId field with ref: table2. In PostgreSQL, it adds a UUID column and a FOREIGN KEY constraint referencing table2("_id") with ON DELETE CASCADE.',
    parameters: [
      {
        name: 'table2',
        type: 'string',
        required: 'Required',
        details:
          'Name of the existing parent schema/table being referenced. Throws an error if either table1 or table2 does not exist.',
      },
      {
        name: 'addedProperties',
        type: 'string',
        required: 'Required',
        details:
          'Name of the foreign key column/field to add to table1 (e.g., "userId").',
      },
      {
        name: 'returnValue',
        type: 'boolean',
        required: 'Optional (default: false)',
        details:
          'false or omitted: Creates the relation and returns undefined. true: Returns a confirmation message string (e.g., "userId from users successfully added to account"). Non-boolean: Throws a validation error.',
      },
    ],
    supportsReturnValueToggle: true,
    exampleBasic: `// Creates foreign key silently (returns undefined)
await strawberry.account.createRelation("users", "userId");`,
    exampleReturnTrue: `// Adds "userId" to "account" referencing "users._id" and returns confirmation string
const msg = await strawberry.account.createRelation("users", "userId", true);
// => "userId from users successfully added to account"`,
    postgresPreview: `ALTER TABLE "account"
ADD COLUMN "userId" UUID,
ADD CONSTRAINT fk_account_userId
  FOREIGN KEY ("userId") REFERENCES "users"("_id")
  ON DELETE CASCADE;`,
    mongoPreview: `accountSchema.add({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" }
});`,
    returnSummary: 'undefined (or confirmation string when returnValue is true)',
  },
  {
    id: 'insertRecord',
    section: '4.3',
    name: 'insertRecord()',
    signature: 'await strawberry.<schemaName>.insertRecord(schemaProperty)',
    summary:
      'Inserts a single record into the specified schema/table and returns the newly created record (including its auto-generated _id). In PostgreSQL, a UUID is generated automatically for _id, arrays are serialized to JSONB, and common SQL constraint errors are normalized into readable messages.',
    parameters: [
      {
        name: 'schemaProperty',
        type: 'Record<string, any>',
        required: 'Required',
        details:
          'Non-empty object of field-value pairs. Must not contain _id or id. Passing an empty object throws an error.',
      },
    ],
    exampleBasic: `const user = await strawberry.users.insertRecord({
  name: "Strawberry",
  email: "strawberry@gmail.com",
  age: 20
});

// Use the returned _id to insert a related record
const account = await strawberry.account.insertRecord({
  accountNumber: "102643",
  balance: 100.2,
  userId: user._id
});`,
    postgresPreview: `INSERT INTO "users" ("_id", "name", "email", "age")
VALUES (gen_random_uuid(), $1, $2, $3)
RETURNING *;`,
    mongoPreview: `await UsersModel.create({
  name: "Strawberry",
  email: "strawberry@gmail.com",
  age: 20
});`,
    returnSummary: 'Newly inserted record object (including auto-generated _id)',
  },
  {
    id: 'selectRecord',
    section: '4.4',
    name: 'selectRecord()',
    signature: 'await strawberry.<schemaName>.selectRecord(conditionString?)',
    summary:
      'Queries records from the specified schema/table and returns an array of plain JavaScript objects (lean() with _id in MongoDB; result.rows in PostgreSQL).',
    parameters: [
      {
        name: 'conditionString',
        type: 'string',
        required: 'Optional',
        details:
          'Omitted (undefined): Returns all records in the collection/table. Provided: Must be a non-empty SQL-like WHERE clause (e.g., WHERE age >= 18). Passing an empty or whitespace-only string throws an error.',
      },
    ],
    exampleBasic: `// Fetch all users
const allUsers = await strawberry.users.selectRecord();

// Fetch filtered users
const filtered = await strawberry.users.selectRecord(
  \`WHERE age <= 20 AND name = "Strawberry"\`
);`,
    postgresPreview: `SELECT * FROM "users"
WHERE age <= 20 AND name = 'Strawberry';`,
    mongoPreview: `await UsersModel.find({
  age: { $lte: 20 },
  name: "Strawberry"
}).lean();`,
    returnSummary: 'Array of plain record objects',
  },
  {
    id: 'updateRecord',
    section: '4.5',
    name: 'updateRecord()',
    signature: 'await strawberry.<schemaName>.updateRecord(conditionString, updateProps)',
    summary:
      'Updates all records matching the condition. Returns the Mongoose updateMany result (MongoDB) or pg.QueryResult (PostgreSQL). Both parameters are strictly required.',
    parameters: [
      {
        name: 'conditionString',
        type: 'string',
        required: 'Required',
        details:
          'Non-empty SQL-like WHERE clause targeting records to update. Cannot be omitted or empty.',
      },
      {
        name: 'updateProps',
        type: 'Record<string, any>',
        required: 'Required',
        details:
          'Non-empty object of fields and new values to apply ($set in MongoDB; SET in PostgreSQL).',
      },
    ],
    exampleBasic: `const res = await strawberry.users.updateRecord(
  \`WHERE age <= 20 AND name = "Kashyap Das"\`,
  { email: "updated@example.com" }
);`,
    postgresPreview: `UPDATE "users"
SET "email" = $1
WHERE age <= 20 AND name = 'Kashyap Jyoti Das';`,
    mongoPreview: `await UsersModel.updateMany(
  { age: { $lte: 20 }, name: "Kashyap Jyoti Das" },
  { $set: { email: "updated@example.com" } }
);`,
    returnSummary: 'Mongoose updateMany result or pg.QueryResult',
  },
  {
    id: 'deleteRecord',
    section: '4.6',
    name: 'deleteRecord()',
    signature: 'await strawberry.<schemaName>.deleteRecord(conditionString?)',
    summary:
      'Deletes matching records and performs cascade deletion of dependent child records (via ON DELETE CASCADE in PostgreSQL and recursive reference traversal in MongoDB). Returns { acknowledged: true, deletedCount: number }.',
    parameters: [
      {
        name: 'conditionString',
        type: 'string',
        required: 'Optional',
        details:
          'Omitted (undefined): Deletes all records in the collection/table. Provided: Must be a non-empty condition expression. Passing an empty or whitespace-only string throws an error.',
      },
    ],
    exampleBasic: `// Cascade delete matching record(s) — omit leading WHERE keyword!
const result = await strawberry.users.deleteRecord(\`name = "Strawberry"\`);
// => { acknowledged: true, deletedCount: 1 }

// Delete all records in the table/collection
const cleared = await strawberry.users.deleteRecord();`,
    postgresPreview: `-- Note: StrawberryDB prepends WHERE automatically in PostgreSQL
DELETE FROM "users"
WHERE name = 'Strawberry';`,
    mongoPreview: `// Recursive reference traversal removes linked child documents too
await UsersModel.deleteMany({ name: "Strawberry" });`,
    warningTitle: 'Important Syntax Note for deleteRecord()',
    warningBody:
      'Unlike selectRecord() and updateRecord(), the PostgreSQL implementation of deleteRecord() automatically prepends WHERE to your condition string. Pass the condition expression without the leading WHERE keyword (for example: strawberry.users.deleteRecord(`name = "Strawberry"`)).',
    returnSummary: '{ acknowledged: true, deletedCount: number }',
  },
];

export const CONNECTOR_IMPORT_EXAMPLE = `const { mongoToPostgres, postgresToMongoose } = require("strawberrydb");`;

export const CONNECTOR_METHODS: ConnectorMethodDoc[] = [
  {
    id: 'mongoToPostgres',
    section: '5.1',
    name: 'mongoToPostgres()',
    signature:
      'await mongoToPostgres(sourceUrl, destinationUrl, collections?, databaseName?, migrateData?)',
    sourceEngine: 'MongoDB',
    destinationEngine: 'PostgreSQL',
    filterParamName: 'collections',
    sampleFilterItems: ['users', 'account'],
    summary:
      'Pipes schemas and (optionally) documents from a source MongoDB database into a destination PostgreSQL database. It inspects documents in each selected collection to infer PostgreSQL table schemas, creates the tables, and optionally inserts all records. Empty collections are automatically skipped because a schema cannot be inferred from zero records.',
    parameters: [
      {
        name: 'sourceUrl',
        type: 'string',
        required: 'Required',
        details: 'Source MongoDB connection URI.',
      },
      {
        name: 'destinationUrl',
        type: 'string',
        required: 'Required',
        details: 'Destination PostgreSQL connection URI.',
      },
      {
        name: 'collections',
        type: 'string[]',
        required: 'Optional (default: [])',
        details:
          '[] or omitted: Discovers and migrates all collections in the database. Array of names: Migrates only the listed collections. Throws an error if any requested collection is not found.',
      },
      {
        name: 'databaseName',
        type: 'string',
        required: 'Optional (default: "test")',
        details: 'Name of the source MongoDB database to read collections from.',
      },
      {
        name: 'migrateData',
        type: 'boolean',
        required: 'Optional (default: false)',
        details:
          'false or omitted: Infers schemas and creates PostgreSQL tables only (status: "schema_created"). true: Creates tables and migrates all documents into PostgreSQL (status: "completed").',
      },
    ],
    returnKeys: [
      'success',
      'database',
      'tables',
      'dataMigrated',
      'skippedCollections',
      'migrationResults',
    ],
    returnSummary:
      '{ success, database, tables, dataMigrated, skippedCollections, migrationResults }',
    calloutTitle: 'Empty Collections & Missing Names',
    calloutBody:
      'Empty MongoDB collections are automatically skipped and reported in skippedCollections because a PostgreSQL schema cannot be inferred from zero records. Passing a collection name that does not exist throws an error.',
    schemaOnlyNote:
      'Infers schemas from existing documents and creates PostgreSQL tables only (status: "schema_created").',
    migrateDataNote:
      'Creates PostgreSQL tables and migrates all MongoDB documents (status: "completed").',
    exampleSourceUrl: 'mongodb+srv://user:password@cluster.mongodb.net/',
    exampleDestUrl: 'postgresql://user:password@host/dbname?sslmode=require',
    exampleDbName: 'Paytm',
    defaultReturnStatus: 'schema_created',
    completedReturnStatus: 'completed',
  },
  {
    id: 'postgresToMongoose',
    section: '5.2',
    name: 'postgresToMongoose()',
    signature:
      'await postgresToMongoose(sourceUrl, destinationUrl, tables?, databaseName?, migrateData?)',
    sourceEngine: 'PostgreSQL',
    destinationEngine: 'MongoDB',
    filterParamName: 'tables',
    sampleFilterItems: ['users', 'account'],
    summary:
      'Pipes schemas and (optionally) rows from a source PostgreSQL database into a destination MongoDB database. It reads PostgreSQL table metadata, generates corresponding Mongoose schemas and models, and optionally converts and inserts all table rows as MongoDB documents.',
    parameters: [
      {
        name: 'sourceUrl',
        type: 'string',
        required: 'Required',
        details: 'Source PostgreSQL connection URI.',
      },
      {
        name: 'destinationUrl',
        type: 'string',
        required: 'Required',
        details: 'Destination MongoDB connection URI.',
      },
      {
        name: 'tables',
        type: 'string[]',
        required: 'Optional (default: [])',
        details:
          '[] or omitted: Reads and migrates all tables in the PostgreSQL schema. Array of names: Migrates only the specified tables.',
      },
      {
        name: 'databaseName',
        type: 'string',
        required: 'Optional (default: "test")',
        details: 'Target MongoDB database name where models and documents are created.',
      },
      {
        name: 'migrateData',
        type: 'boolean',
        required: 'Optional (default: false)',
        details:
          'false or omitted: Generates Mongoose schemas and registers models only. true: Converts PostgreSQL rows into documents and inserts them into MongoDB.',
      },
    ],
    returnKeys: [
      'success',
      'database',
      'tables',
      'dataMigrated',
      'migrationResults',
      'models',
    ],
    returnSummary:
      '{ success, database, tables, dataMigrated, migrationResults, models }',
    calloutTitle: 'Models Returned Directly',
    calloutBody:
      'Unlike mongoToPostgres(), postgresToMongoose() returns a models field containing the registered Mongoose models generated from your PostgreSQL table metadata.',
    schemaOnlyNote:
      'Generates Mongoose schemas and registers models only without inserting rows.',
    migrateDataNote:
      'Generates Mongoose models, converts PostgreSQL rows into documents, and inserts them into MongoDB.',
    exampleSourceUrl: 'postgresql://user:password@host/dbname?sslmode=require',
    exampleDestUrl: 'mongodb+srv://user:password@cluster.mongodb.net/',
    exampleDbName: 'Paytm',
  },
];

export const SUMMARY_ROWS: SummaryRow[] = [
  {
    method: 'connectSandBox',
    methodId: 'connect',
    requiredParams: 'url',
    optionalParams: 'None',
    defaultReturn: 'void',
  },
  {
    method: 'createSchema',
    methodId: 'createSchema',
    requiredParams: 'schemaDefination',
    optionalParams: 'returnValue (false)',
    defaultReturn: 'undefined (Model/Result if true)',
  },
  {
    method: 'createRelation',
    methodId: 'createRelation',
    requiredParams: 'table2, addedProperties',
    optionalParams: 'returnValue (false)',
    defaultReturn: 'undefined (String if true)',
  },
  {
    method: 'insertRecord',
    methodId: 'insertRecord',
    requiredParams: 'schemaProperty',
    optionalParams: 'None',
    defaultReturn: 'Inserted record object',
  },
  {
    method: 'selectRecord',
    methodId: 'selectRecord',
    requiredParams: 'None',
    optionalParams: 'conditionString',
    defaultReturn: 'Array of record objects',
  },
  {
    method: 'updateRecord',
    methodId: 'updateRecord',
    requiredParams: 'conditionString, updateProps',
    optionalParams: 'None',
    defaultReturn: 'Driver update result',
  },
  {
    method: 'deleteRecord',
    methodId: 'deleteRecord',
    requiredParams: 'None',
    optionalParams: 'conditionString',
    defaultReturn: '{ acknowledged, deletedCount }',
  },
  {
    method: 'mongoToPostgres',
    methodId: 'mongoToPostgres',
    requiredParams: 'sourceUrl, destinationUrl',
    optionalParams: 'collections ([]), databaseName ("test"), migrateData (false)',
    defaultReturn: 'Migration summary object',
  },
  {
    method: 'postgresToMongoose',
    methodId: 'postgresToMongoose',
    requiredParams: 'sourceUrl, destinationUrl',
    optionalParams: 'tables ([]), databaseName ("test"), migrateData (false)',
    defaultReturn: 'Migration summary & models',
  },
];
