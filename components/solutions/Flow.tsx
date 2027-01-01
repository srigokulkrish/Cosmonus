import { Fragment, type CSSProperties } from "react";

/** Parts of a system in order, with the connections between them running. Stands upright on phones. */
export function Flow({ nodes }: { nodes: string[] }) {
  return (
    <ol data-reveal="play" className="flow flex list-none flex-col p-0 sm:flex-row sm:items-center">
      {nodes.map((n, i) => (
        <Fragment key={n}>
          {i > 0 && <li role="presentation" aria-hidden="true" style={{ "--i": i } as CSSProperties} className="wire max-sm:ml-5 max-sm:h-4 max-sm:w-px max-sm:min-w-0 max-sm:flex-none max-sm:after:hidden" />}
          <li className="rounded-[4px] border border-edge px-4 py-3 text-[15px] leading-snug sm:max-w-[9.5em]">{n}</li>
        </Fragment>
      ))}
    </ol>
  );
}
