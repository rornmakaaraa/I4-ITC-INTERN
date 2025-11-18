import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/auths/Header';
import Sidebar from '@/components/Sidebar';
import CreateUser from '@/components/admin/CreateUser';

const AddUser: React.FC = () => {
    const router = useRouter();
    const [showCreateUser, setShowCreateUser] = useState<boolean>(true);

    // User type matching CreateUser
    type User = {
        id: number;
        name: string;
        email: string;
        role: string;
        profile_image: string;
        addeddate: string;
    };

    const handleCreateUser = (user: User) => {
        console.log("User successfully created:", user);

        // Optional: Redirect after successful user creation
        setTimeout(() => {
            router.push('/admin/user');
        }, 2000);
    };

    return (
        <div className="project flex flex-col w-auto">
            <Header />
            <div className="project-container flex">
                <Sidebar />
                <div className="main flex-grow p-5">
                    {showCreateUser && (
                        <CreateUser
                            onUserCreated={handleCreateUser}
                            onClose={() => setShowCreateUser(false)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default AddUser;