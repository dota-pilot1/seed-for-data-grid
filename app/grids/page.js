"use client";

import { DataGrid } from "react-data-grid";
import { useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";

const rdgColumns = [
  { key: "id", name: "ID", width: 80 },
  { key: "title", name: "Title" },
  { key: "priority", name: "Priority" }
];

const rdgRows = [
  { id: 0, title: "Task 0", priority: "Low" },
  { id: 1, title: "Task 1", priority: "Medium" },
  { id: 2, title: "Task 2", priority: "High" }
];

export default function GridsPage() {
  const [rowData] = useState([
    { make: "Toyota", model: "Celica", price: 35000 },
    { make: "Ford", model: "Mondeo", price: 32000 },
    { make: "Porsche", model: "Boxster", price: 72000 }
  ]);

  const columnDefs = useMemo(
    () => [
      { field: "make" },
      { field: "model" },
      { field: "price" }
    ],
    []
  );

  return (
    <main style={{ padding: 24, display: "grid", gap: 24 }}>
      <section>
        <h2>react-data-grid</h2>
        <div>
          <DataGrid
            columns={rdgColumns}
            rows={rdgRows}
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: 8,
              "--rdg-border-color": "#94a3b8",
              "--rdg-border-width": "1px"
            }}
          />
        </div>
      </section>

      <section>
        <h2>AG Grid</h2>
        <div className="ag-theme-alpine" style={{ height: 300, width: "100%" }}>
          <AgGridReact rowData={rowData} columnDefs={columnDefs} />
        </div>
      </section>
    </main>
  );
}
