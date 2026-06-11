
const CreateUser = (req,res) =>{
    try{
        const {role, fullName, email, phone, password} = req.body;
        


    }
    catch(error){
        res.status(400).json({
            "Message" : "Failed to create user",
            Error: error
        })
    }
} 

module.exports = { CreateUser };