export enum UserRole {
  RESIDENT = 'resident',
  EMPLOYEE = 'service_worker', 
  MANAGER = 'manager',
}

export const RoleConfig = {
  [UserRole.RESIDENT]: {
    label: 'Resident',
    mainColor: 'bg-resident-main',
    contentColor: 'bg-resident-content',
    textColor: 'text-resident-main',
  },
  [UserRole.EMPLOYEE]: {
    label: 'Service_worker',
    mainColor: 'bg-worker-main',
    contentColor: 'bg-worker-content',
    textColor: 'text-worker-main',
  },
  [UserRole.MANAGER]: {
    label: 'Manager',
    mainColor: 'bg-manager-main',
    contentColor: 'bg-manager-content',
    textColor: 'text-manager-main',
  },
}