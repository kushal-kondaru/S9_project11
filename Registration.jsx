import React, { useState } from 'react'

const Register = () => {

    const [status, setStatus] = useState("Fill the username")
    const [username, setUsername] = useState("")

    const btnSubmitClick = () => {
        alert("Submitted hurrayyyyy")
    }

    const btnResetClick = () => {
        setUsername("")
        setStatus("Fill the username")
        alert("Reset button clicked")
    }

    const validateUsername = (value) => {
        if (value.length >= 8) {
            setStatus("Enter username less than 8 characters")
        } else {
            setStatus("Valid yayyyyyyyyyy")
        }
    }

    return (
    <div className="cyber-container">
        <div className="cyber-card">

            <h3 className="title">Register</h3>
            <p className="subtitle">Registration</p>

            <div className="form-group">
                <input
                    type="text"
                    placeholder="Enter the username"
                    value={username}
                    onChange={(e) => {
                        setUsername(e.target.value)
                        validateUsername(e.target.value)
                    }}
                />

                <input type="password" placeholder="Enter the password" />
                <input type="password" placeholder="Confirm password" />
                <input type="text" placeholder="Enter the email id" />

                <div className="status">
                    {username} ::: {status}
                </div>

                <div className="btn-group">
                    <button
                        disabled={status !== "Valid yayyyyyyyyyy"}
                        onClick={btnSubmitClick}
                    >
                        Submit
                    </button>

                    <button onClick={btnResetClick}>
                        Reset
                    </button>
                </div>
            </div>

        </div>
    </div>
)

}

export default Register
