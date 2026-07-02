import { Home, ShieldCheck, Hammer } from 'lucide-react'

export const roles = [
  {
    icon: Home,
    title: 'Residents',
    description:
      'View unit info, submit service requests, pay charges, reserve facilities, and receive announcements.',
    bgColor: 'bg-resident-main',
    contentColor: 'bg-resident-content',
    textColor: 'text-resident-main',
  },
  {
    icon: ShieldCheck,
    title: 'Building Manager',
    description:
      'Manage units, review requests, define charges, publish announcements, and access reports.',
    bgColor: 'bg-manager-main',
    contentColor: 'bg-manager-content',
    textColor: 'text-manager-main',
  },
  {
    icon: Hammer,
    title: 'Service Staff',
    description:
      'View assigned tasks, update work progress, and submit completion reports.',
    bgColor: 'bg-worker-main',
    contentColor: 'bg-worker-content',
    textColor: 'text-worker-main',
  },
]