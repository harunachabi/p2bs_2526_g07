using my.app as my from '../db/schema';

service HRService {
    
    entity Employees as projection on my.Employees;
    entity Departments as projection on my.Departments;
    entity Users as projection on my.Users;

    entity AbsenceRequests as projection on my.AbsenceRequests {
        *,
        employee : redirected to Employees,
        virtual null as statusCriticality : Integer,
        virtual null as isHR : Boolean 
    } actions {
        @cds.odata.bindingparameter.name: '_it'
        @Common.SideEffects: { TargetProperties: ['_it/status', '_it/statusCriticality'] }
        action approve();

        @cds.odata.bindingparameter.name: '_it'
        @Common.SideEffects: { TargetProperties: ['_it/status', '_it/statusCriticality'] }
        action rejectRequest(); 
    };

    action login(username: String, password: String) returns {
        status: String;
        userId: String;
        role: String
    };
}

// Annotations (Ziko sahihi)
annotate HRService.AbsenceRequests with @(
    UI.LineItem : [
        {Value : employee_ID, Label : 'Employee ID'},
        {Value : type, Label : 'Leave Type'},
        {Value : startDate, Label : 'Start Date'},
        {Value : endDate, Label : 'End Date'},
        {Value : status, Label : 'Status', Criticality : statusCriticality},
        { $Type : 'UI.DataFieldForAction', Action : 'HRService.approve', Label : 'Approve', Inline: true },
        { $Type : 'UI.DataFieldForAction', Action : 'HRService.rejectRequest', Label : 'Reject', Inline: true }
    ]
);