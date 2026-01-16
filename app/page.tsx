'use client'; // jika pakai Next.js app directory

import { useState } from "react";

interface Page {
  id: number;
  label: string;
}

const pagesData: Page[] = [
  { id: 1, label: "Page 1" },
  { id: 2, label: "Page 2" },
  { id: 3, label: "Page 3" },
  { id: 4, label: "Page 4" },
  { id: 5, label: "Page 5" },
  { id: 6, label: "Page 6" },
];

export default function PagesSelector() {
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const allSelected = selectedPages.length === pagesData.length;

  const toggleAll = () => {
    if (allSelected) setSelectedPages([]);
    else setSelectedPages(pagesData.map(p => p.id));
  };

  const togglePage = (id: number) => {
    setSelectedPages(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const handleDone = () => {
    alert("Selected pages: " + selectedPages.join(", "));
  };

  return (
    <div className="card">
      <div className="title">Pages</div>

      <div className="list">
        <div className="item">
          <span className="label">All pages</span>
          <input
            type="checkbox"
            className="checkbox"
            checked={allSelected}
            onChange={toggleAll}
          />
        </div>

        {pagesData.map(page => (
          <div key={page.id} className="item">
            <span className="label">{page.label}</span>
            <input
              type="checkbox"
              className="checkbox"
              checked={selectedPages.includes(page.id)}
              onChange={() => togglePage(page.id)}
            />
          </div>
        ))}
      </div>

      <div className="footer">
        <button className="btn" onClick={handleDone}>
          Done
        </button>
      </div>

      {/* Styles bisa langsung diimport CSS global atau inline */}
      <style jsx>{`
        .card {
          width: 320px;
          height: 420px;
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          padding: 16px;
        }
        .title {
          font-size: 14px;
          font-weight: 500;
          color: #111827;
          margin-bottom: 12px;
        }
        .list {
          flex: 1;
          overflow-y: auto;
          padding-right: 4px;
        }
        .item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        .item:last-child {
          border-bottom: none;
        }
        .label {
          font-size: 14px;
          color: #111827;
        }
        .checkbox {
          appearance: none;
          width: 16px;
          height: 16px;
          border: 1.5px solid #d1d5db;
          border-radius: 4px;
          cursor: pointer;
          position: relative;
          background: #fff;
        }
        .checkbox:checked {
          background: #2563eb;
          border-color: #2563eb;
        }
        .checkbox:checked::after {
          content: "";
          position: absolute;
          left: 4px;
          top: 1px;
          width: 4px;
          height: 8px;
          border: solid #fff;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
        .checkbox:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .footer {
          padding-top: 12px;
        }
        .btn {
          width: 100%;
          height: 40px;
          background: #facc15;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn:hover {
          filter: brightness(0.95);
        }
        .btn:active {
          filter: brightness(0.9);
        }
      `}</style>
    </div>
  );
}
