import UserProfileCard from '@/View/components/feature/UserProfileCard';

export function Home() {
    // Local mock user to test the visual output
    const localMockUser = {
        username: 'farbodftth',
        firstName: 'Farbod',
        lastName: 'Fattahi',
        email: 'farbodft@gmail.com',
        role: 'resident' as const,
        buildingName: 'Grand Horizon Tower'
    };

    return (
        <div className="p-6 md:p-8 pl-6 md:pl-48 flex flex-col gap-6">
            <div className="w-full flex justify-start">
                <UserProfileCard user={localMockUser} />
            </div>
        </div>
    );
}