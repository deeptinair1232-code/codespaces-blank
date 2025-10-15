import React, { useEffect, useState } from 'react';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [deposits, setDeposits] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await fetch('/api/admin/users');
            const data = await response.json();
            setUsers(data);
            setLoading(false);
        };

        const fetchDeposits = async () => {
            const response = await fetch('/api/admin/deposits');
            const data = await response.json();
            setDeposits(data);
        };

        fetchUsers();
        fetchDeposits();
    }, []);

    const approveDeposit = async (id) => {
        await fetch(`/api/admin/deposits/${id}/approve`, { method: 'POST' });
        setDeposits(deposits.filter(deposit => deposit.id !== id));
    };

    const activateUser = async (id) => {
        await fetch(`/api/admin/users/${id}/activate`, { method: 'POST' });
        setUsers(users.map(user => user.id === id ? { ...user, active: true } : user));
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Admin Panel</h1>
            <h2>Users</h2>
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        {user.username} - {user.active ? 'Active' : 'Inactive'}
                        {!user.active && <button onClick={() => activateUser(user.id)}>Activate</button>}
                    </li>
                ))}
            </ul>
            <h2>Deposits</h2>
            <ul>
                {deposits.map(deposit => (
                    <li key={deposit.id}>
                        {deposit.amount} - {deposit.status}
                        {deposit.status === 'Pending' && <button onClick={() => approveDeposit(deposit.id)}>Approve</button>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminPanel;