import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Club from './Club.jsx'

const App = () => {
	const [clubs, setClubs] = useState([])
	const [selectedClub, setSelectedClub] = useState(null)
	const [newMember, setNewMember] = useState('')

	useEffect(() => {
		fetch('/api/clubs')
		.then(response => response.json())
		.then(data => setClubs(data))
		.catch(error => console.log("Error fetching clubs", error));

	}, []) // run once on mount 


	const handleAddMember = () => {
		fetch(`/api/clubs/${selectedClub}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ member: newMember})
		})
			.then(response => response.json())
			.then(data => {
				console.log('Success:', data)
				// Update clubs state here
				setClubs(clubs.map(club => {
					if (club.id === selectedClub) {
						return {
							...club,
							members: [...club.members, newMember]
						}
					}
					return club
				}))
			})
			.catch(error => console.error('Error:', error))

		// Clear the input
		setNewMember('')
	}


	return (
		<>
			<h1>Joins some clubs!</h1>
				<dl>
					{clubs.map(club => (
						<div key={club.id}>
							<dt onClick={() => setSelectedClub(club.id)}>{club.name} members </dt>
							{club.members.map((member, index) => (
								<dd key={index}>{member}</dd>
							))}
							{selectedClub === club.id && (
								<>
									<input 
										type='text' 
										value={newMember} 
										placeholder='member name' 
										onChange={(e) => setNewMember(e.target.value)}
									/>
									<button onClick={handleAddMember}> Add Member </button>
									{/* <p>You typed: {newMember}</p> */}
								</>
							)}
						</div>
					))}
				</dl>
		</>
	) 

}

export default App
