import react from "react";
function UserRow({ name, age, city, formatAge, young }) {
    return (
        <tr style={{ backgroundColor: young ? "#d4f5d3" : "white" }}>
            <td>
                {name}
            </td>
            <td>
                {formatAge(age)}
            </td>
            <td>
                {city}
            </td>
        </tr>
    );
}

export default UserRow;