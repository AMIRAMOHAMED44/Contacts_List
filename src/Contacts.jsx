// import { useState } from 'react'
// import './Contacts.css'
// export default function Contacts() {
//     const [contacts,setContacts]=useState([{id:1,name:"amira",phone:"147852"}])
//     const [name,setName]=useState("")
//     const [phone,setPhone]=useState("")
    
//     // add new contact
//     function addContact(){
//         const newContact={
//             id:Date.now(),
//             name:name,
//             phone:phone
//         }
//         setContacts([...contacts,newContact])
//         setName("")
//         setPhone("")
//     }
    
//     // delete contact
//     function deleteContact(id){
//         setContacts(contacts.filter(contact=>contact.id!==id))

//     }
//     return (
//         <div>
//             <h1>Contacts List</h1>

//             {/* add new contact */}
//             <div>
//                 <input onChange={(e)=>{setName(e.target.value)}} value={name} type='text' placeholder='Name' />
//                 <input onChange={(e)=>{setPhone(e.target.value)}} value={phone} type='text' placeholder='Phone' />
//                 <button onClick={addContact}>Add New Contact</button>
//             </div>

//             {/* read contacts from state */}
//             <div>
//                 {
//                     contacts.map(contact=>{
//                         return (
//                             <div key={contact.id}>
//                                 <p>ID : #{contact.id}</p>
//                                 <p>Name : {contact.name}</p>
//                                 <p>Phone : {contact.phone}</p>
//                                 <button onClick={()=>{deleteContact(contact.id)}}>Delete</button>
//                             </div>
//                         )
//                     })
//                 }

//             </div>
        
//         </div>
//     )
// }





import { useState } from 'react'
import './Contacts.css'

export default function Contacts() {
    const [contacts, setContacts] = useState([{ id: 1, name: "amira", phone: "147852" }])
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")

    // add new contact
    function addContact() {
        const newContact = {
            id: Date.now(),
            name: name,
            phone: phone
        }
        setContacts([...contacts, newContact])
        setName("")
        setPhone("")
    }

    // delete contact
    function deleteContact(id) {
        setContacts(contacts.filter(contact => contact.id !== id))
    }

    return (
        <div className="contacts-page">
            <div className="contacts-container">

                {/* Header */}
                <div className="contacts-header">
                    <span className="header-icon">✦</span>
                    <h1>Contacts List</h1>
                    <p>Keep your favorite people close.</p>
                </div>

                {/* add new contact */}
                <div className="add-contact-section">
                    <h2>Add New Contact</h2>

                    <div className="contact-form">
                        <input
                            className="contact-input"
                            onChange={(e) => { setName(e.target.value) }}
                            value={name}
                            type='text'
                            placeholder='Name'
                        />

                        <input
                            className="contact-input"
                            onChange={(e) => { setPhone(e.target.value) }}
                            value={phone}
                            type='text'
                            placeholder='Phone'
                        />

                        <button className="add-button" onClick={addContact}>
                            <span>+</span> Add Contact
                        </button>
                    </div>
                </div>

                {/* read contacts from state */}
                <div className="contacts-list-section">
                    <div className="list-header">
                        <h2>Your Contacts</h2>
                        <span className="contacts-count">
                            {contacts.length} Contacts
                        </span>
                    </div>

                    <div className="contacts-list">
                        {
                            contacts.map(contact => {
                                return (
                                    <div className="contact-card" key={contact.id}>
                                        <div className="contact-avatar">
                                            {contact.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="contact-info">
                                            <p className="contact-id">
                                                ID : #{contact.id}
                                            </p>
                                            <h3>{contact.name}</h3>
                                            <p className="contact-phone">
                                                {contact.phone}
                                            </p>
                                        </div>

                                        <button
                                            className="delete-button"
                                            onClick={() => { deleteContact(contact.id) }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>

            </div>
        </div>
    )
}
