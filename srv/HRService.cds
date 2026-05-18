using my.app as my from '../db/schema';

service HRService {
    entity Employees as projection on my.Employees;
    entity AbsenceRequests as projection on my.AbsenceRequests {
        *,
        employee : redirected to Employees
    };
    entity Projects as projection on my.Projects;
    entity ProjectAssignments as projection on my.ProjectAssignments {
        *,
        employee : redirected to Employees,
        project : redirected to Projects
    };
}