import { UserCard } from "./UserCard"

export const userlist = () => {
    const userData = [
        {
            "S:no": 1,
            "Name": "Arjun Kumar",
            "email": "arjun.kumar@example.com",
            "mobile": "9876543210"
        },
        {
            "S:no": 2,
            "Name": "Priya Sharma",
            "email": "priya.sharma@example.com",
            "mobile": "9123456780"
        },
        {
            "S:no": 3,
            "Name": "Rahul Mehta",
            "email": "rahul.mehta@example.com",
            "mobile": "9812345678"
        },
        {
            "S:no": 4,
            "Name": "Sneha Reddy",
            "email": "sneha.reddy@example.com",
            "mobile": "9001234567"
        },
        {
            "S:no": 5,
            "Name": "Vikram Singh",
            "email": "vikram.singh@example.com",
            "mobile": "8899776655"
        },
        {
            "S:no": 6,
            "Name": "Ananya Das",
            "email": "ananya.das@example.com",
            "mobile": "9345678901"
        },
        {
            "S:no": 7,
            "Name": "Rohan Patel",
            "email": "rohan.patel@example.com",
            "mobile": "9871203456"
        },
        {
            "S:no": 8,
            "Name": "Kavya Nair",
            "email": "kavya.nair@example.com",
            "mobile": "9765432109"
        },
        {
            "S:no": 9,
            "Name": "Deepak Joshi",
            "email": "deepak.joshi@example.com",
            "mobile": "9098765432"
        },
        {
            "S:no": 10,
            "Name": "Meera Iyer",
            "email": "meera.iyer@example.com",
            "mobile": "9887654321"
        }
    ]

    return (
        <>
            <form>
                <table border={1} cellPadding={20}>
                    <thead>
                        <tr>
                            <th>S.no</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userData.map((user, index) => (
                            <tr key={index}>
                                <td>{user["S:no"]}</td>
                                <td>{user.Name}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </form>
            <UserCard data={userData}/>
        </>
    )
}