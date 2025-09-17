"use client";

import { DataGrid } from "react-data-grid";

const columns = [
  { key: "id", name: "ID", width: 80 },
  { key: "title", name: "Title" },
  { key: "count", name: "Count", width: 120 }
];

const rows = [
  { id: 0, title: "Task 0", count: 20 },
  { id: 1, title: "Task 1", count: 40 },
  { id: 2, title: "Task 2", count: 60 },
  { id: 3, title: "Task 3", count: 80 },
  { id: 4, title: "Task 4", count: 100 }
];

export default function HomePage() {
  const containerStyle = {
    padding: 0
  };

  return (
    <main style={{ padding: 24, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0 }}>React Data Grid 샘플</h1>
      <p style={{ marginTop: 0, color: "#475569" }}>
        윤곽선이 있는 테이블 예시입니다. 더 많은 예시는 공식 문서(react-data-grid) 참고.
      </p>

      <div style={containerStyle}>
        <DataGrid
          columns={columns}
          rows={rows}
          style={{
            height: 360,
            border: "1px solid #cbd5e1",
            borderRadius: 8,
            "--rdg-border-color": "#94a3b8",
            "--rdg-border-width": "1px"
          }}
        />
      </div>

      <p style={{ color: "#64748b" }}>
        AG Grid 데모는 <code>/grids</code> 페이지에서 확인하세요.
      </p>
    </main>
  );
}
