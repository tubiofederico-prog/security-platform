'use client';

interface TableProps {
  columns: { header: string; accessor: string; render?: (value: any, row: any) => React.ReactNode }[];
  data: any[];
  onRowClick?: (row: any) => void;
  striped?: boolean;
}

export function Table({ columns, data, onRowClick, striped = true }: TableProps) {
  return (
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map((column) => (
              <th
                key={column.accessor}
                className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`border-b border-gray-200 transition-colors ${
                striped && rowIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'
              } ${onRowClick ? 'hover:bg-blue-50 cursor-pointer' : ''}`}
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((column) => (
                <td key={column.accessor} className="px-6 py-4 text-sm text-gray-900">
                  {column.render ? column.render(row[column.accessor], row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
