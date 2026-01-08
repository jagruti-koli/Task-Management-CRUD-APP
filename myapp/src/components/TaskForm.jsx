import React, { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";


const TaskForm = () => {

    const [data, setData] = useState({
        taskTitle: '',
        taskDescription: '',
        taskStatus: '',
        priority: '',
        dueDate: ''
    })

    const nav = useNavigate()

    const dataHandler = (e) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })

    }

    const submitHandler = async (e) => {

        try {
            e.preventDefault()
            console.log(data);

            await axios.post("http://localhost:3000/tasks", data)

            setData({
                taskTitle: '',
                taskDescription: '',
                taskStatus: '',
                priority: '',
                dueDate: ''
            })

            nav('/tasktable')

        } catch (err) {
            console.log("User Registration failed...!"+err);
        }

    }
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">

                    <h4 className="text-center mb-4"> Task Management CRUD Application</h4>
                    <form onSubmit={submitHandler}>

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
    );
};

export default TaskForm;
