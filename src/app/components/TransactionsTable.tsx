// src/components/TransactionsTable.tsx
import { useState } from 'react';
import { useTable, useSortBy, usePagination, useGlobalFilter } from 'react-table';
import { Button, Select, TextInput } from 'flowbite-react';

const TransactionsTable = ({ data }: { data: any[] }) => {
  const columns = [
    { accessor: 'idQuote', Header: 'Id Quote' },
    { accessor: 'idQuoteCertificate', Header: 'Id Certificate' },
    { accessor: 'categoryGood', Header: 'Category Good / Provider / Customer / Insured Name' },
    { accessor: 'createDate', Header: 'Create Date' },
    { accessor: 'status', Header: 'Status' },
    { accessor: 'totalQuote', Header: 'Total Quote' },
    { accessor: 'premium', Header: 'Premium' },
    { Header: 'Actions', Cell: ({ }) => (
      <div>
        <Button size="xs" color="gray">Download Quote</Button>
        <Button size="xs" color="blue">Edit Certificate</Button>
      </div>
    ) }
  ];

  const [globalFilter, setGlobalFilter] = useState('');

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow, state, setGlobalFilter, page, canPreviousPage, canNextPage, pageOptions, pageCount, gotoPage, nextPage, previousPage, setPageSize } = useTable(
    { columns, data },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  return (
    <div>
      {/* Filtros */}
      <div className="flex space-x-4 mb-4">
        <TextInput placeholder="From Date" type="date" />
        <TextInput placeholder="To Date" type="date" />
        <Select>
          <option>(all status)</option>
          {/* Opciones */}
        </Select>
        <TextInput placeholder="Search..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
        <Button color="gray">Clear</Button>
      </div>
      <table {...getTableProps()} className="table table-striped">
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(column => (
                <th {...column.getHeaderProps(column.getSortByToggleProps())}>
                  {column.render('Header')}
                  <span>{(column as any).isSorted ? ((column as any).isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map(row => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()}>
                {row.cells.map(cell => (
                  <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      {/* Pagination */}
      <div className="flex justify-between mt-4">
        <Button onClick={() => previousPage()} disabled={!canPreviousPage}>Previous</Button>
        <span>Page {state.pageIndex + 1} of {pageOptions.length}</span>
        <Button onClick={() => nextPage()} disabled={!canNextPage}>Next</Button>
        <Select value={state.pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
          {[10, 20, 30].map(size => <option key={size} value={size}>{size} items per page</option>)}
        </Select>
      </div>
    </div>
  );
};

export default TransactionsTable;