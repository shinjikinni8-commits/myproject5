import react from "react";
import UserRow from './UserRow';

function UserTable({ users, formatAge }) {
    if (users.lenght === 0) {
        return <p>Пользователи отсутствуют</p>
    }

    return (
        <table border="1">
            <thead>
                <tr>
                    <th>
                        имя
                    </th>
                    <th>
                        возраст
                    </th>
                    <th>
                        город
                    </th>
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <UserRow
                        key={user.id}
                        name={user.name}
                        age={user.age}
                        city={user.city}
                        formatAge={formatAge}
                        young={user.age < 25}
                    />
                )
                )}
            </tbody>
        </table>
    )
}

export default UserTable;