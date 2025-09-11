import { Link, useNavigate} from "react-router";
import Signup from '../assets/others/login.png'
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../Providers/AuthProvider";
import { useContext } from "react";
import Swal from 'sweetalert2' 
const SignUp = () => {

    const {googleSignIn} = useContext(AuthContext);
    const { createUser } = useContext(AuthContext);
    const navigate = useNavigate();
    console.log(createUser)
    const handleGoogleSignIn = () =>{
        googleSignIn()
        .then(result =>{
            console.log(result)
            navigate('/')
        })
    }
    const handleSignUp = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        const abc = form.abc.value;
        const captcha = form.captcha.value;
        const userInfo = { email, password, abc, captcha }
        console.log(userInfo);
        createUser(email, password)
            .then(result => {
                const user = result.user;
                console.log(user);
                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                });
                Toast.fire({
                    icon: "success",
                    title: "Usser successfully sign up"                   
                });  
                navigate('/')            
            })
            // error message
            .catch(error =>{
                console.log(error.message)
                                const Toast = Swal.mixin({
                    toast: true,
                    position: "top-end",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                });
                Toast.fire({
                    icon: "error",
                    title: (error.message)
                });
            })

    }


    return (
        <div>
            <Helmet>
                <title>Troika | Sign Up </title>
            </Helmet>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content w-full flex-col lg:flex-row-reverse  border-gray-300 border-t-0 border-l-0 border-b-4 border-r-2 shadow-2xl  ">
                    <div className="flex-col text-center lg:text-left">
                        <img className="w-full" src={Signup} alt="Sign Up" />
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm  shadow-2xl">
                        <form onSubmit={handleSignUp} className="card-body w-full">
                            <fieldset className="fieldset">
                                <label className="label" >Email</label>
                                <input type="email" name="email" className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <input type="password" name="password" className="input" placeholder="Password" />
                                <input type="text" name="abc" className="input" placeholder="A c D e" />
                                <label className="label  text-blue-600">Reload Captcha</label>
                                <input type="text" name="captcha" className="input" placeholder="Type here" />
                                <input className="btn bg-[#D1A054] text-white mt-4" type="submit" value="Sign Up" />
                                <p className="text-[#D1A054] py-2 text-center">Already have a account here? <span className="underline "><Link to={'/log-in'}>Please Log in Account</Link></span></p>
                                <p className="text-center">Or sign in with</p>


                                {/* Google */}
                                <button onClick={handleGoogleSignIn} className="btn bg-white text-black border-[#e5e5e5]">
                                    <svg aria-label="Google logo" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                    Login with Google
                                </button>
                                {/* Facebook */}
                                <button className="btn bg-[#1A77F2] text-white border-[#005fd8]">
                                    <svg aria-label="Facebook logo" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"></path></svg>
                                    Login with Facebook
                                </button>

                                {/* GitHub */}
                                <button className="btn bg-black text-white border-black">
                                    <svg aria-label="GitHub logo" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="white" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"></path></svg>
                                    Login with GitHub
                                </button>

                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;