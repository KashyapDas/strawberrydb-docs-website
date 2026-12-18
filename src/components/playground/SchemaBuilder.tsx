import { useMemo, useState } from 'react';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';
import {
  INITIAL_SCHEMA_FIELDS,
  mapTypeToMongoose,
  mapTypeToPostgres,
} from '../../data/playgroundTemplates';
import type { SchemaFieldItem, StrawberryTypeName } from '../../types/docs';
import { CodeBlock } from '../common/CodeBlock';

const FIELD_TYPES: StrawberryTypeName[] = [
  'string',
  'int',
  'float',
  'boolean',
  'date',
  'array',
  'object',
];

export function SchemaBuilder() {
  const [tableName, setTableName] = useState('users');
  const [fields, setFields] = useState<SchemaFieldItem[]>(INITIAL_SCHEMA_FIELDS);
  const [returnTrue, setReturnTrue] = useState(false);

  const safeTable = tableName.trim().replace(/[^a-zA-Z0-9_]/g, '') || 'users';

  const reservedConflict = fields.find(
    (f) => f.name.trim() === '_id' || f.name.trim() === 'id'
  );

  const updateField = <K extends keyof SchemaFieldItem>(
    id: string,
    key: K,
    value: SchemaFieldItem[K]
  ) => {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, [key]: value } : f)));
  };

  const addField = () => {
    const newId = `f-${Date.now()}`;
    setFields((prev) => [
      ...prev,
      {
        id: newId,
        name: `field_${prev.length + 1}`,
        type: 'string',
        required: false,
        unique: false,
        defaultValue: '',
        minLength: '',
        maxLength: '',
        min: '',
        max: '',
        uppercase: false,
        lowercase: false,
      },
    ]);
  };

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  const outputs = useMemo(() => {
    const sbdLines = fields.map((f) => {
      const opts: string[] = [`type: "${f.type}"`];
      if (f.required) opts.push('required: true');
      if (f.unique) opts.push('unique: true');
      if (f.defaultValue.trim()) {
        const val =
          f.type === 'string'
            ? `"${f.defaultValue}"`
            : f.type === 'date'
            ? `new Date("${f.defaultValue}")`
            : f.defaultValue;
        opts.push(`default: ${val}`);
      }
      if (f.type === 'string' && f.minLength) opts.push(`minLength: ${Number(f.minLength)}`);
      if (f.type === 'string' && f.maxLength) opts.push(`maxLength: ${Number(f.maxLength)}`);
      if ((f.type === 'int' || f.type === 'float') && f.min) opts.push(`min: ${Number(f.min)}`);
      if ((f.type === 'int' || f.type === 'float') && f.max) opts.push(`max: ${Number(f.max)}`);
      if (f.type === 'string' && f.uppercase) opts.push('uppercase: true');
      if (f.type === 'string' && f.lowercase) opts.push('lowercase: true');
      return `  ${f.name.trim() || 'unnamed'}: { ${opts.join(', ')} }`;
    });

    const unified = `await strawberry.${safeTable}.createSchema({
${sbdLines.join(',\n')}
}${
      returnTrue ? ', true' : ''
    });`;

    const pgCols = [`  "_id" UUID PRIMARY KEY`];
    fields.forEach((f) => {
      const colName = f.name.trim() || 'unnamed';
      let line = `  "${colName}" ${mapTypeToPostgres(f.type, f.maxLength)}`;
      if (f.required) line += ' NOT NULL';
      if (f.unique) line += ' UNIQUE';
      if (f.defaultValue.trim()) {
        if (f.type === 'array' || f.type === 'object') {
          line += ` DEFAULT '${f.defaultValue}'::jsonb`;
        } else if (f.type === 'string' || f.type === 'date') {
          line += ` DEFAULT '${f.defaultValue}'`;
        } else {
          line += ` DEFAULT ${f.defaultValue}`;
        }
      }
      if (f.type === 'string' && f.minLength) {
        line += ` CHECK (length("${colName}") >= ${Number(f.minLength)})`;
      }
      pgCols.push(line);
    });
    const postgres = `CREATE TABLE IF NOT EXISTS "${safeTable}" (
${pgCols.join(',\n')}
);
-- Note: min/max and uppercase/lowercase are ignored in PostgreSQL DDL`;

    const mgLines = fields.map((f) => {
      const opts: string[] = [`type: ${mapTypeToMongoose(f.type)}`];
      if (f.required) opts.push('required: true');
      if (f.unique) opts.push('unique: true');
      if (f.defaultValue.trim()) {
        const val =
          f.type === 'string'
            ? `"${f.defaultValue}"`
            : f.type === 'date'
            ? `new Date("${f.defaultValue}")`
            : f.defaultValue;
        opts.push(`default: ${val}`);
      }
      if (f.type === 'string' && f.minLength) opts.push(`minlength: ${Number(f.minLength)}`);
      if (f.type === 'string' && f.maxLength) opts.push(`maxlength: ${Number(f.maxLength)}`);
      if ((f.type === 'int' || f.type === 'float') && f.min) opts.push(`min: ${Number(f.min)}`);
      if ((f.type === 'int' || f.type === 'float') && f.max) opts.push(`max: ${Number(f.max)}`);
      if (f.type === 'string' && f.uppercase) opts.push('uppercase: true');
      if (f.type === 'string' && f.lowercase) opts.push('lowercase: true');
      return `  ${f.name.trim() || 'unnamed'}: { ${opts.join(', ')} }`;
    });
    const mongo = `const ${safeTable}Schema = new mongoose.Schema({
${mgLines.join(',\n')}
});
mongoose.model("${safeTable}", ${safeTable}Schema);`;

    return { unified, postgres, mongo };
  }, [fields, safeTable, returnTrue]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-900/60 p-4 sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs font-medium text-zinc-300">
              Schema Name:
              <input
                type="text"
                value={tableName}
                onChange={(e) => setTableName(e.target.value)}
                className="w-36 rounded-lg border border-obsidian-600 bg-obsidian-950 px-3 py-1.5 font-mono text-xs text-white focus:border-berry-500 focus:outline-none"
              />
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-obsidian-700 bg-obsidian-950 px-3 py-1.5 text-xs text-zinc-200">
              <input
                type="checkbox"
                checked={returnTrue}
                onChange={(e) => setReturnTrue(e.target.checked)}
                className="accent-berry-500"
              />
              returnValue: true
            </label>
          </div>

          <button
            type="button"
            onClick={addField}
            className="inline-flex items-center gap-1.5 rounded-lg bg-berry-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-berry-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Field
          </button>
        </div>

        {reservedConflict && (
          <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>
              Validation Error: <strong>"{reservedConflict.name}"</strong> is a reserved field name.
              StrawberryDB automatically manages <code>_id</code> as ObjectId (MongoDB) / UUID PRIMARY
              KEY (PostgreSQL).
            </span>
          </div>
        )}

        <div className="space-y-3">
          {fields.map((field) => (
            <div
              key={field.id}
              className="grid items-center gap-3 rounded-xl border border-obsidian-700/70 bg-obsidian-950/75 p-3.5 lg:grid-cols-[1.1fr_0.9fr_1fr_auto]"
            >
              <input
                type="text"
                value={field.name}
                onChange={(e) => updateField(field.id, 'name', e.target.value)}
                placeholder="fieldName"
                className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs text-white focus:border-berry-500 focus:outline-none"
              />

              <select
                value={field.type}
                onChange={(e) => updateField(field.id, 'type', e.target.value as StrawberryTypeName)}
                className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs text-sky-300 focus:border-berry-500 focus:outline-none"
              >
                {FIELD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={field.defaultValue}
                onChange={(e) => updateField(field.id, 'defaultValue', e.target.value)}
                placeholder="default (optional)"
                className="rounded-lg border border-obsidian-700 bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs text-zinc-200 focus:border-berry-500 focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1 text-[11px] text-zinc-300">
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) => updateField(field.id, 'required', e.target.checked)}
                    className="accent-berry-500"
                  />
                  req
                </label>
                <label className="flex items-center gap-1 text-[11px] text-zinc-300">
                  <input
                    type="checkbox"
                    checked={field.unique}
                    onChange={(e) => updateField(field.id, 'unique', e.target.checked)}
                    className="accent-berry-500"
                  />
                  uniq
                </label>
                <button
                  type="button"
                  onClick={() => removeField(field.id)}
                  className="rounded-md p-1.5 text-zinc-500 hover:bg-rose-500/15 hover:text-rose-400"
                  aria-label={`Remove ${field.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {field.type === 'string' && (
                <div className="flex flex-wrap items-center gap-3 border-t border-obsidian-800/80 pt-2.5 text-[11px] text-zinc-400 lg:col-span-4">
                  <label className="flex items-center gap-1.5">
                    minLength
                    <input
                      type="number"
                      value={field.minLength}
                      onChange={(e) => updateField(field.id, 'minLength', e.target.value)}
                      className="w-16 rounded border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 text-white"
                    />
                  </label>
                  <label className="flex items-center gap-1.5">
                    maxLength
                    <input
                      type="number"
                      value={field.maxLength}
                      onChange={(e) => updateField(field.id, 'maxLength', e.target.value)}
                      className="w-16 rounded border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 text-white"
                    />
                  </label>
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={field.uppercase}
                      onChange={(e) => updateField(field.id, 'uppercase', e.target.checked)}
                      className="accent-seed-400"
                    />
                    uppercase (Mongo)
                  </label>
                  <label className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={field.lowercase}
                      onChange={(e) => updateField(field.id, 'lowercase', e.target.checked)}
                      className="accent-seed-400"
                    />
                    lowercase (Mongo)
                  </label>
                </div>
              )}

              {(field.type === 'int' || field.type === 'float') && (
                <div className="flex flex-wrap items-center gap-3 border-t border-obsidian-800/80 pt-2.5 text-[11px] text-zinc-400 md:col-span-4">
                  <label className="flex items-center gap-1.5">
                    min (Mongo)
                    <input
                      type="number"
                      value={field.min}
                      onChange={(e) => updateField(field.id, 'min', e.target.value)}
                      className="w-16 rounded border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 text-white"
                    />
                  </label>
                  <label className="flex items-center gap-1.5">
                    max (Mongo)
                    <input
                      type="number"
                      value={field.max}
                      onChange={(e) => updateField(field.id, 'max', e.target.value)}
                      className="w-16 rounded border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 text-white"
                    />
                  </label>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <CodeBlock code={outputs.unified} label="Generated createSchema()" accent="berry" />
        <div className="grid gap-4 xl:grid-cols-2">
          <CodeBlock code={outputs.postgres} label="PostgreSQL DDL Preview" accent="sql" />
          <CodeBlock code={outputs.mongo} label="Mongoose Schema Preview" accent="mongo" />
        </div>
      </div>
    </div>
  );
}
