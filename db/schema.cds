namespace my.app;
using { cuid, managed } from '@sap/cds/common';

// 1. TENGENEZA HII ENTITY AMBAYO ILIKUWA IMEKOSEKANA
entity Departments {
    key ID    : String(20); 
    name      : String;
    employees : Association to many Employees on employees.dept = $self;
}

entity Employees {
    key ID    : String(20); 
    name      : String;
    email     : String;
    phone     : String;
    // 2. BADILISHA HAPA IWE ASSOCIATION BADALA YA STRING
    dept      : Association to Departments; 
    leave     : Association to many AbsenceRequests on leave.employee = $self;
}

entity Users {
    key ID    : String(20);
    username  : String;
    password  : String;
    role      : String default 'Employee';
    employee  : Association to Employees;
}

entity AbsenceRequests : cuid, managed {
    employee    : Association to Employees;
    type        : String;
    startDate   : Date;
    endDate     : Date;
    status      : String default 'Pending';
    hr_comment  : String;
}