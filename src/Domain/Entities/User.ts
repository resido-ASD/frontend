export interface User {
  id: string
  username: string
  email: string
  role: 'resident' | 'employee' | 'manager'
  firstName: string
  lastName: string
  buildingName: string
}