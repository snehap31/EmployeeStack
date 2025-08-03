import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Employee.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Employee = () => {

  const navigate=useNavigate();
  const [form,setForm]=useState({
    name:' ',
    designation:' ',
    location:' ',
    salary:' '
  })

  let print = () =>{
    console.log(form);
    axios.post('http://localhost:8081/add',form).then((res)=>{alert("Succesfully added")}).catch((err)=>{console.log(err)})
  } 

  let updateValue=(e)=>{
    // console.log(e);//we use spread operator to get all of the object together
    setForm({...form,[e.target.name]:e.target.value})

  }
  return (
    <>
    <center>
      <h1>Employee Details</h1>
<Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div id='down'>
        <TextField
          required
          id="outlined-required"
          label="Name"
          name="name"
          value={form.name}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Designation"
          name="designation"
          value={form.designation}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Location"
          name="location"
          value={form.location}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Salary"
          name="salary"
          value={form.salary}
          onChange={updateValue}
        />
        </div>
        <Button variant="contained" onClick={print}>Submit</Button>
    </Box>
    </center>
    </>
  )
}

export default Employee