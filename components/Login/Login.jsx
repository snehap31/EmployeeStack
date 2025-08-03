import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Password } from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
 

const Login = () => {
     let navigate=useNavigate();
    const [form,setForm]=useState({
    Email:'',
    Password:'',
  })

let print = () =>{
    console.log(form);
    axios.post('http://localhost:8081/',form).then((res)=>{
        console.log(res); 
        if(res.data.token)
            {   alert("Login successful");
                localStorage.setItem("token", res.data.token);
                navigate('/home');
            }
        else{
            alert("Login failed");
            setForm({ email: '', password: '' });
            }
    }).catch((err)=>{console.log(err)})
  } 

  let updateValue=(e)=>{
    // console.log(e);//we use spread operator to get all of the object together
    setForm({...form,[e.target.name]:e.target.value})

  }
  return (
    <>
    <center>
        <h1>Login</h1>
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          className="outlined-required"
          label="Email"
          name="Email"
          value={form.Email}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          className="outlined-required"
          label="Password"
          name="Password"
          type='password'
          value={form.Password}
          onChange={updateValue}
        />
        </div>
        </Box>
        <Button variant="contained" onClick={print}>Submit</Button>
        </center>
    </>
  )
}

export default Login