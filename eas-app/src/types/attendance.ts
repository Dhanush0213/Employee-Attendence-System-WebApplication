export interface AttendanceLog {
  user_id: number;
  name: string;
  check_in?: string;
  check_out?: string;
  method: string;
}
