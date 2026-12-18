import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CodeBlock } from '../common/CodeBlock';
import { useGsapReveal } from '../../hooks/useGsapReveal';

export function QuickStartStrip() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section ref={ref} className="mx-auto w-full min-w-0 max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div data-reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf-400">
            Quickstart
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">
            Up and running in 3 steps
          </h2>
        </div>
        <Link
          to="/playground"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-berry-300 hover:text-berry-200"
        >
          Try the live compiler playground
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid min-w-0 gap-5 lg:grid-cols-3">
        <div data-reveal className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-berry-600 text-xs">
              1
            </span>
            Install Package
          </div>
          <CodeBlock label="terminal" accent="berry" compact code="npm i strawberrydb" />
        </div>

        <div data-reveal className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-berry-600 text-xs">
              2
            </span>
            Connect Your Database
          </div>
          <CodeBlock
            label="connect.js"
            accent="sql"
            compact
            code={`const { strawberry, connectSandBox } = require("strawberrydb");

await connectSandBox(process.env.DATABASE_URL);`}
          />
        </div>

        <div data-reveal className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-berry-600 text-xs">
              3
            </span>
            Define Schema &amp; Query
          </div>
          <CodeBlock
            label="users.js"
            accent="mongo"
            compact
            code={`await strawberry.users.createSchema({
  name: { type: "string", required: true },
  age: { type: "int", default: 18 }
});
const users = await strawberry.users.selectRecord();`}
          />
        </div>
      </div>
    </section>
  );
}
