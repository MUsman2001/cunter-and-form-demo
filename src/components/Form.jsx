import {useState} from 'react'

function Form() {
    const [formData, setFormData] = useState({name: '', email: ''});

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Form successfully submitted!\nName: ${formData.name}\nEmail: ${formData.email}`);
        setFormData({name: '', email: ''});
    }
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    }

  return (
    <div className='form-container'>
      <h2>User Information Form</h2>
      <form className='form' onSubmit={handleSubmit}>
        <p>Name:</p>
        <input type="text" name='name' placeholder='Enter Name' value={formData.name} onChange={handleChange} required />
        <p>Email:</p>
        <input type="email" name="email" placeholder='Enter Email' value={formData.email} onChange={handleChange} required />
        <button type='submit'>Submit Form</button>
      </form>
    </div>
  )
}

export default Form
