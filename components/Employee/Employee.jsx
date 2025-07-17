import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Employee = () => {

  const [form,setForm]=useState({
    Name:' ',
    Designation:' ',
    Location:' ',
    Salary:' '
  })

  let print = () =>{
    console.log(form);
  } 

  let updateValue=(e)=>{
    // console.log(e);//we use spread operator to get all of the object together
    setForm({...form,[e.target.name]:e.target.value})

  }
  return (
    <>
<Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          id="outlined-required"
          label="Name"
          name="Name"
          value={form.Name}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Designation"
          name="Designation"
          value={form.Designation}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Location"
          name="Location"
          value={form.Location}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Salary"
          name="Salary"
          value={form.Salary}
          onChange={updateValue}
        />
        </div>
        <Button variant="contained" onClick={print}>Submit</Button>
    </Box>
    </>
  )
}

export default Employee