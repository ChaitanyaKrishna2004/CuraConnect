import { Link } from "react-router"

const Navbar = () => {
    return (
        <div className="flex ">
            <h1 className="">🏥 CuraConnect</h1>
            <div className="">
                <Link>Sign In</Link>
                <Link>Get Started</Link>
            </div>
        </div>
    )
}

export default Navbar