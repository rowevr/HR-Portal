import type { ReactNode } from "react";

interface Employee {
  name: string;
  department: string;
  email: string;
  username?: string;
  password?: string;
}

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

interface ApproveLeaveModalProps {
  addEmployee: (leaves: any) => void;
}

interface EmployeeModalProps {
  addEmployee: (employee: Employee) => void;
}

type LayoutProps = {
  children: ReactNode;
};

interface LeaveModalProps {
  addLeave: (leave: Leave) => void;
}

interface Leave {
  ID: number;
  leaveType: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  status?: string;
}

export type {
  Leave,
  Employee,
  ProtectedRouteProps,
  ApproveLeaveModalProps,
  EmployeeModalProps,
  LayoutProps,
  LeaveModalProps,
};
