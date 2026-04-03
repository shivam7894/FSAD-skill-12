import React,{useState} from 'react';
import axios from 'axios';

export default function AddStudent(){
const [data,setData]=useState({name:'',email:'',course:''});
const change=e=>setData({...data,[e.target.name]:e.target.value});
const submit=e=>{
e.preventDefault();
axios.post('http://localhost:8080/students',data).then(()=>window.location.reload());
};

return(
<form onSubmit={submit}>
<input name="name" onChange={change} placeholder="Name"/>
<input name="email" onChange={change} placeholder="Email"/>
<input name="course" onChange={change} placeholder="Course"/>
<button>Add</button>
</form>
);
}
