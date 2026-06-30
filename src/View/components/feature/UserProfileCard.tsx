
interface UserProfile {
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'resident' | 'manager' | 'worker';
    buildingName?: string;
}

interface UserProfileCardProps {
    user: UserProfile;
}

interface RoleTheme {
    avatarBg: string;
    badgeBg: string;
    boxBg: string;
    roleText: string;
}

const THEME_MAP: Record<UserProfile['role'], RoleTheme> = {
    resident: {
        avatarBg: 'bg-resident-main text-resident-content shadow-lg shadow-resident-main/20',
        badgeBg: 'bg-resident-main text-resident-content shadow-md shadow-resident-main/10',
        boxBg: 'bg-resident-content/30 border-resident-content/40',
        roleText: 'Resident Member',
    },
    manager: {
        avatarBg: 'bg-manager-main text-manager-content shadow-lg shadow-manager-main/20',
        badgeBg: 'bg-manager-main text-manager-content shadow-md shadow-manager-main/10',
        boxBg: 'bg-manager-content/40 border-manager-content/50',
        roleText: 'Building Manager',
    },
    worker: {
        avatarBg: 'bg-worker-main text-worker-content shadow-lg shadow-worker-main/20',
        badgeBg: 'bg-worker-main text-worker-content shadow-md shadow-worker-main/10',
        boxBg: 'bg-worker-content/30 border-worker-content/40',
        roleText: 'Operations Staff',
    },
};

export default function UserProfileCard({ user }: UserProfileCardProps) {
    const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
    const theme = THEME_MAP[user.role];
    const showBuilding = (user.role === 'resident' || user.role === 'manager') && user.buildingName;

    return (
        <div className="w-full max-w-sm flex flex-col gap-4">
            {/* Profile Card */}
            <div className="w-full bg-white/40 backdrop-blur-xl border border-white/50 rounded-3xl shadow-3d p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-white/50 hover:shadow-2xl">

                {/* Top Section: Avatar & Role Badge */}
                <div className={`w-24 h-24 rounded-2xl flex items-center justify-center font-mono font-black text-2xl select-none mb-4 transition-all duration-500 ${theme.avatarBg}`}>
                    {initials}
                </div>

                <span className={`px-3.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-xl select-none mb-4 transition-all duration-500 ${theme.badgeBg}`}>
          {theme.roleText}
        </span>

                <div className="mb-6">
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                        {user.firstName} {user.lastName}
                    </h2>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">@{user.username}</p>
                </div>

                <div className="w-full flex flex-col gap-3 text-left">
                    <div className={`p-3.5 rounded-xl border backdrop-blur-sm transition-all duration-500 ${theme.boxBg}`}>
                        <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</span>
                        <span className="text-slate-800 font-mono text-xs select-all block truncate">{user.email}</span>
                    </div>

                    {showBuilding && (
                        <div className={`p-3.5 rounded-xl border backdrop-blur-sm transition-all duration-500 ${theme.boxBg}`}>
                            <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Assigned Property</span>
                            <span className="text-slate-800 font-black text-xs block truncate">{user.buildingName}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}