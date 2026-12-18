import type { MethodParameter } from '../../types/docs';

interface ParameterTableProps {
  parameters: MethodParameter[];
}

export function ParameterTable({ parameters }: ParameterTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-obsidian-700/80 bg-obsidian-950/60">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="border-b border-obsidian-700/80 bg-obsidian-850/90 text-xs uppercase tracking-wider text-zinc-400">
          <tr>
            <th className="px-4 py-3 font-semibold">Parameter</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Required</th>
            <th className="px-4 py-3 font-semibold">Behavior / Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-obsidian-800/80">
          {parameters.map((param) => {
            const isRequired = param.required.toLowerCase().startsWith('required');
            return (
              <tr key={param.name} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono text-xs font-semibold text-berry-300">
                  {param.name}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-sky-300">
                  {param.type}
                </td>
                <td className="px-4 py-3 text-xs">
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${
                      isRequired
                        ? 'bg-berry-500/15 text-berry-300'
                        : 'bg-zinc-500/15 text-zinc-300'
                    }`}
                  >
                    {param.required}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs leading-relaxed text-zinc-300">
                  {param.details}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
