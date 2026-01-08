import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Edit = () => {
    const nav = useNavigate()
    
    const [data, setData] = useState({taskTitle:'', taskDescription:'',taskStatus:'',priority:'',dueDate:''})

    const {id} = useParams()

    const FetchData = async () =>{
        try{
            const result = await axios.get(`http://localhost:3000/tasks/${id}`)
            console.log(result.data);

            setData({
                taskTitle:result.data.taskTitle,
                taskDescription:result.data.taskDescription,
                taskStatus:result.data.taskStatus,
                priority:result.data.priority,
                dueDate:result.data.dueDate
            })

            console.log('data fetched successfully!');
        }catch(err){
            console.log("Internal server Error"+err);
        }
    }

    useEffect(()=>{
        FetchData()
    },[])

    console.log(data);

    const dataHandler=(e) =>{
        setData({...data, [e.target.name]:e.target.value})
    }

    const UpdateForm = async(e)=>{
        e.preventDefault()

        try{
            console.log(data);
            alert("Data Updated Successfully")

            await axios.put(`http://localhost:3000/tasks/${id}`,data)

            nav('/taskform')
        } catch(err){
            console.log(err);
        }
    }
  return (
    <>
     <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">

                    <h4 className="text-center mb-4"> Update Information Form</h4>
                    <form onSubmit={UpdateForm}>

                        <div className="mb-3">
                            <label className="form-label">Task Title</label>
                            <input
                                type="text"
                                name="taskTitle"
                                id="taksTitle"
                                value={data.taskTitle}
                                onChange={dataHandler}
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Task Description</label>
                            <input
                                type="text"
                                name="taskDescription"
                                id="taskDescription"
                                value={data.taskDescription}
                                onChange={dataHandler}
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Task Status</label>
                            <select className="mx-4"
                                name="taskStatus"
                                id="taskStatus"
                                value={data.taskStatus}
                                onChange={dataHandler}>
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Completed</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Priority</label>
                            <select className="mx-4"
                                name="priority"
                                id="priority"
                                value={data.priority}
                                onChange={dataHandler}>
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                id="dueDate"
                                value={data.dueDate}
                                onChange={dataHandler}
                                className="form-control"
                            />
                        </div>

                        <button type="submit" className="btn btn-dark w-100">
                            Submit
                        </button>

                    </form>

                </div>
            </div>
        </div>
    </>
  )
}

export default Edit