type TableProps = {
  headers?: string[];
  rows?: string[][];
};

export default function Table({ headers = [], rows = [] }: TableProps) {
  return (
    <table className="w-full border border-gray-300 rounded overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          {headers.length > 0 ? (
            headers.map((h) => (
              <th key={h} className="border px-2 py-1 text-left">
                {h}
              </th>
            ))
          ) : (
            <th className="border px-2 py-1 text-left text-gray-400">
              No headers
            </th>
          )}
        </tr>
      </thead>

      <tbody>
        {rows.length > 0 ? (
          rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="border px-2 py-1">
                  {cell}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td className="border px-2 py-4 text-center text-gray-400">
              No data
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
