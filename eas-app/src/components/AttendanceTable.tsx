// eas-app/src/components/AttendanceTable.tsx
import type { AttendanceLog } from "../types/attendance";
import styled from "styled-components";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

interface Props {
  logs: AttendanceLog[];
}

export const AttendanceTable = ({ logs }: Props) => {
  const exportToExcel = () => {
    if (!logs || logs.length === 0) {
      alert("No attendance data to export.");
      return;
    }

    // Format logs for cleaner export
    const formattedLogs = logs.map((log) => ({
      "Employee Name": log.name || "—",
      "Check In": log.check_in
        ? new Date(log.check_in).toLocaleString()
        : "—",
      "Check Out": log.check_out
        ? new Date(log.check_out).toLocaleString()
        : "—",
      "Method": log.method || "—",
    }));

    // Convert to worksheet
    const worksheet = XLSX.utils.json_to_sheet(formattedLogs);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance Logs");

    // Create Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, `attendance_logs_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  return (
    <TableWrapper>
      <HeaderBar>
        <Title>Attendance Logs</Title>
        <ExportButton onClick={exportToExcel}>⬇ Export to Excel</ExportButton>
      </HeaderBar>

      <StyledTable>
        <thead>
          <tr>
            <Th>Employee Name</Th>
            <Th>Check In</Th>
            <Th>Check Out</Th>
            <Th>Method</Th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, idx) => (
            <Tr key={idx}>
              <Td>{log.name || "—"}</Td>
              <Td>
                {log.check_in
                  ? new Date(log.check_in).toLocaleString()
                  : "—"}
              </Td>
              <Td>
                {log.check_out
                  ? new Date(log.check_out).toLocaleString()
                  : "—"}
              </Td>
              <Td>{log.method}</Td>
            </Tr>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};

// Styled Components
const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  padding: 16px;
`;

const HeaderBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const Title = styled.h3`
  color: #b71c1c;
  font-size: 18px;
  font-weight: 700;
  margin: 0;
`;

const ExportButton = styled.button`
  background-color: #b71c1c;
  color: #fff;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #d32f2f;
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(183, 28, 28, 0.3);
  }

  &:active {
    transform: scale(0.97);
  }
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 600px;

  thead {
    background: #b71c1c;
    color: #fff;
  }
`;

const Th = styled.th`
  text-align: left;
  padding: 12px 16px;
  font-weight: 600;
  font-size: 14px;
`;

const Tr = styled.tr`
  &:nth-child(even) {
    background: #f9f9f9;
  }

  &:hover {
    background: rgba(211, 47, 47, 0.1);
  }
`;

const Td = styled.td`
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
  color: #333;
`;
