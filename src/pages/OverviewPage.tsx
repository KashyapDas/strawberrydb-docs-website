import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { CalloutBox } from '../components/docs/CalloutBox';
import { LINKS } from '../data/links';

export function OverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="berry">Section 1 · Overview</Badge>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Overview &amp; Proxy Architecture
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-300">
          StrawberryDB provides a single, consistent JavaScript/TypeScript API for working with
          both <strong className="text-white">PostgreSQL</strong> (via <code>pg.Pool</code>) and{' '}
          <strong className="text-white">MongoDB</strong> (via <code>mongoose</code>). By
          abstracting schema creation, relational links, and CRUD operations behind a unified
          interface, applications can switch between SQL and NoSQL backends without rewriting
          database logic.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-white">Installation</h2>
        <CodeBlock code={LINKS.installCmd} label="terminal" accent="berry" compact />
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-white">How the Proxy Works</h2>
        <p className="text-sm leading-relaxed text-zinc-300">
          StrawberryDB exposes a Proxy object named <code className="text-berry-300">strawberry</code>.
          Instead of passing the table or collection name as the first argument to every method, you
          access it directly as a property on <code className="text-berry-300">strawberry</code>:
        </p>
        <CodeBlock
          label="import.js"
          accent="berry"
          code={`const { strawberry, connectSandBox } = require("strawberrydb");

// Internally forwards "users" as schemaName / table1 to strawberryCore
await strawberry.users.selectRecord();`}
        />
        <p className="text-sm leading-relaxed text-zinc-400">
          Internally, the proxy intercepts the property name (e.g., <code>users</code>) and
          automatically forwards it as the first parameter (<code>schemaName</code> or{' '}
          <code>table1</code>) to the underlying <code>strawberryCore</code> class.
        </p>
      </div>

      <CalloutBox variant="info" title="Database Connectors (Pipe Migration)">
        Alongside <code>strawberry</code> and <code>connectSandBox</code>, StrawberryDB exports{' '}
        <code>mongoToPostgres</code> and <code>postgresToMongoose</code> for automated schema
        translation and optional data migration. See{' '}
        <Link to="/docs/connectors" className="font-semibold text-sky-200 underline hover:text-white">
          Section 5: Database Connectors
        </Link>
        .
      </CalloutBox>

      <div className="flex justify-end border-t border-obsidian-800 pt-6">
        <Link
          to="/docs/connect"
          className="inline-flex items-center gap-2 rounded-xl bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-berry-500"
        >
          Next: Connecting to a Database
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
