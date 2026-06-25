import { GithubAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
import { use, useState } from "react";
import { auth } from "../../Firebase/Firebase";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";

const Navbar = () => {

    const { user, signOutUser } = use(AuthContext);

    // const [users, setUsers] = useState(null);

    const provider = new GoogleAuthProvider();
    const githubProvider = new GithubAuthProvider();

    const navigate = useNavigate();


    const handleSignIn = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                console.log(result.user);

            })
            .catch(error => {
                console.log(error)
            })
    }

    const handleGithubLogin = () => {
        signInWithPopup(auth, githubProvider)
            .then(result => {
                console.log(result);

            })
            .catch(error => {
                console.log(error)
            })
    };

    const handleSignOut = () => {
        /* signOut(auth)
            .then(() => {
                console.log("SignOut Successful"),
                    setUsers(null)
            })
            .catch(error => {
                console.log(error)
            }) */

        signOutUser(auth)
            .then(() => {
                console.log("sign out successful")
                navigate("/")
            })
            .catch((error) => {
                console.log(error)
            })
    }


    return (
        <div className="mt-8">
            <div className="flex justify-between items-center py-7 px-7 border w-11/12 mx-auto rounded-full">
                <div className="navLogo">
                    <NavLink to="/"><h1 className="text-2xl font-bold">Mango</h1></NavLink>
                </div>
                <div className="navMenu">
                    <ul className="flex gap-7 font-semibold">
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                        <NavLink to="/register"><li>Register</li></NavLink>
                        <NavLink to="/login"><li>LogIn</li></NavLink>
                        {
                            user && <>
                                <NavLink to="/order"><li>Order</li></NavLink>
                                <NavLink to="/manageOrder"><li>Manage Order</li></NavLink>
                            </>
                        }
                        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                    </ul>
                </div>
                <div className="navButton">

                    {
                        user ?
                            <div className="avatar flex items-center gap-5">
                                <div className="w-24 rounded-full">
                                    <img src={user.photoURL} />
                                </div>
                                <button onClick={handleSignOut} className="btn btn-error rounded-full">SignOut</button>
                            </div>
                            : <div className="flex gap-5">

                                <button onClick={handleSignIn} className="btn bg-white text-black border-[#e5e5e5] rounded-full">
                                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                    Login with Google
                                </button>

                                <button onClick={handleGithubLogin} className="btn bg-black text-white border-black rounded-full">
                                    <svg aria-label="GitHub logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="white" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"></path></svg>
                                    Login with GitHub
                                </button>

                            </div>
                    }

                    {/* <button onClick={handleSignIn} className="btn bg-white text-black border-[#e5e5e5] rounded-full">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>

                    <div className="avatar">
                        <div className="w-24 rounded-full">
                            <img src={users.photoURL} />
                        </div>
                    </div> */}

                </div>
            </div>
        </div>
    );
};

export default Navbar;