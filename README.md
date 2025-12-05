# Capstone Application

## Description
The Capstone Application is a role-based leave management system designed for employees and HR personnel. Employees can submit leave requests, while HR users can view, approve, or deny these requests. The application ensures data persistence using `localStorage` and provides a user-friendly interface for managing leave requests and employee data.

## Features
- **Employee Portal**:
  - Submit leave requests with details such as leave type, start date, end date, and reason.
  - View the status of submitted leave requests (Pending, Approved, Denied).
- **HR Portal**:
  - View all submitted leave requests.
  - Approve or deny leave requests.
  - Manage employee data (add, edit, delete employees).
- **Data Persistence**:
  - All data is stored in `localStorage` to ensure it persists across sessions.

### Using the Application
- **Employee Role**:
  1. Navigate to the Employee Portal.
  2. Submit a leave request using the provided form.
  3. View the status of your leave requests in the "My Leave Requests" section.
- **HR Role**:
  1. Navigate to the HR Portal.
  2. View all submitted leave requests in the "Approve Leave Requests" section.
  3. Approve or deny leave requests using the respective buttons.
  4. Manage employee data in the "Employee List" section.

## Technologies Used
- **Frontend**: React, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Data Persistence**: `localStorage`

## Future Enhancements
- Add authentication and role-based access control.
- Integrate a backend for centralized data storage.
- Add notifications for employees when their leave requests are approved or denied.


