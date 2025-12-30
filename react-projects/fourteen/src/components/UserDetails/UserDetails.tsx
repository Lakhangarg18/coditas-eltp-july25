import { useState } from "react";
import type { User } from "./UserDetails.types";


const UserDetails = ({ user }: { user?: User }) => {
    const [users, setUsers] = useState([
        { id: 1, name: 'Sakshi', status: 'Yes' },
        { id: 2, name: 'Sayyami', status: 'No' },
        { id: 3, name: 'Tejas', status: 'Dont Know' },
        { id: 4, name: 'Lakhan', status: 'Yes' },
        { id: 5, name: 'Rajendra', status: 'No' },
        { id: 6, name: 'Tejas', status: 'Yes' },
    ])

    const [selectedOption, setSelectedOption] = useState('');

    return (
        <div>
            <select onChange={(e) => setSelectedOption(e.target.value)}>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Dont Know">Dont Know</option>
            </select> 
            <div>
                <span>{selectedOption}</span>
            </div>
            {
                users.filter(u => selectedOption === '' ? u : u.status === selectedOption).map(u => {
                    return <div key={u.id} style={{ display: 'flex' }}>
                        <p>{u.name}</p>
                        <p>
                            <select value={u.status}>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                                <option value="Dont Know">Dont Know</option>
                            </select>
                        </p>
                    </div>
                })
            }
        </div>
    )
}

export default UserDetails;