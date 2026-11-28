import type { BlockProps } from "../types";
import { BlockTitle } from "../BlockTitle";
import { listOf } from "../listOf";

/** Scrolls sideways on phones; the first column stays pinned so rows keep their label. */
export function Table({ block }: BlockProps<"table">) {
  const columns = listOf(block.columns);
  const rows = listOf(block.rows).map((r) => listOf(r));

  return (
    <figure>
      <BlockTitle>{block.caption}</BlockTitle>
      <div className="-mx-4 overflow-x-auto pr-4 sm:mx-0 sm:pr-0">
        <table className="w-full min-w-max border-collapse text-left text-[0.95rem]">
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={i} className={`border-b-2 border-ink/80 px-3 py-2 font-semibold ${i === 0 ? STICKY : ""}`}>
                  {i === 0 ? <div className={CAP}>{c}</div> : c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className="border-b border-line">
                {row.map((cell, i) => (
                  <td key={i} className={`px-3 py-2.5 align-top ${i === 0 ? `${STICKY} font-medium` : "text-ink/85"}`}>
                    {i === 0 ? <div className={CAP}>{cell}</div> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

const STICKY = "sticky left-0 bg-paper";

/**
 * On phones the pinned label column is at most 45% of the screen wide and wraps past that,
 * so the values stay visible; short labels keep their own width. The cap sits on an inner div
 * because browsers ignore max-width on table cells.
 */
const CAP = "max-w-[45vw] sm:max-w-none";
