import { use } from "react";
import { AuthContext } from "../../contexts/AuthContext";

const Home = () => {

    const {user} = use(AuthContext);
    console.log(user)


    return (

        <div>
            <h1>Home</h1>
        </div>
    );
};

export default Home;