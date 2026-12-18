export type StrawberryTypeName =
  | 'string'
  | 'int'
  | 'float'
  | 'boolean'
  | 'date'
  | 'array'
  | 'object';

export interface DataTypeRow {
  type: StrawberryTypeName;
  mongoose: string;
  postgres: string;
  note?: string;
}

export interface FieldConfigRow {
  property: string;
  type: string;
  required: string;
  effect: string;
  pgIgnored?: boolean;
}

export interface MethodParameter {
  name: string;
  type: string;
  required: string;
  details: string;
}

export interface ApiMethodDoc {
  id: string;
  section: string;
  name: string;
  signature: string;
  summary: string;
  parameters: MethodParameter[];
  supportsReturnValueToggle?: boolean;
  exampleBasic: string;
  exampleReturnTrue?: string;
  postgresPreview: string;
  mongoPreview: string;
  warningTitle?: string;
  warningBody?: string;
  returnSummary: string;
}

export interface SummaryRow {
  method: string;
  methodId: string;
  requiredParams: string;
  optionalParams: string;
  defaultReturn: string;
}

export interface SchemaFieldItem {
  id: string;
  name: string;
  type: StrawberryTypeName;
  required: boolean;
  unique: boolean;
  defaultValue: string;
  minLength: string;
  maxLength: string;
  min: string;
  max: string;
  uppercase: boolean;
  lowercase: boolean;
}

export type ConnectorDirection = 'mongoToPostgres' | 'postgresToMongoose';

export interface ConnectorMethodDoc {
  id: ConnectorDirection;
  section: string;
  name: string;
  signature: string;
  sourceEngine: 'MongoDB' | 'PostgreSQL';
  destinationEngine: 'PostgreSQL' | 'MongoDB';
  filterParamName: 'collections' | 'tables';
  sampleFilterItems: string[];
  summary: string;
  parameters: MethodParameter[];
  returnKeys: string[];
  returnSummary: string;
  calloutTitle?: string;
  calloutBody?: string;
  schemaOnlyNote: string;
  migrateDataNote: string;
  exampleSourceUrl: string;
  exampleDestUrl: string;
  exampleDbName: string;
  defaultReturnStatus?: string;
  completedReturnStatus?: string;
}
