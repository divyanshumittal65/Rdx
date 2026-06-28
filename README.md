# Employee Management System

A modern Employee Management System built with **React**, **TypeScript**, **Redux Toolkit**, and **Axios**. The application demonstrates state management, API integration, CRUD operations, filtering, searching, pagination, local persistence, and responsive UI design.

---

## Features

### Employee Management

* Fetch employees from a public API (JSONPlaceholder)
* Add new employees
* Edit existing employees
* Delete employees with confirmation modal
* Form validation

### Search & Filtering

* Search employees by name
* Search employees by email
* Filter employees by department
* Search and filter work together

### State Management

* Redux Toolkit for centralized state management
* Async data fetching using `createAsyncThunk`
* Loading and error handling states

### User Experience

* Dashboard statistics cards
* Pagination
* Toast notifications
* Responsive design
* Professional confirmation modal

### Persistence

* Local Storage integration
* Employee changes persist after page refresh
* Added, updated, and deleted employees remain saved

---

## Tech Stack

### Frontend

* React
* TypeScript
* Redux Toolkit
* React Redux
* Axios
* React Toastify

### Development Tools

* Vite
* ESLint

---

## Project Structure

```text
src/
│
├── components/
│   ├── EmployeeCard
│   ├── EmployeeForm
│   ├── SearchBar
│   ├── DepartmentFilter
│   ├── Pagination
│   ├── DashboardStats
│   └── ConfirmModal
│
├── pages/
│   └── Home
│
├── redux/
│   ├── employeeSlice
│   └── store
│
├── services/
│   └── employeeApi
│
├── utils/
│   └── localStorage
│
├── App.tsx
└── main.tsx
```

---

## Redux Concepts Implemented

* configureStore
* createSlice
* createAsyncThunk
* useSelector
* useDispatch

---

## Application Workflow

```text
Application Start
        ↓
Fetch Employees From API
        ↓
Store Data In Redux
        ↓
Display Employees
        ↓
Add / Edit / Delete Employees
        ↓
Persist Changes To Local Storage
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd employee-management-system
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## Build For Production

```bash
npm run build
```

---

## Lint

```bash
npm run lint
```

---

## Key Features Demonstrated

* React Functional Components
* TypeScript Type Safety
* Redux Toolkit State Management
* API Consumption Using Axios
* CRUD Operations
* Search & Filtering
* Pagination
* Local Storage Persistence
* Responsive UI Design
* Component Reusability

---

## Future Enhancements

* Employee Sorting
* Dark Mode
* Unit Testing
* Backend Integration
* Authentication & Authorization
* Advanced Employee Analytics

---

## Author

Developed as part of a Redux Toolkit + TypeScript training project to demonstrate modern React application development practices.
