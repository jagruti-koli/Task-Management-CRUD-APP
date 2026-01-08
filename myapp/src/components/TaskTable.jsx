import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const TaskTable = () => {

    const [data, setData] = useState([])

    const fetchAPI = async()=>{
        try{
            const result = await axios.get("http://localhost:3000/tasks")
            console.log(result.data);

            setData(result.data)
            console.log("Data fetched Successfully!");
        }
        catch(err){
            console.log("failed to fetched data...!");
        }
    }

    useEffect(()=>{
        fetchAPI()
    },[])

    const deleteUser = async(id) =>{
        try{
            const result = data.filter((val)=>val.id!==id)
            setData(result)

            await axios.delete(`http://localhost:3000/tasks/${id}`)
        }
        catch(err){
            console.log(err);
            console.log('failed while deleting');
        }
    }
    return(
    <table className='table table-bordered table-striped table-hover mt-5'>

            <thead className='fw-bold bg-dark text-light '>
                <tr>
                    <th>ID</th>
                    <th>Task Title</th>
                    <th>Task Description</th>
                    <th>Task Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Action</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {
                    data.map((val,index)=>{
                        return(
                            <tr key={val.id}>

                                <td>{val.id}</td>
                                <td>{val.taskTitle}</td>
                                <td>{val.taskDescription}</td>
                                <td>{val.taskStatus}</td>
                                <td>{val.priority}</td>
                                <td>{val.dueDate}</td>
                                <td><i className='fa fa-trash fw-bold text-danger' onClick={ ()=>window.confirm('Aru you Sure ?') ? deleteUser(val.id): null}></i></td>
                                
                                {/* 1 */}
                                <td><NavLink to={`/edit/${val.id}`}>  <i className='fa fa-edit fw-bold text-success' ></i></NavLink></td>


                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    )      
}

export default TaskTable