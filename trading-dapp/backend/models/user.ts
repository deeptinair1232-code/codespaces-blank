export interface User {
    id: string;
    name: string;
    email: string;
    balance: number;
}

export class UserModel {
    private users: User[] = [];

    createUser(user: User): User {
        this.users.push(user);
        return user;
    }

    getUserById(id: string): User | undefined {
        return this.users.find(user => user.id === id);
    }

    updateUserBalance(id: string, amount: number): User | undefined {
        const user = this.getUserById(id);
        if (user) {
            user.balance += amount;
            return user;
        }
        return undefined;
    }

    getAllUsers(): User[] {
        return this.users;
    }
}