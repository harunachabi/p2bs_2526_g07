namespace my.app;
using { cuid, managed } from '@sap/cds/common';

// 1. MEZA YA WAFANYAKAZI (Developer, PM, HR)
entity Employees {
    key ID             : String(20); 
    name               : String;
    email              : String;
    phone              : String;
    role               : String default 'Software Developer'; // Developer, Project Manager, HR
    dept_ID            : String default 'DEPT01';
    totalLeaveDays     : Integer default 28;
    leaveBalance       : Integer default 28;
    
    // Connections
    absences           : Association to many AbsenceRequests on absences.employee = $self;
    assignments        : Association to many ProjectAssignments on assignments.employee = $self;
}

// 2. MEZA YA LIKIZO NA ABSENCES (Imeongezwa calendarColor kulinda CSV ya mwalimu)
entity AbsenceRequests : cuid, managed {
    employee        : Association to Employees;
    type            : String; // Illness, Vacation, Personal
    startDate       : Date;
    endDate         : Date;
    status          : String default 'Pending'; // Pending, Approved, Rejected
    hr_comment      : String; // Nice-to-have comment
    calendarColor   : Integer; // <--- HII HAPA IMEOKRA MRADI USIGONGE TENA!
}

// 3. MEZA YA MIRADI (Projects Management)
entity Projects : cuid, managed {
    projectName    : String;
    description    : String;
    startDate      : Date;
    endDate        : Date;
    status         : String default 'Open'; // Open, InProgress, Completed
    assignments    : Association to many ProjectAssignments on assignments.project = $self;
}

// 4. MEZA YA KUGANGAZA WATU KWENYE MIRADI (Project Allocation Overview)
entity ProjectAssignments : cuid {
    employee : Association to Employees;
    project  : Association to Projects;
    role     : String; // Developer, Tester, Lead
}