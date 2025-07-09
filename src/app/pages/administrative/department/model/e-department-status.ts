/**
 * @author  Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This enum represents the possible statuses of a department in the administrative module.
 * It is currently empty but can be extended in the future to include statuses like Active, In
 */
export enum EDepartmentStatus {
    /**
     * The created
     */
    CREATED = 'CREATED',
    /**
     * The submitted
     */
    SUBMITTED = 'SUBMITTED',
    /**
     * The approved
     */
    APPROVED = 'APPROVED',
    /**
     * The rejected
     */
    REJECTED = 'REJECTED',
    /**
     * The returned
     */
    RETURNED = 'RETURNED',
    /**
     * The cancelled
     */
    CANCELLED = 'CANCELLED',
}

export const DEPARTMENT_STATUS_DESCRIPTION = [
    { label: 'Created', value: EDepartmentStatus.CREATED },
    { label: 'Submitted', value: EDepartmentStatus.SUBMITTED },
    { label: 'Approved', value: EDepartmentStatus.APPROVED },
    { label: 'Rejected', value: EDepartmentStatus.REJECTED },
    { label: 'Returned', value: EDepartmentStatus.RETURNED },
    { label: 'Cancelled', value: EDepartmentStatus.CANCELLED },
];