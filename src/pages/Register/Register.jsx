import { use, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";

const Register = () => {

      const {createUser} = use(AuthContext);

    const [errorMessage, setErrorMessage] = useState("");

    const handleAuthentication = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        setErrorMessage("")

        /* createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result)
            })
            .catch(error => {
                console.log(error)
                setErrorMessage(error.message)
            }) */

        createUser(email, password)
        .then(result => {
            console.log(result)
        })
        .catch(error => {
            console.log(error)
            setErrorMessage(error.message)
        })
    };

    return (
        <div className="w-11/12 mx-auto p-20">
            <form
                onSubmit={handleAuthentication}
                className="space-y-4 max-w-sm mx-auto">
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="input input-bordered w-full"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="input input-bordered w-full"
                    required
                />

                {
                    <p className="text-red-700">{errorMessage}</p>
                }

                <button
                    type="submit"
                    className="btn btn-primary w-full"
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default Register;